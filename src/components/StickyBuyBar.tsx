"use client";

import { useEffect, useState } from "react";
import { ShoppingCart } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/format";
import type { StoreProduct } from "@/lib/types";
import { banglaName } from "@/lib/ages";
import { T } from "@/lib/i18n";

/**
 * Mobile-only sticky add-to-cart bar. Slides up once the main buy box scrolls
 * out of view so the CTA is always reachable on long product pages. Sits above
 * the bottom nav (bottom-16).
 */
export default function StickyBuyBar({ product }: { product: StoreProduct }) {
  const [show, setShow] = useState(false);
  const { addItem, pendingIds } = useCart();
  const available = product.is_purchasable && product.is_in_stock;

  useEffect(() => {
    const onScroll = () => {
      const scrolled = window.scrollY || document.documentElement.scrollTop || 0;
      setShow(scrolled > 260);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Variable products need an option picked in the buy box — a blind quick-add
  // would be rejected by Woo, so skip the bar for them.
  if (!available || product.type === "variable") return null;

  return (
    <div
      className={`fixed inset-x-0 bottom-[calc(var(--bottom-nav-height,3.75rem)+env(safe-area-inset-bottom))] z-[39] bg-white py-2.5 pl-4 pr-20 shadow-[0_-8px_25px_rgba(0,0,0,0.07),0_-2px_6px_rgba(0,0,0,0.04)] transition-all duration-300 ease-in-out md:hidden ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-full opacity-0"
      }`}
    >
      <div className="flex items-center gap-3">
        <div className="min-w-0">
          <div className="truncate text-xs font-bold text-plum-500"><T en={product.name}>{banglaName(product)}</T></div>
          <div className="text-lg font-extrabold leading-tight text-plum-700 tabular-nums">
            {formatPrice(product.prices.price, product.prices)}
          </div>
        </div>
        <button
          onClick={() => addItem(product.id)}
          disabled={pendingIds.has(product.id)}
          className="ml-auto flex shrink-0 items-center gap-2 rounded-full bg-coral-500 px-6 py-2.5 text-sm font-extrabold text-white shadow-[var(--shadow-coral)] transition-transform active:scale-95 disabled:opacity-60"
        >
          <ShoppingCart className="size-4.5" strokeWidth={2.25} />
          <T en="Add to Cart">কার্টে রাখুন</T>
        </button>
      </div>
    </div>
  );
}
