"use client";

import Image from "next/image";
import Link from "@/components/Link";
import { useCart } from "@/context/CartContext";
import { banglaName } from "@/lib/ages";
import { decodeEntities } from "@/lib/decode";
import { formatPrice } from "@/lib/format";
import { cartItemsTotal } from "@/lib/cart-total";
import { MinusIcon, PlusIcon, TrashIcon } from "./Icons";
import CouponField from "./CouponField";
import GeduPicture from "./GeduPicture";
import FreeShippingBar from "./FreeShippingBar";
import CartSkeleton from "./CartSkeleton";
import { T, useT } from "@/lib/i18n";

/** Store API cart items carry the WP permalink; grab the last path segment as our route slug. */
function productSlug(permalink?: string): string | null {
  if (!permalink) return null;
  try {
    const parts = new URL(permalink).pathname.replace(/\/+$/, "").split("/");
    return parts[parts.length - 1] || null;
  } catch {
    return null;
  }
}

export default function CartView() {
  const t = useT();
  const { cart, loading, setQuantity, removeItem, pendingIds } = useCart();

  if (loading) return <CartSkeleton />;

  if (!cart || cart.items.length === 0) {
    return (
      <div className="mt-10 flex flex-col items-center gap-3 text-center">
        <GeduPicture mood="wave" className="size-28" />
        <p className="font-heading text-xl font-bold text-plum-800">{t("কার্ট এখনো খালি", "Your cart is empty")}</p>
        <p className="font-semibold text-plum-500">{t("পছন্দের কিছু কার্টে রাখুন", "Add something you like")}</p>
        <Link
          href="/"
          className="rounded-full bg-coral-500 px-6 py-2.5 text-sm font-bold text-white hover:bg-coral-600"
        >
          <T en="Start Shopping">কেনাকাটা শুরু করুন</T>
        </Link>
      </div>
    );
  }

  return (
    <div className="mt-4 space-y-3 pb-6">
      <FreeShippingBar totals={cart.totals} items={cart.items} />
      {cart.items.map((item) => {
        const busy = pendingIds.has(item.id);
        const slug = productSlug(item.permalink);
        return (
          <div key={item.key} className="fancy-surface flex items-center gap-3 rounded-2xl p-3 transition-[border-color,box-shadow] duration-200 ease-out hover:border-coral-100 hover:shadow-[var(--shadow-lift)]">
            <Link
              href={slug ? `/product/${slug}` : "#"}
              className="relative size-16 shrink-0 overflow-hidden rounded-xl bg-plum-50"
            >
              {item.images[0] && (
                <Image src={item.images[0].thumbnail || item.images[0].src} alt={decodeEntities(item.name)} fill sizes="64px" className="object-cover" />
              )}
            </Link>
            <div className="min-w-0 flex-1">
              <Link
                href={slug ? `/product/${slug}` : "#"}
                className="line-clamp-2 text-sm font-semibold text-plum-800 transition-colors hover:text-coral-500"
              >
                <T en={decodeEntities(item.name)}>{decodeEntities(banglaName(item))}</T>
              </Link>
              {item.variation && item.variation.length > 0 && (
                <p className="mt-0.5 text-xs font-semibold text-plum-400">
                  {item.variation.map((v) => `${v.attribute}: ${v.value}`).join(" · ")}
                </p>
              )}
              {item.extensions?.gedushop?.combo && (
                <p className="mt-0.5 text-xs font-semibold text-plum-400">
                  {item.extensions.gedushop.combo.includes.join(" · ")}
                </p>
              )}
              <div className="mt-1 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                <span className="text-sm font-extrabold text-plum-700 tabular-nums">
                  {formatPrice(item.totals.line_subtotal, item.totals)}
                </span>
                {Number(item.prices.regular_price) > Number(item.prices.price) && (
                  <span className="text-xs font-semibold text-plum-400 line-through tabular-nums">
                    {formatPrice(String(Number(item.prices.regular_price) * item.quantity), item.prices)}
                  </span>
                )}
                {item.quantity > 1 && (
                  <span className="inline-flex items-center rounded-full bg-coral-50 px-2 py-0.5 text-xs font-extrabold text-coral-600 ring-1 ring-coral-200/70 tabular-nums">
                    {formatPrice(item.prices.price, item.prices)} × {item.quantity}
                  </span>
                )}
              </div>
            </div>
            <div className="flex flex-col items-end gap-2">
              <button
                onClick={() => removeItem(item.key)}
                disabled={busy}
                aria-label={t("পণ্যটি সরান", "Remove item")}
                className="text-plum-400 transition-colors hover:text-coral-500 disabled:opacity-50"
              >
                <TrashIcon className="size-4" />
              </button>
              <div className="flex items-center gap-1 rounded-full border border-plum-200">
                <button
                  onClick={() => setQuantity(item.key, item.quantity - 1)}
                  disabled={busy}
                  aria-label={t("একটি কমান", "Decrease quantity")}
                  className="flex size-8 items-center justify-center text-plum-600 disabled:opacity-50"
                >
                  <MinusIcon className="size-3.5" />
                </button>
                <span className="min-w-5 text-center text-sm font-extrabold text-plum-700">
                  {busy ? "…" : item.quantity}
                </span>
                <button
                  onClick={() => setQuantity(item.key, item.quantity + 1)}
                  disabled={busy}
                  aria-label={t("একটি বাড়ান", "Increase quantity")}
                  className="flex size-8 items-center justify-center text-plum-600 disabled:opacity-50"
                >
                  <PlusIcon className="size-3.5" />
                </button>
              </div>
            </div>
          </div>
        );
      })}

      <div className="fancy-surface-strong rounded-3xl p-5">
        <div className="flex justify-between text-sm font-semibold text-plum-500">
          <span>{t("পণ্যের দাম", "Subtotal")}</span>
          <span className="tabular-nums">{formatPrice(cart.totals.total_items, cart.totals)}</span>
        </div>
        {Number(cart.totals.total_discount) > 0 && (
          <div className="mt-1 flex justify-between text-sm font-semibold text-emerald-700">
            <span>{t("ছাড়", "Discount")}</span>
            <span className="tabular-nums">−{formatPrice(cart.totals.total_discount, cart.totals)}</span>
          </div>
        )}
        <CouponField />
        <div className="mt-3 flex items-center justify-between border-t border-plum-100 pt-3 text-lg font-extrabold text-plum-800">
          <span>{t("মোট", "Total")}</span>
          <span className="tabular-nums">
            {formatPrice(cartItemsTotal(cart.totals), cart.totals)}
          </span>
        </div>
        <p className="mt-1 text-right text-xs font-semibold text-plum-400">{t("ডেলিভারি চার্জ পরের ধাপে যোগ হবে", "+ delivery calculated at checkout")}</p>
        <Link
          href="/checkout"
          className="mt-4 block rounded-full bg-coral-500 py-3.5 text-center text-sm font-extrabold text-white shadow-[var(--shadow-coral)] transition-all hover:bg-coral-600 active:scale-[0.98]"
        >
          <T en="Checkout — Cash on Delivery">অর্ডার করুন, হাতে পেয়ে দাম দিন</T>
        </Link>
      </div>
    </div>
  );
}
