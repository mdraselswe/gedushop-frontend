import { readFileSync } from "node:fs";
import { expect, test, type Page } from "@playwright/test";
import { COUPON, gaEvents, mockShop, pixelEvents } from "./mocks";

/** The purchase flow is asserted against the English labels; Bangla is checked on its own below. */
async function useEnglish(page: Page) {
  const goto = page.goto.bind(page);
  page.goto = (url, options) => goto(url.startsWith("/en") ? url : `/en${url}`, options);
}

async function addFirstProductFromHome(page: Page) {
  await page.goto("/");
  await page.getByRole("button", { name: "Add to cart", exact: true }).first().click();
  await expect(page.getByRole("button", { name: "Increase quantity" }).first()).toBeVisible();
}

async function fillCheckout(page: Page, phone = "01712345678") {
  await page.locator("#checkout-name").fill("Rahim");
  await page.locator("#checkout-phone").fill(phone);
  await page.locator("#checkout-address").fill("House 1, Road 2");
  await page.locator("#checkout-district").selectOption({ label: "Dhaka" });
  await page.locator("#checkout-area").selectOption("Dhaka Sadar");
}

test("home adds a product and the card becomes a stepper", async ({ page }) => {
  await mockShop(page);
  await useEnglish(page);
  await addFirstProductFromHome(page);
  expect(await pixelEvents(page)).toContain("AddToCart");
  expect(await gaEvents(page)).toContain("add_to_cart");
});

test("GA stays silent without analytics consent", async ({ page }) => {
  await mockShop(page);
  await useEnglish(page);
  await page.addInitScript(() => {
    localStorage.setItem(
      "gedu_cookie_consent",
      JSON.stringify({ necessary: true, analytics: false, marketing: true, savedAt: new Date().toISOString() }),
    );
  });
  await addFirstProductFromHome(page);
  expect(await gaEvents(page)).toEqual([]);
});

test("product page adds to cart and Buy Now reaches checkout", async ({ page }) => {
  await mockShop(page);
  await useEnglish(page);
  await page.goto("/");
  const href = await page.locator('a[href^="/en/product/"]').first().getAttribute("href");
  await page.goto(href!);
  await expect(page.locator("h1")).toBeVisible();
  await expect(page.locator('script[type="application/ld+json"]').first()).toBeAttached();

  await page.getByRole("button", { name: "Add to Cart", exact: true }).first().click();
  await expect.poll(() => pixelEvents(page)).toContain("AddToCart");
  await page.goto(href!);
  await page.getByRole("button", { name: "Buy Now" }).first().click();
  await expect(page).toHaveURL(/\/checkout\/?$/);
});

test("cart changes quantity, applies coupons and removes the item", async ({ page }) => {
  await mockShop(page);
  await useEnglish(page);
  await addFirstProductFromHome(page);
  await page.goto("/cart/");
  const main = page.locator("main");

  await main.getByRole("button", { name: "Increase quantity" }).click();
  await expect(main.getByText("৳1,000").first()).toBeVisible();

  const coupon = main.getByPlaceholder("Coupon code");
  await coupon.fill("NOPE");
  await main.getByRole("button", { name: "Apply" }).click();
  await expect(main.getByText("This coupon code is not valid.")).toBeVisible();
  await coupon.fill(COUPON);
  await main.getByRole("button", { name: "Apply" }).click();
  await expect(main.getByRole("button", { name: `Remove coupon ${COUPON}` })).toBeVisible();
  await main.getByRole("button", { name: `Remove coupon ${COUPON}` }).click();

  await main.getByRole("button", { name: "Remove item" }).click();
  await expect(main.getByRole("button", { name: "Remove item" })).toHaveCount(0);
});

