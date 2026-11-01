"use client";

import { useCart } from "@/context/CartContext";
import { MinusIcon, PlusIcon } from "./Icons";
import { useT } from "@/lib/i18n";

/**
 * Chaldal-style quick add: coral + button; once in cart it becomes a
 * quantity stepper. Works directly from product cards — no page visit needed.
 */
export default function AddToCartButton({ productId, disabled }: { productId: number; disabled?: boolean }) {
  const t = useT();
  const { cart, addItem, setQuantity, pendingIds, qtyOf } = useCart();
  const qty = qtyOf(productId);
  const busy = pendingIds.has(productId);
  const itemKey = cart?.items.find((i) => i.id === productId)?.key;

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
    <div className="pop-in flex shrink-0 items-center rounded-full bg-plum-600 p-0.5 text-white">
      <button
        onClick={(e) => {
          e.preventDefault();
          if (itemKey) setQuantity(itemKey, qty - 1);
        }}
        disabled={busy}
        aria-label={t("একটি কমান", "Decrease quantity")}
        className="flex size-7 sm:size-8 items-center justify-center rounded-full transition-colors duration-200 hover:bg-plum-700 disabled:opacity-50"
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
        className="flex size-7 sm:size-8 items-center justify-center rounded-full transition-colors duration-200 hover:bg-plum-700 disabled:opacity-50"
      >
        <PlusIcon className="size-3.5 sm:size-4" />
      </button>
    </div>
  );
}
