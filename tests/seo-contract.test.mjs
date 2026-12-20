// The SEO a redesign must not lose, checked against the built HTML in out/.
// Run after `npm run build`.
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";

const SITE = "https://gedushop.com";
const html = (path) => readFileSync(join("out", path, "index.html"), "utf8");
const canonical = (page) => page.match(/<link[^>]+rel="canonical"[^>]+href="([^"]+)"/)?.[1];
const description = (page) => page.match(/<meta[^>]+name="description"[^>]+content="([^"]+)"/)?.[1];
const h1Count = (page) => (page.match(/<h1[\s>]/g) ?? []).length;
const jsonLd = (page) => (page.match(/application\/ld\+json/g) ?? []).length;
const noindex = (page) => /<meta[^>]+name="robots"[^>]+content="[^"]*noindex/.test(page);

const productSlug = readdirSync("out/product").find((name) => existsSync(join("out/product", name, "index.html")));

const INDEXABLE = ["", "shop", "category/toys", `product/${productSlug}`, "combos", "about", "faq", "guide", "guide/toys-by-age"];
for (const path of INDEXABLE) {
  test(`/${path} keeps its indexable metadata`, () => {
    const page = html(path);
    assert.ok(/<title>[^<]{10,}<\/title>/.test(page), "title");
    assert.ok((description(page) ?? "").length >= 50, "meta description");
    assert.equal(canonical(page), `${SITE}/${path ? `${path}/` : ""}`);
    assert.equal(h1Count(page), 1, "exactly one h1");
    assert.equal(noindex(page), false, "not noindexed");
  });
}

for (const path of ["cart", "checkout", "wishlist", "my-orders", "track"]) {
  test(`/${path} stays out of the index`, () => assert.ok(noindex(html(path))));
}

