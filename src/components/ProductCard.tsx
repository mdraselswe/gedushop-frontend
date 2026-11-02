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
import { banglaName } from "@/lib/ages";
import { T } from "@/lib/i18n";

// WP's srcset only lists sizes with the original's shape, so a tall photo jumps straight
// from 225px to 600px. Its square thumbnail fits this square frame and is far smaller.
function cardSrcSet(image: StoreProduct["images"][number]) {
  const width = image.thumbnail?.match(/-(\d+)x\1\.\w+$/)?.[1];
  return width && image.srcset ? `${image.thumbnail} ${width}w, ${image.srcset}` : image.srcset;
}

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

  return (
    <article className={`card-glow group relative flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-soft transition-shadow duration-200 hover:shadow-lift ${priority ? "" : "card-offscreen"}`}>
      <Link href={`/product/${product.slug}`} className="flex flex-1 flex-col">
        <div className="relative aspect-square overflow-hidden bg-plum-50">
          {image ? (
            // Plain <img> + WP srcset: static export can't run the Next optimizer,
            // so this lets the browser fetch a sized WebP instead of the full image. 40vw is
            // under the true width on purpose: cheap phones take the 300px file, sharp
            // screens still take 600px.
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={image.thumbnail || image.src}
              srcSet={cardSrcSet(image)}
              sizes={image.srcset ? "(max-width: 768px) 40vw, (max-width: 1200px) 33vw, 20vw" : undefined}
              alt={image.alt || product.name}
              loading={priority ? "eager" : "lazy"}
              fetchPriority={priority ? "high" : "auto"}
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 ease-settle group-hover:scale-[1.04]"
            />
          ) : (
            <div className="flex h-full items-center justify-center">
              <ImageOff className="size-10 text-plum-300" strokeWidth={1.5} />
            </div>
          )}
          {showDiscount && (
            <span className="absolute left-2 top-2 rounded-md bg-coral-500 px-2 py-0.5 text-xs font-semibold text-white">
              -{discount}%
            </span>
          )}
          {soldOut && (
            <span className="absolute left-2 top-2 rounded-md bg-plum-800 px-2 py-0.5 text-xs font-semibold text-white">
              <T en="Sold out">স্টকে নেই</T>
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
          <h3 className="line-clamp-2 min-h-[2.75em] text-sm font-medium leading-snug text-plum-800">
            <T en={product.name}>{banglaName(product)}</T>
          </h3>
          {/* fixed-height rating slot so every card lines up whether rated or not */}
          <div className="mt-1.5 flex h-4 items-center gap-1">
            {product.review_count > 0 && (
              <>
                <Stars value={Number(product.average_rating) || 0} className="size-3" />
                <span className="text-xs font-bold text-plum-400">({product.review_count})</span>
              </>
            )}
            {swatches.length > 0 && (
              <span className="ml-auto flex items-center gap-1">
                {swatches.slice(0, 4).map((h, i) => (
                  <span key={i} className="size-3 rounded-full ring-1 ring-plum-200" style={{ backgroundColor: h }} />
                ))}
                {swatches.length > 4 && (
                  <span className="text-xs font-bold text-plum-400">+{swatches.length - 4}</span>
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
                <span className="text-xs font-bold">
                  <T en="Free delivery">ফ্রি ডেলিভারি</T>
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
          <span className="whitespace-nowrap font-heading text-base font-bold text-plum-800 tabular-nums sm:text-lg">
            {formatPrice(product.prices.price, product.prices)}
          </span>
          {product.on_sale && (
            <span className="whitespace-nowrap text-xs text-plum-400 line-through tabular-nums sm:text-xs">
              {formatPrice(product.prices.regular_price, product.prices)}
            </span>
          )}
        </div>
        {soldOut ? (
          <span className="shrink-0 rounded-full bg-plum-100 px-2.5 py-1.5 text-xs font-extrabold text-plum-600 sm:px-3.5 sm:py-2 sm:text-xs">
            <T en="Sold out">স্টকে নেই</T>
          </span>
        ) : needsOptions ? (
          <Link
            href={`/product/${product.slug}`}
            className="toy-press shrink-0 rounded-full bg-plum-600 px-2.5 py-1.5 text-xs font-bold text-white hover:bg-plum-500 sm:px-3.5 sm:py-2"
          >
            <T en="Options">অপশন দেখুন</T>
          </Link>
        ) : (
          <AddToCartButton productId={product.id} disabled={false} />
        )}
      </div>
    </article>
  );
});

export default ProductCard;
