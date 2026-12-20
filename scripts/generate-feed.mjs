// Build-time product feed (Google/Bing Merchant format), written into the
// static export at /feed/products.xml and /feed/products.tsv.
//
// Why: the feed is the canonical product record AI shopping surfaces and
// merchant programs read. Google Merchant Center does not support Bangladesh
// yet, but Bing/Copilot can test against it, ChatGPT feed upload is ready the
// day BD/BDT opens, and crawlers get structured price/stock either way.
// Generating it inside the same build that renders the product pages means
// feed and pages can never disagree by more than one build cycle.
//
// Data rules (see SEO Phase 2 prep): id is the visible GS-<woo id> code,
// English titles link to /en/ pages, no brand/gtin/mpn is invented
// (identifier_exists=no), and shipping is omitted — ৳80 Dhaka / ৳120 outside /
// free ≥৳1,500 is account-level configuration, not a flat per-item value.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WP_URL = process.env.WP_URL ?? "https://wp.gedushop.com";
const STORE_API = `${WP_URL}/wp-json/wc/store/v1`;
const SITE = "https://gedushop.com";
const OUT_DIR = join(process.cwd(), "out", "feed");

// WooCommerce category slug -> Google product category (text path form)
const GOOGLE_CATEGORY = {
  toys: "Toys & Games",
  education: "Toys & Games > Educational Toys",
  "combo-offers": "Toys & Games",
  party: "Toys & Games > Party Supplies",
  sports: "Sporting Goods",
  "baby-clothing": "Apparel & Accessories > Clothing > Baby & Toddler Clothing",
  clothings: "Apparel & Accessories > Clothing > Baby & Toddler Clothing",
  "accessories-jewelry": "Apparel & Accessories > Jewelry",
  "feeding-nursing": "Baby & Toddler > Nursing & Feeding",
  "health-safety": "Baby & Toddler > Baby Health",
  "nursery-bedding": "Baby & Toddler > Nursery",
  "skincare-bath": "Baby & Toddler > Diapering",
  "strollers-carriers": "Baby & Toddler > Baby Transport",
  "school-stationery-supplies": "Office Supplies",
  "gift-box": "Toys & Games",
};
const DEFAULT_GOOGLE_CATEGORY = "Baby & Toddler";

// gedushop-catalog age slugs -> Google age_group values + human label.
// "parent-use" (earpick, milk storage bags, bottle brush) is an adult
// product, so Google's valid "adult" value is the truthful one.
// "all-ages" (party items) has no single Google value — claiming "kids"
// would fake a child age, so age_group is omitted for those on purpose
// and they are not reported as missing data.
const AGE_GROUP = {
  "0-6-months": ["infant", "babies 0-6 months"],
  "6-12-months": ["infant", "babies 6-12 months"],
  "1-3-years": ["toddler", "children 1-3 years"],
  "3-6-years": ["kids", "children 3-6 years"],
  "6-plus": ["kids", "children 6 years and up"],
  "parent-use": ["adult", "parents"],
};
const AGE_ORDER = ["newborn", "infant", "toddler", "kids", "adult"];

// Same retry posture as src/lib/wp.ts: Hostinger's edge intermittently
// answers 403/429/5xx, and a partial catalogue must fail the build loudly
// rather than publish a feed with products silently missing.
async function fetchRetry(url, attempts = 8) {
  let last = null;
  let lastErr = null;
  for (let i = 0; i < attempts; i++) {
    try {
      const res = await fetch(url, { headers: { "User-Agent": "GeduShopFeed/1.0" } });
      if (res.ok) return res;
      last = res;
      if (res.status !== 403 && res.status !== 429 && res.status < 500) return res;
    } catch (e) {
      lastErr = e;
    }
    const pause = last?.status === 429 ? 1500 * (i + 1) : 500 * (i + 1);
    await new Promise((r) => setTimeout(r, Math.min(pause, 6000)));
  }
  if (last) return last;
  throw lastErr ?? new Error(`fetch failed: ${url}`);
}

async function fetchProducts() {
  const all = [];
  const seen = new Set();
  let expected = null;
  for (let page = 1; page <= 20; page++) {
    const res = await fetchRetry(`${STORE_API}/products?per_page=100&page=${page}`);
    if (!res.ok) throw new Error(`Store API ${res.status} on /products page ${page} (feed)`);
    if (expected === null) {
      const total = Number(res.headers.get("x-wp-total"));
      if (!Number.isInteger(total) || total <= 0) {
        throw new Error("Store API gave no usable x-wp-total — refusing to publish a feed whose size cannot be checked");
      }
      expected = total;
    }
    const list = await res.json();
    for (const p of list) {
      if (seen.has(p.id)) continue;
      seen.add(p.id);
      all.push(p);
    }
    if (all.length >= expected || list.length === 0) break;
  }
  if (expected === null || all.length < expected) {
    throw new Error(`Store API returned ${all.length} of ${expected ?? "an unknown number of"} products — refusing to publish an incomplete feed`);
  }
  return { products: all, expected };
}