test("catalog pages ship products in the HTML, not after hydration", () => {
  for (const path of ["", "shop", "category/toys"]) {
    assert.ok((html(path).match(/href="\/product\//g) ?? []).length >= 12, path);
  }
});

test("structured data survives on home and product pages", () => {
  assert.ok(jsonLd(html("")) >= 1);
  const product = html(`product/${productSlug}`);
  assert.ok(product.includes('"@type":"Product"'), "Product schema");
  assert.ok(product.includes('"@type":"BreadcrumbList"'), "Breadcrumbs");
  assert.ok(product.includes('"offers"'), "Offer");
});

test("sitemap lists final trailing-slash URLs", () => {
  const urls = [...readFileSync("out/sitemap.xml", "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  assert.ok(urls.length > 100);
  for (const url of urls) assert.ok(url === SITE || url.endsWith("/"), url);
});

for (const path of ["", "shop", "category/toys", `product/${productSlug}`, "faq"]) {
  test(`/en/${path} is a full English page paired with its Bangla one`, () => {
    const page = html(join("en", path));
    const suffix = path ? `${path}/` : "";
    assert.ok(page.includes('<html lang="en"'), "lang");
    assert.ok(!noindex(page), "indexable");
    assert.equal(h1Count(page), 1, "one h1");
    assert.equal(canonical(page), `${SITE}/en/${suffix}`);
    assert.ok(/<title>[^<]{10,}<\/title>/.test(page), "title");
    assert.ok(description(page), "description");
    for (const [lang, url] of [["bn", `${SITE}/${suffix}`], ["en", `${SITE}/en/${suffix}`], ["x-default", `${SITE}/${suffix}`]]) {
      assert.ok(page.includes(`hrefLang="${lang}" href="${url}"`), `hreflang ${lang}`);
    }
  });
}

test("age pages exist in both languages", () => {
  assert.match(html("age/1-3-years"), /<h1[^>]*>১-৩ বছরের বাচ্চার খেলনা ও জিনিস</);
  assert.ok(html(join("en", "age/1-3-years")).includes('<html lang="en"'));
  assert.ok(html("category/toys").includes('href="/age/1-3-years/"'));
  assert.ok(html("age/3-6-years").includes('href="/age/3-6-years/page/2/"'), "pager links on");
  assert.equal(canonical(html("age/3-6-years/page/2")), `${SITE}/age/3-6-years/page/2/`);
  assert.ok(html(join("en", "age/3-6-years/page/2")).includes('<html lang="en"'));
  assert.ok(readFileSync("out/sitemap.xml", "utf8").includes(`<loc>${SITE}/age/3-6-years/page/2/</loc>`));
});

test("the organization names its social profiles", () => {
  for (const profile of ["facebook.com/gedushop", "instagram.com/gedushop", "youtube.com/@GeduShop", "tiktok.com/@gedushop"]) {
    assert.ok(html("").includes(profile), profile);
  }
});

test("search-worded headings and the brand are in the HTML", () => {
  assert.match(html("category/toys"), /<h1[^>]*>বাচ্চাদের খেলনা</);
  assert.match(html(join("en", "category/toys")), /<h1[^>]*>Kids &amp; Baby Toys</);
  assert.match(html(""), /<title>[^<]*GeduShop<\/title>/);
});

test("guides carry Article data, link to the shop and are in the sitemap", () => {
  const page = html("guide/toys-by-age");
  assert.match(page, /"@type":"Article"/);
  assert.ok(page.includes('href="/category/toys/"'));
  assert.ok(html("category/toys").includes('href="/guide/toys-by-age/"'));
  const sitemap = readFileSync("out/sitemap.xml", "utf8");
  for (const url of [`${SITE}/guide/toys-by-age/`, `${SITE}/en/guide/toys-by-age/`]) assert.ok(sitemap.includes(`<loc>${url}</loc>`), url);
});

test("phase 3 guides are built BN+EN, in sitemap and llms.txt, with internal links", () => {
  const slugs = ["newborn-essentials-budget", "educational-toys-by-age", "birthday-gift-budget", "baby-dress-by-season"];
  const sitemap = readFileSync("out/sitemap.xml", "utf8");
  const llms = readFileSync("out/llms.txt", "utf8");
  for (const slug of slugs) {
    assert.match(html(`guide/${slug}`), /"@type":"Article"/, slug);
    assert.ok(html(join("en", `guide/${slug}`)).includes('<html lang="en"'), `en ${slug}`);
    for (const url of [`${SITE}/guide/${slug}/`, `${SITE}/en/guide/${slug}/`]) assert.ok(sitemap.includes(`<loc>${url}</loc>`), url);
    assert.ok(llms.includes(`https://gedushop.com/guide/${slug}/`), `llms ${slug}`);
  }
  assert.ok(html("guide/educational-toys-by-age").includes('href="/age/3-6-years/"'));
  assert.ok(html("guide/newborn-essentials-budget").includes('href="/guide/newborn-checklist/"'));
});

test("a missing /en/ URL gets an English, unindexed 404", () => {
  const page = readFileSync("out/en/404.html", "utf8");
  assert.ok(page.includes('<html lang="en"'));
  assert.ok(noindex(page));
});

test("AI crawlers are allowed and llms.txt is published", () => {
  const robots = readFileSync("out/robots.txt", "utf8");
  // Next emits the AI agents as one group sharing Allow/Disallow lines.
  for (const bot of ["OAI-SearchBot", "GPTBot", "ClaudeBot", "PerplexityBot", "Google-Extended", "CCBot", "Meta-ExternalAgent"]) {
    assert.ok(robots.includes(`User-Agent: ${bot}`), bot);
  }
  assert.match(robots, /User-Agent: AI2Bot\nAllow: \/\nDisallow: \/api\//, "AI group allows site, blocks api");
  assert.ok(!/Disallow: \/\n/.test(robots), "nothing blocked site-wide");
  const llms = readFileSync("out/llms.txt", "utf8");
  assert.match(llms, /^# GeduShop/);
  assert.ok(llms.includes("https://gedushop.com/category/toys/"), "category link");
  assert.ok(llms.includes("Aftabnagar, Dhaka 1212"), "address");
});

test("footer and contact name the address and social profiles", () => {
  const home = html("");
  assert.ok(home.includes("আফতাবনগর, ঢাকা ১২১২"), "footer address");
  assert.ok(home.includes('href="https://www.facebook.com/gedushop"'), "footer facebook");
  assert.ok(home.includes('href="https://www.instagram.com/gedushop"'), "footer instagram");
  assert.ok(home.includes('"addressLocality":"Aftabnagar"'), "organization address schema");
  assert.ok(html("contact").includes("আফতাবনগর, ঢাকা ১২১২"), "contact address");
});

test("shop page carries descriptive copy and guide bylines are visible", () => {
  assert.ok(html("shop").includes("বাংলাদেশে বেবি পণ্য ও বাচ্চাদের খেলনা"), "shop seo heading");
  assert.ok(html("shop").includes('href="/age/1-3-years/"'), "shop age links");
  assert.ok(html("guide/toys-by-age").includes("GeduShop টিম"), "guide author");
  assert.match(html("guide/toys-by-age"), /"datePublished":"2026-11-01"/, "guide date schema");
  assert.ok(html("guide").includes("GeduShop টিম"), "guide listing author");
});

test("product feed is published with GS ids and honest fields", () => {
  const xml = readFileSync("out/feed/products.xml", "utf8");
  const items = (xml.match(/<item>/g) ?? []).length;
  assert.ok(items > 100, `feed items ${items}`);
  assert.match(xml, /<g:id>GS-\d+<\/g:id>/, "GS id");
  assert.ok(xml.includes("<g:identifier_exists>no</g:identifier_exists>"), "no invented identifiers");
  assert.ok(!xml.includes("<g:brand>"), "no invented brand");
  assert.ok(!xml.includes("<g:shipping>"), "no flat shipping claim");
  assert.match(xml, /<g:price>\d+\.\d{2} BDT<\/g:price>/, "BDT price");
  assert.ok(xml.includes(`${SITE}/en/product/`), "EN product links");
  const tsv = readFileSync("out/feed/products.tsv", "utf8");
  assert.equal(tsv.trim().split("\n").length, items + 1, "tsv rows match xml items");
  assert.ok(readFileSync("out/llms.txt", "utf8").includes(`${SITE}/feed/products.xml`), "llms lists feed");
  // Only Google's valid age_group values; parent-use maps to "adult" and
  // all-ages party items omit the field instead of faking a child age.
  for (const value of xml.matchAll(/<g:age_group>([^<]+)<\/g:age_group>/g)) {
    assert.ok(["newborn", "infant", "toddler", "kids", "adult"].includes(value[1]), `age_group ${value[1]}`);
  }
});

test("catalog age data covers the reviewed non-child-age products", () => {
  const seed = JSON.parse(readFileSync("wp-plugin/gedushop-catalog/product-catalog-data.json", "utf8"));
  assert.deepEqual(seed["2041"].ages, ["6-12-months"], "teats are 6-12 months");
  for (const id of ["2402", "2034", "1998"]) assert.deepEqual(seed[id].ages, ["parent-use"], `GS-${id} parent-use`);
  for (const id of ["2027", "2010", "2009", "2008"]) assert.deepEqual(seed[id].ages, ["all-ages"], `GS-${id} all-ages`);
  const plugin = readFileSync("wp-plugin/gedushop-catalog/gedushop-catalog.php", "utf8");
  assert.ok(plugin.includes("'parent-use'") && plugin.includes("'all-ages'"), "plugin allows both slugs");
});

test("product JSON-LD sku matches the feed id and claims nothing false", () => {
  const product = html(`product/${productSlug}`);
  assert.match(product, /"sku":"GS-\d+"/, "GS sku");
  assert.ok(!product.includes('"brand":'), "no invented brand");
  assert.ok(!product.includes("shippingDetails"), "no flat shipping claim");
  assert.ok(product.includes('"hasMerchantReturnPolicy"'), "return policy kept");
  assert.ok(product.includes('"seller"'), "seller kept");
});
