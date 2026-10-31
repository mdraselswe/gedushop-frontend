/* eslint-disable @typescript-eslint/no-explicit-any -- loose JSON and test-only window globals */
import type { Page, Request } from "@playwright/test";

const MINOR = 2;
const UNIT_PRICE = 50000; // ৳500.00
const SHIPPING_DEFAULT = 12000;
const SHIPPING_INSIDE_DHAKA = 6000;
export const COUPON = "GEDU50";
const COUPON_DISCOUNT = 5000;

interface Line {
  key: string;
  id: number;
  quantity: number;
}

export interface ShopMock {
  /** Bodies and headers of every POST to /checkout, in order. */
  checkouts: { body: Record<string, any>; idempotencyKey?: string }[];
  beacons: Record<string, any>[];
  /** Make the next N checkout attempts answer with a server error. */
  failNextCheckouts: (count: number) => void;
}

/**
 * A stateful stand-in for WooCommerce.
 *
 * The default route refuses everything off-origin, so a selector mistake or a
 * new endpoint cannot reach the live shop: it fails instead of placing an order.
 */
export async function mockShop(page: Page): Promise<ShopMock> {
  let lines: Line[] = [];
  let coupons: string[] = [];
  let shipping = SHIPPING_DEFAULT;
  let failures = 0;
  const checkouts: ShopMock["checkouts"] = [];
  const beacons: ShopMock["beacons"] = [];

  const cart = () => {
    const items = lines.reduce((sum, l) => sum + l.quantity * UNIT_PRICE, 0);
    const discount = coupons.length ? COUPON_DISCOUNT : 0;
    const prices = {
      price: String(UNIT_PRICE),
      regular_price: String(UNIT_PRICE),
      sale_price: String(UNIT_PRICE),
      currency_code: "BDT",
      currency_minor_unit: MINOR,
      currency_symbol: "৳",
      currency_prefix: "৳",
      currency_suffix: "",
    };
    return {
      items: lines.map((l) => ({
        key: l.key,
        id: l.id,
        name: `Test product ${l.id}`,
        quantity: l.quantity,
        images: [],
        prices,
        totals: {
          ...prices,
          line_subtotal: String(l.quantity * UNIT_PRICE),
          line_total: String(l.quantity * UNIT_PRICE),
        },
      })),
      items_count: lines.reduce((sum, l) => sum + l.quantity, 0),
      coupons: coupons.map((code) => ({
        code,
        totals: { total_discount: String(COUPON_DISCOUNT), currency_minor_unit: MINOR },
      })),
      needs_shipping: true,
      shipping_rates: [],
      totals: {
        ...prices,
        total_items: String(items),
        total_price: String(items - discount + (lines.length ? shipping : 0)),
        total_shipping: String(shipping),
        total_discount: String(discount),
      },
    };
  };

  const handleStore = (path: string, request: Request) => {
    const body = request.method() === "POST" ? (request.postDataJSON() ?? {}) : {};
    switch (path) {
      case "cart":
        return { json: cart() };
      case "cart/add-item": {
        const line = lines.find((l) => l.id === body.id);
        if (line) line.quantity += body.quantity ?? 1;
        else lines.push({ key: `key-${body.id}`, id: body.id, quantity: body.quantity ?? 1 });
        return { json: cart() };
      }
      case "cart/update-item":
        lines = lines.map((l) => (l.key === body.key ? { ...l, quantity: body.quantity } : l));
        return { json: cart() };
      case "cart/remove-item":
        lines = lines.filter((l) => l.key !== body.key);
        return { json: cart() };
      case "cart/update-customer":
        shipping = body.shipping_address?.city === "Dhaka Sadar" ? SHIPPING_INSIDE_DHAKA : SHIPPING_DEFAULT;
        return { json: cart() };
      case "cart/apply-coupon":
        if (String(body.code).toUpperCase() !== COUPON) {
          return { status: 400, json: { message: "Coupon does not exist!" } };
        }
        coupons = [body.code];
        return { json: cart() };
      case "cart/remove-coupon":
        coupons = [];
        return { json: cart() };
      case "checkout":
        checkouts.push({ body, idempotencyKey: request.headers()["x-gedu-idempotency-key"] });
        if (failures > 0) {
          failures -= 1;
          return { status: 500, json: { message: "Temporary shop error" } };
        }
        lines = [];
        return { json: { order_id: 9001, gedushop_access_token: "test-token" } };
      default:
        // Live product refetches: "no answer" keeps the build's copy on screen.
        return { status: 404, json: {} };
    }
  };

  await page.addInitScript(() => {
    localStorage.setItem(
      "gedu_cookie_consent",
      JSON.stringify({ necessary: true, analytics: true, marketing: true, savedAt: new Date().toISOString() }),
    );
    const calls: unknown[][] = JSON.parse(sessionStorage.getItem("__fbqCalls") ?? "[]");
    const fbq = (...args: unknown[]) => {
      calls.push(args);
      sessionStorage.setItem("__fbqCalls", JSON.stringify(calls));
    };
    (window as any).__fbqCalls = calls;
    (window as any).fbq = fbq;
  });

  await page.route("**/*", async (route) => {
    const request = route.request();
    const url = new URL(request.url());
    if (url.hostname !== "127.0.0.1") return route.abort();

    if (url.pathname === "/abandoned") {
      beacons.push(request.postDataJSON());
      return route.fulfill({ status: 202, json: {} });
    }
    if (url.pathname.startsWith("/wp/wc/store/v1/")) {
      return route.fulfill(handleStore(url.pathname.replace("/wp/wc/store/v1/", "").replace(/\/$/, ""), request));
    }
    if (url.pathname === "/wp/gedushop/v1/payment") {
      return route.fulfill({ json: { bkash: { enabled: true, number: "01700000000", fee: 1.85 } } });
    }
    if (url.pathname.startsWith("/wp/")) return route.fulfill({ status: 404, json: {} });
    return route.continue();
  });

  return {
    checkouts,
    beacons,
    failNextCheckouts: (count) => {
      failures = count;
    },
  };
}

/** GA4 events queued on the current page. */
export function gaEvents(page: Page): Promise<string[]> {
  return page.evaluate(() =>
    (((window as any).dataLayer ?? []) as ArrayLike<unknown>[]).filter((c) => c[0] === "event").map((c) => String(c[1])),
  );
}

/** Names of the pixel events sent so far on this tab, including `track` only. */
export function pixelEvents(page: Page): Promise<string[]> {
  return page.evaluate(() =>
    ((window as any).__fbqCalls as unknown[][]).filter((c) => c[0] === "track").map((c) => String(c[1])),
  );
}