test("checkout refuses an incomplete form without calling the shop", async ({ page }) => {
  const shop = await mockShop(page);
  await useEnglish(page);
  await addFirstProductFromHome(page);
  await page.goto("/checkout/");
  await page.getByRole("button", { name: "Place Order" }).click();
  await expect(page.locator("#checkout-name-error")).toBeVisible();
  await expect(page.locator("#checkout-name")).toBeFocused();
  await page.locator("#checkout-name").fill("Rahim");
  await page.locator("#checkout-phone").fill("123");
  await page.getByRole("button", { name: "Place Order" }).click();
  await expect(page.locator("#checkout-phone-error")).toBeVisible();
  expect(shop.checkouts).toHaveLength(0);
});

test("cash on delivery order reaches success once and tracks Purchase once", async ({ page }) => {
  const shop = await mockShop(page);
  await useEnglish(page);
  await addFirstProductFromHome(page);
  await page.goto("/checkout/");
  await fillCheckout(page);
  // Delivery is priced by the area, and the total follows it.
  await expect(page.getByText("৳60").first()).toBeVisible();
  await expect(page.getByText("৳560").first()).toBeVisible();
  await page.getByRole("button", { name: "Place Order" }).click();

  await expect(page).toHaveURL(/\/checkout\/success\/?\?order=9001/);
  await expect(page.getByText("9001").first()).toBeVisible();
  expect(shop.checkouts).toHaveLength(1);
  const { body, idempotencyKey } = shop.checkouts[0];
  expect(idempotencyKey).toBeTruthy();
  expect(body.payment_method).toBe("cod");
  expect(body.billing_address).toMatchObject({
    first_name: "Rahim",
    // Woo refuses an order with no last name; single names are common here.
    last_name: "-",
    phone: "01712345678",
    city: "Dhaka Sadar",
    state: "BD-13",
    country: "BD",
  });

  await expect.poll(() => pixelEvents(page)).toContain("Purchase");
  await expect.poll(() => gaEvents(page)).toContain("purchase");
  await page.reload();
  await expect(page.getByText("9001").first()).toBeVisible();
  expect((await pixelEvents(page)).filter((e) => e === "Purchase")).toHaveLength(1);
  expect(await gaEvents(page)).not.toContain("purchase");

  await page.goto("/my-orders/");
  await expect(page.getByText("9001").first()).toBeVisible();
});

test("the cart is empty after an order, without a reload", async ({ page }) => {
  await mockShop(page);
  await useEnglish(page);
  await addFirstProductFromHome(page);
  await page.goto("/checkout/");
  await fillCheckout(page);
  await page.getByRole("button", { name: "Place Order" }).click();
  await expect(page).toHaveURL(/\/checkout\/success\/?\?order=9001/);

  // Leaving the success page by its own link keeps the app running, so the
  // cart shown is the one held in memory, not one fetched afresh.
  await page.getByRole("link", { name: "Continue Shopping" }).click();
  await expect(page).toHaveURL(/\/(en\/?)?$/);
  await expect(page.getByRole("link", { name: "Cart", exact: true }).first()).toBeVisible();
  await expect(page.getByRole("link", { name: /^Cart, \d/ })).toHaveCount(0);
});

test("a retried order reuses its idempotency key", async ({ page }) => {
  const shop = await mockShop(page);
  await useEnglish(page);
  shop.failNextCheckouts(1);
  await addFirstProductFromHome(page);
  await page.goto("/checkout/");
  await fillCheckout(page);
  await page.getByRole("button", { name: "Place Order" }).click();
  await expect(page.getByText("Temporary shop error")).toBeVisible();
  await page.getByRole("button", { name: "Place Order" }).click();
  await expect(page).toHaveURL(/\/checkout\/success/);
  expect(shop.checkouts).toHaveLength(2);
  expect(shop.checkouts[1].idempotencyKey).toBe(shop.checkouts[0].idempotencyKey);
});

