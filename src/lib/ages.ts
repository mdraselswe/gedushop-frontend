import type { StoreProduct } from "./types";

// Child-age slugs match gedu_catalog_age_groups() in the gedushop-catalog
// plugin. That plugin also has "parent-use" and "all-ages" values for
// products with no child age; they are deliberately absent here so those
// products get no /age/ hub and no shop age-filter entry.
export const AGE_GROUPS = [
  { slug: "0-6-months", label: "০-৬ মাস", en: "0-6 months", title: "০-৬ মাসের বাবুর জিনিস", enTitle: "Products for Babies 0-6 Months" },
  { slug: "6-12-months", label: "৬-১২ মাস", en: "6-12 months", title: "৬-১২ মাসের বাবুর জিনিস", enTitle: "Products for Babies 6-12 Months" },
  { slug: "1-3-years", label: "১-৩ বছর", en: "1-3 years", title: "১-৩ বছরের বাচ্চার খেলনা ও জিনিস", enTitle: "Toys and Products for 1-3 Year Olds" },
  { slug: "3-6-years", label: "৩-৬ বছর", en: "3-6 years", title: "৩-৬ বছরের বাচ্চার খেলনা ও জিনিস", enTitle: "Toys and Products for 3-6 Year Olds" },
  { slug: "6-plus", label: "৬+ বছর", en: "6+ years", title: "৬ বছরের বেশি বয়সের বাচ্চার খেলনা ও জিনিস", enTitle: "Toys and Products for Kids 6 and Up" },
];

export const AGE_PER_PAGE = 24;

export const agePageCount = (count: number) => Math.max(1, Math.ceil(count / AGE_PER_PAGE));

export const ageGroup = (slug: string) => AGE_GROUPS.find((group) => group.slug === slug);

export const productsForAge = (products: StoreProduct[], slug: string) =>
  products.filter((product) => product.extensions?.gedushop_catalog?.ages?.includes(slug));

/** The WooCommerce name is English; a Bangla page shows the Bangla one when it has been written. */
export const banglaName = (product: { name: string; extensions?: { gedushop_catalog?: { name_bn?: string } } }) =>
  product.extensions?.gedushop_catalog?.name_bn?.trim() || product.name;

// Search results cut a title off near here. The layout adds " | GeduShop" after it.
const TITLE_ROOM = 59;

/** The Bangla name always fits; as much of the English name follows as there is room for. */
export function productTitle(product: { name: string; extensions?: { gedushop_catalog?: { name_bn?: string } } }) {
  const bangla = banglaName(product);
  if (bangla === product.name) return `${product.name} — দাম ও Price in Bangladesh`;
  const start = `${bangla} — দাম`;
  const room = TITLE_ROOM - start.length - 3;
  if (room < 12) return start;
  if (product.name.length <= room) return `${start} | ${product.name}`;
  const cut = product.name.slice(0, room + 1);
  const english = cut.slice(0, cut.lastIndexOf(" ")).trim();
  return english.length >= 12 ? `${start} | ${english}` : start;
}
