import assert from "node:assert/strict";
import test from "node:test";

import { checkRateLimit } from "../functions/_shared/security.js";
import { onRequest as proxyRequest } from "../functions/wp/[[path]].js";
import { onRequestPost as abandonedPost } from "../functions/abandoned.js";

test("mutation proxy never automatically replays a POST", async () => {
  const originalFetch = globalThis.fetch;
  let calls = 0;
  globalThis.fetch = async () => {
    calls += 1;
    return new Response("failed", { status: 503 });
  };
  try {
    const response = await proxyRequest({
      request: new Request("https://gedushop.com/wp/wc/store/v1/checkout", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: "{}",
      }),
      params: { path: ["wc", "store", "v1", "checkout"] },
    });
    assert.equal(response.status, 503);
    assert.equal(calls, 1);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("read-only proxy retries a temporary upstream failure", async () => {
  const originalFetch = globalThis.fetch;
  let calls = 0;
  globalThis.fetch = async () => {
    calls += 1;
    return calls === 1 ? new Response("failed", { status: 503 }) : new Response("[]", { status: 200, headers: { "content-type": "application/json" } });
  };
  try {
    const response = await proxyRequest({
      request: new Request("https://gedushop.com/wp/wc/store/v1/products"),
      params: { path: ["wc", "store", "v1", "products"] },
    });
    assert.equal(response.status, 200);
    assert.equal(calls, 2);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("edge limiter blocks after the configured allowance", async () => {
  const request = new Request("https://gedushop.com/api/orders", {
    headers: { "cf-connecting-ip": `test-${crypto.randomUUID()}` },
  });
  const scope = `test-${crypto.randomUUID()}`;
  assert.equal((await checkRateLimit(request, { scope, limit: 2, windowSeconds: 60 })).allowed, true);
  assert.equal((await checkRateLimit(request, { scope, limit: 2, windowSeconds: 60 })).allowed, true);
  assert.equal((await checkRateLimit(request, { scope, limit: 2, windowSeconds: 60 })).allowed, false);
});

test("abandoned-cart endpoint silently rejects invalid snapshots", async () => {
  const originalFetch = globalThis.fetch;
  let forwarded = false;
  globalThis.fetch = async () => {
    forwarded = true;
    return new Response(null, { status: 204 });
  };
  try {
    const response = await abandonedPost({
      request: new Request("https://gedushop.com/abandoned", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ phone: "123", items: [] }),
      }),
      env: { CART_BEACON_SECRET: "test-secret", SUITE_URL: "https://suite.example" },
    });
    assert.equal(response.status, 204);
    assert.equal(forwarded, false);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

/** A stand-in for Cloudflare's edge cache, so the proxy's caching can run under node. */
function withEdgeCache(run) {
  const store = new Map();
  const original = globalThis.caches;
  globalThis.caches = {
    default: {
      match: async (req) => store.get(req.url)?.clone(),
      put: async (req, res) => void store.set(req.url, res),
    },
  };
  return run(store).finally(() => {
    globalThis.caches = original;
  });
}

const productsCall = (path = ["wc", "store", "v1", "products"], query = "?on_sale=true") => ({
  request: new Request(`https://gedushop.com/wp/${path.join("/")}${query}`),
  params: { path },
});
const json = (body, status = 200) => new Response(body, { status, headers: { "content-type": "application/json" } });

test("read-only proxy waits out the backend's rate limit", async () => {
  const originalFetch = globalThis.fetch;
  let calls = 0;
  globalThis.fetch = async () => {
    calls += 1;
    return calls === 1 ? new Response("", { status: 429 }) : json("[]");
  };
  try {
    const response = await proxyRequest(productsCall());
    assert.equal(response.status, 200);
    assert.equal(calls, 2);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("catalogue answers are served from the edge for a minute", () =>
  withEdgeCache(async () => {
    const originalFetch = globalThis.fetch;
    let calls = 0;
    globalThis.fetch = async () => {
      calls += 1;
      return json('[{"id":1}]');
    };
    try {
      assert.equal((await proxyRequest(productsCall())).headers.get("x-gedu-cache"), "miss");
      const second = await proxyRequest(productsCall());
      assert.equal(second.headers.get("x-gedu-cache"), "hit");
      assert.equal(await second.text(), '[{"id":1}]');
      assert.equal(calls, 1);
    } finally {
      globalThis.fetch = originalFetch;
    }
  }));

test("a failing backend falls back to the last good catalogue copy", () =>
  withEdgeCache(async (store) => {
    const originalFetch = globalThis.fetch;
    const old = json('[{"id":7}]');
    old.headers.set("x-gedu-saved", String(Date.now() - 10 * 60 * 1000));
    store.set("https://wp.gedushop.com/wp-json/wc/store/v1/products?on_sale=true", old);
    globalThis.fetch = async () => new Response("", { status: 429 });
    try {
      const response = await proxyRequest(productsCall());
      assert.equal(response.status, 200);
      assert.equal(response.headers.get("x-gedu-cache"), "stale");
      assert.equal(await response.text(), '[{"id":7}]');
    } finally {
      globalThis.fetch = originalFetch;
    }
  }));

test("cart reads are never cached", () =>
  withEdgeCache(async (store) => {
    const originalFetch = globalThis.fetch;
    globalThis.fetch = async () => json("{}");
    try {
      const response = await proxyRequest(productsCall(["wc", "store", "v1", "cart"], ""));
      assert.equal(response.headers.get("x-gedu-cache"), null);
      assert.equal(store.size, 0);
    } finally {
      globalThis.fetch = originalFetch;
    }
  }));

test("an empty 200 from the backend is retried, not handed to the shop", async () => {
  const originalFetch = globalThis.fetch;
  let calls = 0;
  globalThis.fetch = async () => {
    calls += 1;
    return calls === 1 ? new Response("", { status: 200 }) : json('[{"id":3}]');
  };
  try {
    const response = await proxyRequest(productsCall());
    assert.equal(response.status, 200);
    assert.equal(await response.text(), '[{"id":3}]');
    assert.equal(calls, 2);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

const checkoutCall = () => ({
  request: new Request("https://gedushop.com/wp/wc/store/v1/checkout", {
    method: "POST",
    headers: { "content-type": "application/json", "x-gedu-idempotency-key": "test-key" },
    body: '{"payment_method":"bkash"}',
  }),
  params: { path: ["wc", "store", "v1", "checkout"] },
});

test("an order the firewall blocked is sent again, with the same body and key", async () => {
  const originalFetch = globalThis.fetch;
  const seen = [];
  globalThis.fetch = async (url, init) => {
    seen.push([new TextDecoder().decode(init.body), init.headers.get("x-gedu-idempotency-key")]);
    return seen.length === 1
      ? new Response("<!DOCTYPE html><title>403 Forbidden</title>", { status: 403, headers: { "content-type": "text/html" } })
      : json('{"order_id":1}');
  };
  try {
    const response = await proxyRequest(checkoutCall());
    assert.equal(response.status, 200);
    assert.equal(seen.length, 2);
    assert.deepEqual(seen[1], ['{"payment_method":"bkash"}', "test-key"]);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("WooCommerce refusing an order is not retried", async () => {
  const originalFetch = globalThis.fetch;
  let calls = 0;
  globalThis.fetch = async () => {
    calls += 1;
    return json('{"code":"woocommerce_rest_invalid_nonce"}', 403);
  };
  try {
    const response = await proxyRequest(checkoutCall());
    assert.equal(response.status, 403);
    assert.equal(calls, 1);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("an order whose connection dropped is never sent twice", async () => {
  const originalFetch = globalThis.fetch;
  let calls = 0;
  globalThis.fetch = async () => {
    calls += 1;
    throw new TypeError("network connection lost");
  };
  try {
    const response = await proxyRequest(checkoutCall());
    assert.equal(response.status, 502);
    assert.equal(calls, 1);
  } finally {
    globalThis.fetch = originalFetch;
  }
});