const ENTITIES = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };
function cleanText(raw, limit = 5000) {
  const text = (raw ?? "")
    .replace(/<[^>]+>/g, " ")
    .replace(/&(#\d+|#x[0-9a-f]+|[a-z]+);/gi, (m, body) => {
      if (body.startsWith("#x")) return String.fromCodePoint(parseInt(body.slice(2), 16));
      if (body.startsWith("#")) return String.fromCodePoint(Number(body.slice(1)));
      return ENTITIES[body.toLowerCase()] ?? m;
    })
    .replace(/\s+/g, " ")
    .trim();
  return text.slice(0, limit);
}

const money = (minorValue, minorUnit) => `${(Number(minorValue) / 10 ** minorUnit).toFixed(2)} BDT`;
const xmlEscape = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function toFeedRow(p, missing) {
  const prices = p.prices ?? {};
  const minor = prices.currency_minor_unit ?? 2;
  const regular = Number(prices.regular_price || prices.price || 0);
  const sale = Number(prices.sale_price || 0);
  const current = Number(prices.price || 0);
  const onSale = Boolean(p.on_sale) && sale > 0 && sale < regular;

  const cats = p.categories ?? [];
  const googleCat = cats.map((c) => GOOGLE_CATEGORY[c.slug]).find(Boolean) ?? DEFAULT_GOOGLE_CATEGORY;
  const ages = p.extensions?.gedushop_catalog?.ages ?? [];
  const ageEntries = ages.map((a) => AGE_GROUP[a]).filter(Boolean);
  const ageGroup = ageEntries.map(([g]) => g).sort((a, b) => AGE_ORDER.indexOf(a) - AGE_ORDER.indexOf(b))[0] ?? "";
  const allAges = ages.includes("all-ages");
  const ageLabel = ageEntries[0]?.[1] ?? (allAges ? "all ages" : "babies and children");
  const images = (p.images ?? []).map((i) => i.src).filter(Boolean);
  const title = cleanText(p.name, 150);

  let description = cleanText(p.short_description) || cleanText(p.description);
  if (!description) {
    // Description is a required feed field. A truthful generated line beats
    // dropping the product; the real fix is a short description in
    // WooCommerce, so every fallback is reported by name at build time.
    const category = cleanText(cats[0]?.name ?? "Baby & kids products");
    description = `${title} — ${category} for ${ageLabel}, from GeduShop Bangladesh. Cash on delivery nationwide; pay when the parcel arrives.`;
    missing.descriptions.push(`GS-${p.id} ${title}`);
  }
  if (!ageGroup && !allAges) missing.ages.push(`GS-${p.id} ${title}`);
  if (!images.length) missing.images.push(`GS-${p.id} ${title}`);

  return {
    id: `GS-${p.id}`,
    title,
    description,
    link: `${SITE}/en/product/${p.slug}/`,
    image_link: images[0] ?? "",
    additional_image_link: images.slice(1, 11),
    availability: p.is_in_stock && p.is_purchasable ? "in_stock" : "out_of_stock",
    price: money(onSale ? regular : current, minor),
    sale_price: onSale ? money(sale, minor) : "",
    condition: "new",
    brand: "",
    gtin: "",
    mpn: "",
    identifier_exists: "no",
    google_product_category: googleCat,
    product_type: cats.map((c) => cleanText(c.name)).join(" > "),
    age_group: ageGroup,
    gender: "unisex",
    custom_label_0: p.extensions?.gedushop?.free_shipping ? "free_shipping" : "",
  };
}

const { products, expected } = await fetchProducts();
const missing = { descriptions: [], ages: [], images: [] };
const rows = products.map((p) => toFeedRow(p, missing));
if (rows.length !== expected) {
  throw new Error(`Feed rows ${rows.length} != API total ${expected} — refusing to publish`);
}

mkdirSync(OUT_DIR, { recursive: true });

const fields = Object.keys(rows[0] ?? {});
const tsv = [
  fields.join("\t"),
  ...rows.map((r) => fields.map((f) => (Array.isArray(r[f]) ? r[f].join(",") : r[f]).replace(/[\t\r\n]+/g, " ")).join("\t")),
].join("\n");
writeFileSync(join(OUT_DIR, "products.tsv"), `${tsv}\n`, "utf8");

const items = rows
  .map((r) => {
    const lines = ["<item>"];
    for (const [k, v] of Object.entries(r)) {
      if (Array.isArray(v)) {
        for (const one of v) lines.push(`  <g:${k}>${xmlEscape(one)}</g:${k}>`);
      } else if (v) {
        lines.push(`  <g:${k}>${xmlEscape(v)}</g:${k}>`);
      }
    }
    lines.push("</item>");
    return lines.join("\n");
  })
  .join("\n");
writeFileSync(
  join(OUT_DIR, "products.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">\n<channel>\n<title>GeduShop</title>\n<link>${SITE}/</link>\n<description>Baby toys, kids clothes and essentials in Bangladesh, cash on delivery.</description>\n${items}\n</channel>\n</rss>\n`,
  "utf8",
);

const inStock = rows.filter((r) => r.availability === "in_stock").length;
const onSale = rows.filter((r) => r.sale_price).length;
console.log(`Feed: ${rows.length}/${expected} products (${inStock} in stock, ${onSale} on sale) -> out/feed/products.xml + products.tsv`);
for (const [label, list] of [["fallback description", missing.descriptions], ["missing age_group", missing.ages], ["missing image", missing.images]]) {
  if (list.length) console.log(`Feed warning — ${label} (${list.length}): ${list.join("; ")}`);
}
