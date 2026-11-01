import type { StoreProduct } from "@/lib/types";

// A card is never wider than this on a phone or laptop, and each listed size adds to the HTML.
const LARGEST_CARD_IMAGE = 768;
const cardSrcset = (srcset?: string) =>
  srcset
    ?.split(/,\s+/)
    .filter((entry) => parseInt(entry.split(" ")[1]) <= LARGEST_CARD_IMAGE)
    .join(", ");

/**
 * Collection pages hand their data to a Client Component, so every field here
 * is written into the HTML once per card. This is an allowlist of what a card
 * draws. QuickView fetches the full product when it opens.
 */
export function productCardPayload(product: StoreProduct): StoreProduct {
  const image = product.images[0];
  const gedushop = product.extensions?.gedushop;
  return {
    id: product.id,
    name: product.name,
    slug: product.slug,
    type: product.type,
    short_description: "",
    description: "",
    on_sale: product.on_sale,
    prices: product.prices,
    images: image
      ? [{ id: image.id, src: image.src, thumbnail: image.thumbnail, srcset: cardSrcset(image.srcset), alt: image.alt }]
      : [],
    categories: [],
    is_in_stock: product.is_in_stock,
    is_purchasable: product.is_purchasable,
    average_rating: product.average_rating,
    review_count: product.review_count,
    // Only swatch colors read these, and only variation attributes get swatches.
    attributes: product.attributes?.filter((a) => a.has_variations),
    extensions: {
      gedushop_catalog: { name_bn: product.extensions?.gedushop_catalog?.name_bn },
      ...(gedushop
        ? {
            gedushop: {
              free_shipping: gedushop.free_shipping,
              attribute_colors: gedushop.attribute_colors,
            },
          }
        : {}),
    },
  };
}

export function productCardPayloads(products: StoreProduct[]): StoreProduct[] {
  return products.map(productCardPayload);
}
