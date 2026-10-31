import { memo } from "react";
import Link from "@/components/Link";
import { ImageOff, Truck } from "lucide-react";
import type { StoreProduct } from "@/lib/types";
import { discountPercent, formatPrice } from "@/lib/format";
import AddToCartButton from "./AddToCartButton";
import QuickView from "./QuickView";
import Stars from "./Stars";
import WishlistButton from "./WishlistButton";
import { productCardPayload } from "@/lib/productCardPayload";

// Whole class names so Tailwind can see them. Chosen by id so a card keeps its
// color wherever it appears.
const CARD_TINTS = [
  { panel: "bg-sky-100", hover: "hover:border-sky-300 hover:shadow-[0_6px_0_var(--color-sky-300)]" },
  { panel: "bg-mint-100", hover: "hover:border-mint-300 hover:shadow-[0_6px_0_var(--color-mint-300)]" },
  { panel: "bg-sun-100", hover: "hover:border-sun-300 hover:shadow-[0_6px_0_var(--color-sun-300)]" },
  { panel: "bg-bubble-100", hover: "hover:border-bubble-300 hover:shadow-[0_6px_0_var(--color-bubble-300)]" },
];

// Memo: the grid re-renders on every cart and filter change, and the props rarely differ.
const ProductCard = memo(function ProductCard({ product, priority = false }: { product: StoreProduct; priority?: boolean }) {
  const image = product.images[0];
  const discount = discountPercent(product.prices);
  const soldOut = !product.is_in_stock || !product.is_purchasable;
  const needsOptions = product.type === "variable"; // pick a variation on the product page

  // Mini color swatches for variable products (from WP's swatch plugin hexes).
  const swatches = (() => {
    const maps = product.extensions?.gedushop?.attribute_colors;
    if (!maps) return [];
    const attr = (product.attributes ?? []).find((a) => a.has_variations && a.taxonomy && maps[a.taxonomy]);
    if (!attr) return [];
    const m = maps[attr.taxonomy!];
    return attr.terms.map((t) => m[t.slug]).filter(Boolean);
  })();
  // Sold-out badge takes the top-left slot; discount is moot when unavailable.
  const showDiscount = discount && !soldOut;
  // A product — combo or plain — can carry its own free delivery, regardless
  // of basket total. Worth saying on the card: it is part of what the item is
  // worth, and a shopper comparing two cards cannot see it anywhere else
  // until the cart.
  const freeDelivery = product.extensions?.gedushop?.free_shipping === true;
  // QuickView is a Client Component, so its prop is serialized into the page.
  // Full descriptions, category objects, combo recipes and variation lists are
  // not used in that modal and made collection HTML/RSC payloads needlessly huge.
  const quickProduct = productCardPayload(product);

  const tint = CARD_TINTS[product.id % CARD_TINTS.length];

  return (
    <article className={`group relative flex h-full flex-col overflow-hidden rounded-[1.25rem] border-2 border-plum-100 bg-white transition-[transform,border-color,box-shadow] duration-200 ease-settle hover:-translate-y-1 ${tint.hover} ${priority ? "" : "card-offscreen"}`}>
      <Link href={`/product/${product.slug}`} className="flex flex-1 flex-col">
        <div className={`relative mx-1.5 mt-1.5 aspect-square overflow-hidden rounded-2xl sm:mx-2 sm:mt-2 ${tint.panel}`}>
          {image ? (
            // Plain <img> + WP srcset: static export can't run the Next optimizer,
            // so this lets the browser fetch a sized WebP instead of the full image.
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={image.thumbnail || image.src}
              srcSet={image.srcset}
              sizes={image.srcset ? "(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 20vw" : undefined}
              alt={image.alt || product.name}
              loading={priority ? "eager" : "lazy"}
              fetchPriority={priority ? "high" : "auto"}
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full items-center justify-center">
              <ImageOff className="size-10 text-plum-300" strokeWidth={1.5} />
            </div>
          )}
          {showDiscount && (
            <span className="absolute left-2 top-2 -rotate-6 rounded-lg bg-sun-300 px-2 py-0.5 font-heading text-sm font-bold text-plum-900 shadow-[0_2px_0_var(--color-sun-500)]">
              -{discount}%
            </span>
          )}
          {soldOut && (
            <span className="absolute left-2 top-2 -rotate-6 rounded-lg bg-plum-800 px-2 py-0.5 font-heading text-sm font-semibold text-white">
              Sold out
            </span>
          )}
          <span className="absolute right-2.5 top-2.5">
            <QuickView product={quickProduct} />
          </span>
          <span className="absolute left-2.5" style={{ top: showDiscount || soldOut ? "2.9rem" : "0.625rem" }}>
            <WishlistButton productId={product.id} />
          </span>
        </div>

        <div className="flex flex-1 flex-col px-3 pt-2.5 sm:px-4 sm:pt-3.5">
          <h3 className="line-clamp-2 min-h-[2.75em] text-sm font-semibold leading-snug text-plum-800 transition-colors duration-200 group-hover:text-coral-600">
            {product.name}
          </h3>
          {/* fixed-height rating slot so every card lines up whether rated or not */}
          <div className="mt-1.5 flex h-4 items-center gap-1">
            {product.review_count > 0 && (
              <>
                <Stars value={Number(product.average_rating) || 0} className="size-3" />
                <span className="text-[11px] font-bold text-plum-400">({product.review_count})</span>
              </>
            )}
            {swatches.length > 0 && (
              <span className="ml-auto flex items-center gap-1">
                {swatches.slice(0, 4).map((h, i) => (
                  <span key={i} className="size-3 rounded-full ring-1 ring-plum-200" style={{ backgroundColor: h }} />
                ))}
                {swatches.length > 4 && (
                  <span className="text-[10px] font-bold text-plum-400">+{swatches.length - 4}</span>
                )}
              </span>
            )}
            {/* Shares the row's right-hand slot with the swatches, which cannot
                both appear: swatches need a variable product, free delivery
                comes from a combo, and a combo is a simple one. Sitting in this
                already fixed-height row is deliberate — a badge of its own
                would make free-delivery cards taller than the rest and break
                the grid's alignment for the sake of one line. */}
            {freeDelivery && (
              <span className="ml-auto flex shrink-0 items-center gap-0.5 text-emerald-700">
                <Truck className="size-3" strokeWidth={2.25} />
                <span className="text-[11px] font-bold">
                  Free delivery
                </span>
              </span>
            )}
          </div>
        </div>
      </Link>

      {/* price + control share one row with guaranteed no-wrap price so they never overlap on narrow cards */}
      <div className="flex items-center justify-between gap-1.5 px-3 pb-3 pt-1.5 sm:gap-2 sm:px-4 sm:pb-4 sm:pt-2">
        {/* mobile stacks to save width; sm+ shows both prices on one line */}
        <div className="flex shrink-0 flex-col leading-none sm:flex-row sm:items-baseline sm:gap-1.5">
          <span className="whitespace-nowrap font-heading text-base font-bold text-plum-800 tabular-nums sm:text-xl">
            {formatPrice(product.prices.price, product.prices)}
          </span>
          {product.on_sale && (
            <span className="whitespace-nowrap text-[10px] text-plum-400 line-through tabular-nums sm:text-xs">
              {formatPrice(product.prices.regular_price, product.prices)}
            </span>
          )}
        </div>
        {soldOut ? (
          <span className="shrink-0 rounded-full bg-plum-100 px-2.5 py-1.5 text-[11px] font-extrabold text-plum-600 sm:px-3.5 sm:py-2 sm:text-xs">
            Sold out
          </span>
        ) : needsOptions ? (
          <Link
            href={`/product/${product.slug}`}
            className="toy-press shrink-0 rounded-full bg-plum-600 px-2.5 py-1.5 text-xs font-bold text-white [--lip:var(--color-plum-800)] hover:bg-plum-500 sm:px-3.5 sm:py-2"
          >
            Options
          </Link>
        ) : (
          <AddToCartButton productId={product.id} disabled={false} />
        )}
      </div>
    </article>
  );
});

export default ProductCard;
