"use client";

import type { StoreProduct } from "@/lib/types";
import { useCart } from "@/context/CartContext";
import { useInStock } from "@/context/InStockContext";
import GeduPicture from "./GeduPicture";
import ProductCard from "./ProductCard";
import Reveal from "./Reveal";
import { useT } from "@/lib/i18n";

export default function ProductGrid({
  products,
  reveal = false,
  respectStockFilter = true,
  priorityCount = 0,
}: {
  products: StoreProduct[];
  reveal?: boolean;
  respectStockFilter?: boolean;
  /** How many leading cards are above the fold; set when the grid leads its page. */
  priorityCount?: number;
}) {
  const t = useT();
  const { inStockOnly } = useInStock();
  const { drawerOpen } = useCart();
  const shown =
    respectStockFilter && inStockOnly
      ? products.filter((p) => p.is_in_stock && p.is_purchasable)
      : products;

  if (shown.length === 0) {
    return (
      <div className="flex flex-col items-center gap-2 rounded-3xl border-2 border-plum-100 bg-white p-10 text-center text-sm font-semibold text-plum-500">
        <GeduPicture mood="wow" className="size-24" />
        {inStockOnly ? t("এখানে স্টকে থাকা কোনো পণ্য নেই", "No in-stock products here") : t("কোনো পণ্য পাওয়া যায়নি", "No products found")}
      </div>
    );
  }
  return (
    // One column fewer while the cart drawer is open: PageShell has already
    // taken 21rem off the page, and keeping the full count there would squeeze
    // the cards past reading size rather than reflowing them.
    <div
      className={`grid grid-cols-2 gap-2.5 sm:gap-4 sm:grid-cols-3 md:gap-4 ${
        drawerOpen
          ? "lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4"
          : "lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5"
      }`}
    >
      {shown.map((p, i) =>
        reveal ? (
          <Reveal key={p.id} index={i}>
            <ProductCard product={p} priority={i < priorityCount} />
          </Reveal>
        ) : (
          <ProductCard key={p.id} product={p} priority={i < priorityCount} />
        ),
      )}
    </div>
  );
}