test("bKash requires a transaction id and sends it with the order", async ({ page }) => {
  const shop = await mockShop(page);
  await useEnglish(page);
  await addFirstProductFromHome(page);
  await page.goto("/checkout/");
  await fillCheckout(page);
  await page.getByRole("radio", { name: /bKash/ }).check();
  await page.getByRole("button", { name: "Place Order" }).click();
  await expect(page.locator("#checkout-trxId-error")).toBeVisible();
  expect(shop.checkouts).toHaveLength(0);

  await page.locator("#checkout-trxId").fill("TRX123");
  await page.getByRole("button", { name: "Place Order" }).click();
  await expect(page).toHaveURL(/\/checkout\/success/);
  expect(shop.checkouts[0].body.payment_method).toBe("bkash");
  expect(shop.checkouts[0].body.extensions.gedushop.trx_id).toBe("TRX123");
});

test("the abandoned-cart beacon sends the number typed at checkout", async ({ page }) => {
  const shop = await mockShop(page);
  await useEnglish(page);
  await addFirstProductFromHome(page);
  await page.goto("/checkout/");
  await page.locator("#checkout-phone").fill("01712345678");
  await expect.poll(() => shop.beacons.length, { timeout: 6000 }).toBe(1);
  expect(shop.beacons[0].phone).toBe("01712345678");
});

test("quick view loads the full product and adds it to the cart", async ({ page }) => {
  await mockShop(page);
  await useEnglish(page);
  await page.route(/\/wp\/wc\/store\/v1\/products\/\d+/, (route) => route.fulfill({
    json: {
      id: Number(route.request().url().match(/products\/(\d+)/)![1]),
      name: "Full product",
      slug: "full-product",
      type: "simple",
      short_description: "<p>Loaded when the modal opens.</p>",
      description: "",
      on_sale: false,
      prices: { price: "50000", regular_price: "50000", sale_price: "50000", currency_code: "BDT", currency_minor_unit: 2 },
      images: [],
      categories: [],
      is_in_stock: true,
      is_purchasable: true,
      average_rating: "0",
      review_count: 0,
    },
  }));
  await page.goto("/");
  await page.getByRole("button", { name: /^Quick view:/ }).first().dispatchEvent("click");
  // Named, because desktop also opens the cart drawer, which is a dialog too.
  const dialog = page.getByRole("dialog", { name: "Full product" });
  await expect(dialog.getByText("Loaded when the modal opens.")).toBeVisible();
  await dialog.getByRole("button", { name: "Add to cart", exact: true }).click();
  await expect(dialog.getByRole("button", { name: "Increase quantity" })).toBeVisible();
});

test("home hero leads with one h1 and answers a tap on the baby", async ({ page }) => {
  await mockShop(page);
  await page.goto("/");
  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page.locator("h1")).toContainText("বাচ্চাদের খেলনা");
  // Forced: the waving arm keeps the baby's box moving, so it never counts as stable.
  await page.locator("[data-baby]").click({ force: true });
  await expect(page.locator("[data-gedu-speech]")).toHaveText("হ্যালো! আমি গেদু।");
  await page.getByRole("link", { name: "কেনাকাটা শুরু করুন" }).click();
  await expect(page).toHaveURL(/\/shop\/?$/);
});

test("reduced motion never downloads GSAP but keeps the tap reply", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await mockShop(page);
  const scripts: string[] = [];
  page.on("response", async (res) => {
    if (res.url().endsWith(".js") && (await res.text().catch(() => "")).includes("GreenSock")) scripts.push(res.url());
  });
  await page.goto("/", { waitUntil: "load" });
  await page.waitForTimeout(2500);
  // Forced: the waving arm keeps the baby's box moving, so it never counts as stable.
  await page.locator("[data-baby]").click({ force: true });
  await expect(page.locator("[data-gedu-speech]")).toBeVisible();
  expect(scripts).toEqual([]);
});

