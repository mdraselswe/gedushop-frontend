"use client";

import Link from "@/components/Link";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/format";
import { cartItemsTotal } from "@/lib/cart-total";
import { CartIcon } from "./Icons";
import { useT } from "@/lib/i18n";

export default function HeaderCartButton() {
  const t = useT();
  const { cart, drawerOpen, setDrawerOpen } = useCart();
  const count = cart?.items_count ?? 0;

  return (
    <Link
      href="/cart"
      aria-label={count > 0 ? t(`কার্ট, ${count}টি পণ্য`, `Cart, ${count} ${count === 1 ? "item" : "items"}`) : t("কার্ট", "Cart")}
      onClick={(e) => {
        // Desktop: toggle the side drawer instead of leaving the page.
        if (window.innerWidth >= 1024) {
          e.preventDefault();
          setDrawerOpen(!drawerOpen);
        }
      }}
      className="toy-press relative flex items-center gap-2 rounded-full bg-coral-500 px-3 py-2 text-sm font-semibold text-white hover:bg-coral-600"
    >
      <CartIcon className="size-5" />
      <span className="hidden sm:inline">
        {cart && count > 0 ? formatPrice(cartItemsTotal(cart.totals), cart.totals) : t("কার্ট", "Cart")}
</span>
      {count > 0 && (
        <span className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-plum-600 text-xs font-extrabold text-white">
          {count}
        </span>
      )}
    </Link>
  );
}
