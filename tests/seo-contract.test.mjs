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

test("a missing /en/ URL gets an English, unindexed 404", () => {
  const page = readFileSync("out/en/404.html", "utf8");
  assert.ok(page.includes('<html lang="en"'));
  assert.ok(noindex(page));
});