test("GSAP loads on home and moves the toys, but stays off other pages", async ({ page }) => {
  await mockShop(page);
  const scripts: string[] = [];
  page.on("response", async (res) => {
    if (res.url().endsWith(".js") && (await res.text().catch(() => "")).includes("GreenSock")) scripts.push(res.url());
  });
  await page.goto("/shop/", { waitUntil: "load" });
  await page.waitForTimeout(5000);
  expect(scripts).toEqual([]);

  await page.goto("/");
  await expect.poll(() => scripts.length, { timeout: 15000 }).toBeGreaterThan(0);
  // GSAP writes an inline transform on every cloud once the scene is running.
  await expect(page.locator("[data-cloud]").first()).toHaveAttribute("transform", /matrix|translate/, { timeout: 5000 });
});

test("coloring fills a shape and clearing resets it", async ({ page }) => {
  await mockShop(page);
  await page.goto("/play/coloring/");
  await page.getByRole("button", { name: "সবুজ" }).click();
  const part = page.locator('[data-part="0-0"]');
  await part.click();
  await expect(part).toHaveAttribute("fill", "#6fcf8e");
  await page.getByRole("button", { name: "মুছে ফেলি" }).click();
  await expect(part).toHaveAttribute("fill", "#fff");
});

test("matching every pair wins the game", async ({ page }) => {
  await mockShop(page);
  await page.goto("/play/match/");
  for (let pair = 0; pair < 6; pair++) {
    await page.locator(`[data-card="w${pair}"]`).click();
    await page.locator(`[data-card="p${pair}"]`).click();
    // The last pair ends the round, which replaces the grid.
    if (pair < 5) await expect(page.locator(`[data-card="p${pair}"]`)).toHaveClass(/bg-mint-100/);
  }
  await expect(page.getByText("বাহ! সব মিলে গেছে!")).toBeVisible();
});

test("popping the named letter five times wins the balloon game", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await mockShop(page);
  await page.goto("/play/balloons/");
  for (let i = 0; i < 5; i++) {
    const target = await page.locator("[data-target]").textContent();
    // Dispatched: resting balloons can overlap, and the game logic is what is under test here.
    await page.locator(`[data-balloon="${target}"]`).first().dispatchEvent("click");
    await expect(page.getByText(`${i + 1} / 5`).or(page.getByText("দারুণ"))).toBeVisible();
  }
  await expect(page.getByText("দারুণ! সব বেলুন ফুটে গেছে!")).toBeVisible();
});

test("dressing Gedu up puts the item on and saves a picture", async ({ page }) => {
  await mockShop(page);
  await page.goto("/play/dress-up/");
  await page.locator('[data-item="crown"]').click();
  await expect(page.locator('[data-wearing="crown"]')).toHaveCount(1);
  // Picking another hat swaps it; tapping it again takes it off.
  await page.locator('[data-item="party"]').click();
  await expect(page.locator('[data-wearing="crown"]')).toHaveCount(0);
  await page.locator('[data-item="party"]').click();
  await expect(page.locator("[data-wearing]")).toHaveCount(0);

  await page.getByRole("button", { name: "এলোমেলো সাজাই" }).click();
  await expect(page.locator("[data-wearing]")).toHaveCount(4);
  const download = page.waitForEvent("download");
  await page.getByRole("button", { name: "ছবি রাখি" }).click();
  const file = await download;
  expect(file.suggestedFilename()).toBe("gedu-shajano.png");
  const bytes = readFileSync(await file.path());
  // A real PNG, not an empty or broken canvas.
  expect(bytes.subarray(1, 4).toString()).toBe("PNG");
  expect(bytes.length).toBeGreaterThan(20_000);
});

test("winning a game puts a sticker in the sticker book", async ({ page }) => {
  await mockShop(page);
  await page.goto("/play/match/");
  for (let pair = 0; pair < 6; pair++) {
    await page.locator(`[data-card="w${pair}"]`).click();
    await page.locator(`[data-card="p${pair}"]`).click();
    if (pair < 5) await expect(page.locator(`[data-card="p${pair}"]`)).toHaveClass(/bg-mint-100/);
  }
  await expect(page.locator("[data-sticker-toast]")).toBeVisible();
  await page.goto("/play/stickers/");
  await expect(page.locator("[data-sticker-count]")).toHaveAttribute("data-sticker-count", "1");
  await expect(page.locator("[data-owned]")).toHaveCount(1);
});

