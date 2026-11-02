"use client";

import { useCart } from "@/context/CartContext";
import { MinusIcon, PlusIcon } from "./Icons";
import { T, useT } from "@/lib/i18n";

/**
 * Chaldal-style quick add: coral + button; once in cart it becomes a
 * quantity stepper. Works directly from product cards — no page visit needed.
 */
export default function AddToCartButton({ productId, disabled, wide = false }: { productId: number; disabled?: boolean; /** Fills its row and spells out the action. */ wide?: boolean }) {
  const t = useT();
  const { cart, addItem, setQuantity, pendingIds, qtyOf } = useCart();
  const qty = qtyOf(productId);
  const busy = pendingIds.has(productId);
  const itemKey = cart?.items.find((i) => i.id === productId)?.key;

  if (qty === 0 && wide) {
    return (
      <button
        onClick={(e) => {
          e.preventDefault();
          addItem(productId);
        }}
        disabled={disabled || busy}
        aria-label={t("কার্টে রাখুন", "Add to cart")}
        className="toy-press flex h-10 w-full items-center justify-center gap-1.5 rounded-xl bg-coral-500 text-sm font-bold text-white hover:bg-coral-600 disabled:opacity-50"
      >
        <PlusIcon className="size-4" />
        <T en="Add to cart">কার্টে রাখুন</T>
      </button>
    );
  }

  if (qty === 0) {
    return (
      <button
        onClick={(e) => {
          e.preventDefault();
          addItem(productId);
        }}
        disabled={disabled || busy}
        aria-label={t("কার্টে রাখুন", "Add to cart")}
        className="toy-press flex size-9 sm:size-10 items-center justify-center rounded-full bg-coral-500 text-white hover:bg-coral-600 disabled:opacity-50"
      >
        <PlusIcon className="size-4.5 sm:size-5" />
      </button>
    );
  }

  return (
    <div className={`pop-in flex shrink-0 items-center bg-plum-600 p-0.5 text-white ${wide ? "h-10 justify-between rounded-xl" : "rounded-full"}`}>
      <button
        onClick={(e) => {
          e.preventDefault();
          if (itemKey) setQuantity(itemKey, qty - 1);
        }}
        disabled={busy}
        aria-label={t("একটি কমান", "Decrease quantity")}
        className={`flex items-center justify-center transition-colors duration-200 hover:bg-plum-700 disabled:opacity-50 ${wide ? "size-9 rounded-lg" : "size-7 rounded-full sm:size-8"}`}
      >
        <MinusIcon className="size-3.5 sm:size-4" />
      </button>
      <span className="min-w-3.5 px-0.5 text-center text-xs font-black tabular-nums sm:min-w-4 sm:text-sm">{busy ? "…" : qty}</span>
      <button
        onClick={(e) => {
          e.preventDefault();
          addItem(productId);
        }}
        disabled={busy}
        aria-label={t("একটি বাড়ান", "Increase quantity")}
        className={`flex items-center justify-center transition-colors duration-200 hover:bg-plum-700 disabled:opacity-50 ${wide ? "size-9 rounded-lg" : "size-7 rounded-full sm:size-8"}`}
      >
        <PlusIcon className="size-3.5 sm:size-4" />
      </button>
    </div>
  );
}
