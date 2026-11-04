/**
 * Cloudflare Pages Function — same-origin proxy to the WooCommerce backend.
 *
 * The browser calls gedushop.com/wp/<...> (same origin, no CORS, no cross-site
 * request that Hostinger's hCDN intermittently 403s). This function fetches
 * wp.gedushop.com/wp-json/<...> server-side from Cloudflare's edge, with retry
 * to smooth over the occasional hCDN 403.
 */
const WP = "https://wp.gedushop.com/wp-json";

// The public catalogue, the same for every shopper. Hostinger rate-limits the
// handful of Cloudflare addresses all our traffic arrives from (429) and buckles
// under bursts (500), and each one used to reach a shopper as "products are
// unavailable". Keeping these answers at the edge for a minute means most page
// views never reach Hostinger, and a failed refresh can fall back to the last
// good copy instead of an error.
const CATALOGUE = [/^wc\/store\/v1\/products(\/|$)/, /^gedushop\/v1\/(product-search|product-filter-options|reviews)$/];
const FRESH_MS = 60 * 1000;
// How long a copy stays usable as a fallback while the backend is failing.
const KEEP_SECONDS = 24 * 60 * 60;
const PASS_HEADERS = ["cart-token", "nonce", "x-wp-total", "x-wp-totalpages", "link"];

const edgeCache = () => (typeof caches === "undefined" ? null : caches.default);

function reply(res, cache) {
  const out = new Response(res.body, { status: res.status });
  const outCt = res.headers.get("content-type");
  if (outCt) out.headers.set("content-type", outCt);
  for (const h of PASS_HEADERS) {
    const v = res.headers.get(h);
    if (v) out.headers.set(h, v);
  }
  if (cache) out.headers.set("x-gedu-cache", cache);
  out.headers.set("cache-control", "no-store");
  return out;
}

export async function onRequest(context) {
  const { request, params } = context;
  const sub = Array.isArray(params.path) ? params.path.join("/") : params.path || "";
  const search = new URL(request.url).search;
  const target = `${WP}/${sub}${search}`;

  const headers = new Headers();
  const ct = request.headers.get("content-type");
  if (ct) headers.set("content-type", ct);
  const cartToken = request.headers.get("cart-token");
  if (cartToken) headers.set("cart-token", cartToken);
  const nonce = request.headers.get("nonce");
  if (nonce) headers.set("nonce", nonce);
  const idempotencyKey = request.headers.get("x-gedu-idempotency-key");
  if (idempotencyKey) headers.set("x-gedu-idempotency-key", idempotencyKey);

  // Forward client identity and content negotiation headers so Hostinger's
  // LiteSpeed firewall does not challenge Cloudflare Workers as bot traffic.
  const userAgent = request.headers.get("user-agent");
  if (userAgent) headers.set("user-agent", userAgent);
  const accept = request.headers.get("accept");
  if (accept) headers.set("accept", accept);
  const acceptLang = request.headers.get("accept-language");
  if (acceptLang) headers.set("accept-language", acceptLang);
  const cfConnectingIp = request.headers.get("cf-connecting-ip");
  if (cfConnectingIp) headers.set("cf-connecting-ip", cfConnectingIp);
  const xForwardedFor = request.headers.get("x-forwarded-for");
  if (xForwardedFor) headers.set("x-forwarded-for", xForwardedFor);
  else if (cfConnectingIp) headers.set("x-forwarded-for", cfConnectingIp);

  const cacheable = request.method === "GET" && CATALOGUE.some((pattern) => pattern.test(sub));
  const cache = cacheable ? edgeCache() : null;
  const cacheKey = new Request(target);
  let stale = null;
  if (cache) {
    const hit = await cache.match(cacheKey).catch(() => null);
    if (hit && Date.now() - Number(hit.headers.get("x-gedu-saved") ?? 0) < FRESH_MS) return reply(hit, "hit");
    stale = hit ?? null;
  }

  const hasBody = request.method !== "GET" && request.method !== "HEAD";
  const body = hasBody ? await request.arrayBuffer() : undefined;

  const safeToReplay = request.method === "GET" || request.method === "HEAD";
  // Writes get more than one try only for a firewall block (see below), which
  // never reached WordPress. A timeout or dropped connection on a write is never
  // retried: the order may already exist.
  const attempts = 3;
  let res;
  let good = false;
  for (let i = 0; i < attempts; i++) {
    try {
      const timeoutSignal = AbortSignal.timeout(8000);
      const signal = request.signal ? AbortSignal.any([request.signal, timeoutSignal]) : timeoutSignal;
      res = await fetch(target, { method: request.method, headers, body, signal });
      // Under load Hostinger can answer 200 with an empty or HTML body, which
      // the shop cannot read. For the catalogue, only real JSON counts as an answer.
      if (cacheable && res.ok) {
        const text = await res.text();
        try {
          JSON.parse(text);
          good = true;
        } catch {
          good = false;
        }
        res = new Response(good ? text : JSON.stringify({ error: "Upstream sent an unreadable answer." }), {
          status: good ? res.status : 502,
          headers: good ? res.headers : { "content-type": "application/json" },
        });
      } else good = res.ok;
    } catch {
      if (!safeToReplay) break;
      if (i + 1 < attempts) {
        await new Promise((r) => setTimeout(r, 200 * (i + 1)));
      }
      continue;
    }
    // Hostinger's firewall answers a block with its own HTML page (403, or 429
    // for its rate limit) before PHP runs, so the order was never seen and can
    // be sent again. WooCommerce's own refusals are JSON and go straight back.
    // Checkout also carries an idempotency key, so even a repeat lands once.
    const firewallBlocked = (res.status === 403 || res.status === 429) && !(res.headers.get("content-type") ?? "").includes("json");
    // Retry what a busy backend says: hCDN 403, the rate limit (429) and
    // overload (500/502/503/504). Each attempt is capped at 8s, so a dead
    // backend still answers within the browser's patience.
    const shouldRetry = safeToReplay ? [403, 429, 500, 502, 503, 504].includes(res.status) : firewallBlocked;
    if (!shouldRetry) break;
    if (i + 1 < attempts) {
      // A rate limit or firewall block clears with time, so it gets a longer pause than a hiccup.
      const pause = res.status === 429 || firewallBlocked ? 600 * (i + 1) : 200 * (i + 1);
      await new Promise((r) => setTimeout(r, pause));
    }
  }

  if (cache && good) {
    const copy = new Response(res.clone().body, { status: res.status });
    for (const h of ["content-type", "x-wp-total", "x-wp-totalpages", "link"]) {
      const v = res.headers.get(h);
      if (v) copy.headers.set(h, v);
    }
    copy.headers.set("x-gedu-saved", String(Date.now()));
    copy.headers.set("cache-control", `public, max-age=${KEEP_SECONDS}`);
    const saving = cache.put(cacheKey, copy).catch(() => {});
    if (context.waitUntil) context.waitUntil(saving);
    else await saving;
  }
  // The backend failed, but the shopper can still see what it said a moment ago.
  if (stale && !good) return reply(stale, "stale");

  if (!res) {
    return new Response(JSON.stringify({ error: "Upstream temporarily unavailable." }), {
      status: 502,
      headers: { "content-type": "application/json", "cache-control": "no-store" },
    });
  }

  return reply(res, cache ? "miss" : null);
}