test("peekaboo ends after finding Gedu three times", async ({ page }) => {
  await mockShop(page);
  await page.goto("/play/peekaboo/");
  for (let round = 0; round < 3; round++) {
    // Gedu hides again a moment after each find.
    await expect(page.locator("[data-gedu]")).toHaveCount(0);
    for (let spot = 0; spot < 3; spot++) {
      await page.locator(`[data-spot="${spot}"]`).click();
      if (await page.locator("[data-gedu]").count()) break;
    }
    await expect(page.locator("[data-gedu]")).toHaveCount(1);
  }
  await expect(page.getByText("গেদুকে ৩ বার খুঁজে পেয়েছ!")).toBeVisible();
});

test("hearing every animal finishes the animal game", async ({ page }) => {
  await mockShop(page);
  await page.goto("/play/animals/");
  for (const id of ["cow", "cat", "dog", "duck", "rooster", "goat", "frog", "tiger"]) await page.locator(`[data-animal="${id}"]`).click();
  await expect(page.locator("[data-animal-card]")).toContainText("বাঘ ডাকে, হালুম!");
  await expect(page.getByText("সব প্রাণীর ডাক শোনা হয়ে গেছে!")).toBeVisible();
});

test("the funny face changes part by part and saves", async ({ page }) => {
  await mockShop(page);
  await page.goto("/play/funny-face/");
  await page.getByRole("button", { name: "পরের নাক" }).click();
  await expect(page.locator('[data-part="nose"]')).toHaveText("শূকরের নাক");
  await page.getByRole("button", { name: "আগের নাক" }).click();
  await page.getByRole("button", { name: "আগের নাক" }).click();
  await expect(page.locator('[data-part="nose"]')).toHaveText("হাতির শুঁড়");
  const download = page.waitForEvent("download");
  await page.getByRole("button", { name: "ছবি রাখি" }).click();
  expect((await download).suggestedFilename()).toBe("mojar-mukh.png");
});

test("tracing a letter lets the child mark it written", async ({ page }) => {
  await mockShop(page);
  await page.goto("/play/trace/");
  const done = page.getByRole("button", { name: "লেখা হয়ে গেছে!" });
  await expect(done).toBeDisabled();
  const box = (await page.locator("[data-trace]").boundingBox())!;
  await page.mouse.move(box.x + 40, box.y + 40);
  await page.mouse.down();
  for (let i = 1; i <= 12; i++) await page.mouse.move(box.x + 40 + i * 20, box.y + 40 + (i % 2) * 60, { steps: 2 });
  await page.mouse.up();
  await done.click();
  await expect(page.getByText("আজ ১টা বর্ণ লিখেছ")).toBeVisible();
  await expect(page.locator("[data-trace]")).toHaveAttribute("data-trace", "আ");
});

test("bedtime lights stars and plays the lullaby", async ({ page }) => {
  await mockShop(page);
  await page.goto("/play/bedtime/");
  const sky = page.locator("[data-stars]");
  const box = (await sky.boundingBox())!;
  await page.mouse.click(box.x + box.width * 0.2, box.y + box.height * 0.2);
  await page.mouse.click(box.x + box.width * 0.6, box.y + box.height * 0.3);
  await expect(sky).toHaveAttribute("data-stars", "2");
  const music = page.getByRole("button", { name: "ঘুমপাড়ানি গান" });
  await music.click();
  await expect(page.getByRole("button", { name: "গান থামাই" })).toHaveAttribute("aria-pressed", "true");
});

test("the birthday card takes the name and blows out the candles", async ({ page }) => {
  await mockShop(page);
  await page.goto("/play/birthday-card/");
  await page.getByLabel("বাবুর নাম").fill("আয়ান");
  await expect(page.locator("[data-card-name]")).toHaveText("আয়ান");
  await page.getByRole("button", { name: "৫", exact: true }).click();
  await expect(page.locator(".candle-flame")).toHaveCount(5);
  // The cake itself: the flickering flames never hold still for a click.
  await page.locator("[data-cake]").click({ position: { x: 8, y: 8 } });
  await expect(page.locator("[data-candles]")).toHaveAttribute("data-candles", "out");
  const download = page.waitForEvent("download");
  await page.getByRole("button", { name: "card রাখি" }).click();
  expect((await download).suggestedFilename()).toBe("jonmodin-card.png");
});

test("letters show their word and picture", async ({ page }) => {
  await mockShop(page);
  await page.goto("/play/letters/");
  await page.getByRole("button", { name: "ক", exact: true }).click();
  await expect(page.locator("[data-letter-card]")).toContainText("কলা");
});

test("gift finder ends on a filtered category", async ({ page }) => {
  await mockShop(page);
  await page.goto("/gift-finder/");
  await page.getByRole("button", { name: "১-৩ বছর" }).click();
  await page.getByRole("button", { name: "খেলনা" }).click();
  await page.getByRole("link", { name: "৫০০ টাকার মধ্যে" }).click();
  await expect(page).toHaveURL(/\/category\/toys\/?\?age=1-3-years&max_price=500/);
});

test("scratch card stays hidden without the plugin and reveals a code with it", async ({ page }) => {
  await mockShop(page);
  await page.goto("/play/");
  await expect(page.getByRole("link", { name: /ছবি রং করি/ })).toBeVisible();
  await expect(page.getByRole("heading", { name: "গেদুর উপহার কার্ড" })).toHaveCount(0);

  await page.route("**/wp/gedushop/v1/reward/status", (route) => route.fulfill({ json: { enabled: true } }));
  await page.route("**/wp/gedushop/v1/reward/claim", (route) => route.fulfill({ json: { code: "GEDU-TEST12" } }));
  await page.reload();
  await page.getByRole("button", { name: "কার্ড নিন" }).click();
  await page.getByRole("button", { name: "ঘষতে না চাইলে এখানে চাপুন" }).click();
  await expect(page.locator("[data-reward-code]")).toHaveText("GEDU-TEST12");
});

test("category and shop pages list products", async ({ page }) => {
  await mockShop(page);
  await page.goto("/category/toys/");
  await expect(page.locator("h1")).toBeVisible();
  await expect(page.locator('a[href^="/product/"]').first()).toBeVisible();
  await page.goto("/shop/");
  await expect(page.locator('a[href^="/product/"]').first()).toBeAttached();
});

test("Bangla is the default and the switch opens the English URL, which stays English", async ({ page }) => {
  await mockShop(page);
  await page.goto("/faq/");
  await expect(page.locator("html")).toHaveAttribute("lang", "bn");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("কিছু জানার আছে? উত্তর এখানে।");

  await page.getByRole("link", { name: "View in English" }).click();
  await expect(page).toHaveURL(/\/en\/faq\/$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Questions? We have answers.");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");

  await page.reload();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Questions? We have answers.");
});

test("a tapped letter fetches its recorded clip", async ({ page }) => {
  await mockShop(page);
  const clips: string[] = [];
  page.on("response", (r) => {
    if (r.url().includes("/audio/bn/")) clips.push(`${r.status()} ${r.url().split("/").pop()}`);
  });
  await page.goto("/play/letters/");
  await page.getByRole("button", { name: "ক", exact: true }).click();
  await expect.poll(() => clips.some((c) => /^20[06] letter-/.test(c))).toBe(true);
});

test("tapping Gedu speaks a line in the chosen language", async ({ page }) => {
  await mockShop(page);
  const clips: string[] = [];
  page.on("response", (r) => {
    if (r.url().includes("/audio/")) clips.push(`${r.status()} ${new URL(r.url()).pathname}`);
  });
  await page.goto("/");
  await page.locator("[data-baby]").click({ force: true });
  await expect.poll(() => clips.some((c) => /^20[06] \/audio\/bn\/gedu-0\.mp3/.test(c))).toBe(true);
});

for (const [path, button, clip] of [
  ["/play/abc/", "B", "/audio/en/abc-B.mp3"],
  ["/play/numbers/", "৩", "/audio/bn/num-3.mp3"],
] as const) {
  test(`${path} plays its clip`, async ({ page }) => {
    await mockShop(page);
    const clips: string[] = [];
    page.on("response", (r) => {
      if (r.url().includes("/audio/")) clips.push(`${r.status()} ${new URL(r.url()).pathname}`);
    });
    await page.goto(path);
    await page.getByRole("button", { name: button, exact: true }).click();
    await expect.poll(() => clips.some((c) => /^20[06]/.test(c) && c.endsWith(clip))).toBe(true);
  });
}

test("the sidebar and menu are in the HTML before any script runs", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 1280, height: 900 } });
  // Only this site's own HTML is under test: live product images made the page load wait on the network.
  await context.route((url) => url.hostname !== "127.0.0.1", (route) => route.abort());
  const page = await context.newPage();
  await page.goto("/");
  await expect(page.locator("aside a").first()).toBeVisible();
  expect(await page.locator("aside a[href^='/category/']").count()).toBeGreaterThan(0);
  // A loading.tsx would hide every page's content behind a script: no skeleton may ship in the HTML.
  for (const path of ["/", "/faq/", "/category/toys/", "/checkout/"]) {
    await page.goto(path);
    await expect(page.locator("h1")).toBeVisible();
    await expect(page.locator("main > [hidden], div[hidden][id^='S:']")).toHaveCount(0);
  }
  await context.close();
});

test("buttons on a product card leave the page in place", async ({ page }) => {
  await mockShop(page);
  await useEnglish(page);
  await page.goto("/shop/");
  const skeleton = page.locator("main .animate-pulse");
  const card = page.locator("article.product-card").first();
  // The grid can be replaced as it hydrates, and hover retries where a plain scroll would fail.
  await card.hover();
  await card.getByRole("button", { name: "Add to wishlist" }).click();
  await card.getByRole("button", { name: /^Quick view:/ }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect(skeleton).toHaveCount(0);
  await expect(page.locator("article.product-card").first()).toBeAttached();
  expect(new URL(page.url()).pathname).toBe("/en/shop/");
});

test("the 404 page's language switch leads to a real page", async ({ page }) => {
  await mockShop(page);
  await page.goto("/404.html");
  const link = page.getByRole("link", { name: "View in English" });
  await expect(link).toHaveAttribute("href", /^\/en\/?(404\/?)?$/);
  await link.click();
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
});

test("a phone's category shelf follows the page language",async ({ page, isMobile }) => {
  test.skip(!isMobile, "the shelf is for phones");
  await mockShop(page);
  await page.goto("/");
  await expect(page.locator("nav[aria-labelledby='shelf-label']")).not.toContainText(/[A-Za-z]/);
  await page.goto("/en/");
  await expect(page.locator("nav[aria-labelledby='shelf-label']")).toContainText(/[A-Za-z]/);
});

test("an offer waits for the cookie answer and the banner stays small", async ({ page, isMobile }) => {
  await mockShop(page);
  await page.route(/\/gedushop\/v1\/popups/, (route) =>
    route.fulfill({ json: [{ id: "t", title: "Offer ৳১০০", message: "m", routes: ["*"], delayMs: 0, frequency: "always" }] }),
  );
  await useEnglish(page);
  // The mock answers the cookie question for every other test.
  await page.addInitScript(() => {
    if (!sessionStorage.getItem("answered")) localStorage.removeItem("gedu_cookie_consent");
    sessionStorage.setItem("answered", "1");
  });
  await page.goto("/shop/");
  const reject = page.getByRole("button", { name: "Reject optional", exact: true });
  await expect(reject).toBeVisible();
  await page.waitForTimeout(800);
  await expect(page.getByRole("dialog")).toHaveCount(0);
  if (isMobile) {
    const banner = page.locator("div.fixed", { has: reject }).first();
    expect((await banner.boundingBox())!.height).toBeLessThan(220);
  }
  await reject.click();
  await expect(page.getByRole("dialog")).toContainText("Offer ৳100");
});

test("the docked cart appears only with something in it", async ({ page, isMobile }) => {
  test.skip(isMobile, "the dock is desktop only");
  await mockShop(page);
  await useEnglish(page);
  const dock = page.getByRole("button", { name: "Open cart" }).and(page.locator(".fixed"));
  await page.goto("/");
  await expect(page.getByRole("button", { name: "Add to cart", exact: true }).first()).toBeVisible();
  await expect(dock).toHaveCount(0);
  await addFirstProductFromHome(page);
  // Adding opens the drawer, which replaces the dock; a fresh load starts with it closed.
  await page.reload();
  await expect(dock).toBeVisible();
  await page.getByRole("button", { name: "Decrease quantity" }).first().click();
  await expect(dock).toHaveCount(0);
});

test("the tracking form keeps its labels", async ({ page }) => {
  await mockShop(page);
  await useEnglish(page);
  await page.goto("/track/");
  await page.getByLabel("Order number").fill("1923");
  await expect(page.getByLabel("Mobile number")).toBeVisible();
});

test("the success page without an order claims nothing and reports nothing", async ({ page }) => {
  await mockShop(page);
  await useEnglish(page);
  await page.goto("/checkout/success/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("No order to show here");
  await expect(page.getByRole("link", { name: "Track an order" })).toBeVisible();
  expect(await pixelEvents(page)).not.toContain("Purchase");
});

test("a tapped link shows the skeleton straight away", async ({ page, isMobile }) => {
  test.skip(isMobile, "the sidebar is desktop only");
  await mockShop(page);
  await page.route(/\.txt/, async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 1200));
    await route.continue();
  });
  await page.goto("/");
  await page.locator("aside a[href^='/category/']").first().click();
  await expect(page.locator("main .animate-pulse").first()).toBeVisible({ timeout: 500 });
});

test("a product's Bangla name shows on Bangla pages and its English name on /en", async ({ page }) => {
  await mockShop(page);
  const prices = { price: "50000", regular_price: "50000", sale_price: "50000", currency_code: "BDT", currency_minor_unit: 2, currency_symbol: "৳", currency_prefix: "৳", currency_suffix: "" };
  const product = {
    id: 999001,
    name: "English Test Name",
    slug: "english-test-name",
    type: "simple",
    prices,
    images: [],
    categories: [],
    is_in_stock: true,
    is_purchasable: true,
    average_rating: "0",
    review_count: 0,
    extensions: { gedushop_catalog: { name_bn: "বাংলা নাম পরীক্ষা" } },
  };
  await page.route("**/wp/wc/store/v1/products?*", (route) => route.fulfill({ json: [product], headers: { "x-wp-total": "1", "x-wp-totalpages": "1" } }));
  await page.goto("/shop/");
  await expect(page.getByText("বাংলা নাম পরীক্ষা").first()).toBeVisible({ timeout: 10_000 });
  await expect(page.getByText("English Test Name")).toHaveCount(0);
  await page.goto("/en/shop/");
  await expect(page.getByText("English Test Name").first()).toBeVisible({ timeout: 10_000 });
  await expect(page.getByText("বাংলা নাম পরীক্ষা")).toHaveCount(0);
});

test("English pages link within English and ship their own language in the HTML", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("/en/faq/");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.locator("h1")).toHaveText("Questions? We have answers.");
  await expect(page.locator("link[rel=canonical]")).toHaveAttribute("href", /\/en\/faq\/$/);
  await expect(page.locator("link[hreflang=bn]")).toHaveAttribute("href", /\/faq\/$/);
  expect(await page.locator("header a[href='/shop']").count()).toBe(0);
  await context.close();
});
