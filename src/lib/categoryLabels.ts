import type { Lang } from "./i18n";

// Category names are English in WordPress, and URLs and SEO text rely on them.
// Menus show these Bangla names; a new category falls back to its WP name.
const BANGLA: Record<string, string> = {
  "accessories-jewelry": "এক্সেসরিজ ও গয়না",
  "baby-clothing": "বেবি পোশাক",
  clothings: "পোশাক",
  "combo-offers": "কম্বো অফার",
  education: "শিক্ষা",
  "feeding-nursing": "খাওয়ানো ও যত্ন",
  "gift-box": "গিফট বক্স",
  "health-safety": "স্বাস্থ্য ও সুরক্ষা",
  "nursery-bedding": "নার্সারি ও বিছানা",
  party: "পার্টি",
  "school-stationery-supplies": "স্কুল ও স্টেশনারি",
  "skincare-bath": "ত্বকের যত্ন ও গোসল",
  sports: "খেলাধুলা",
  "strollers-carriers": "স্ট্রলার ও ক্যারিয়ার",
  toys: "খেলনা",
};

// Page headings say what a parent would search for; menus keep the short names above.
const HEADINGS: Record<string, { bn: string; en: string }> = {
  "accessories-jewelry": { bn: "বাচ্চাদের এক্সেসরিজ ও গয়না", en: "Kids Accessories & Jewelry" },
  "baby-clothing": { bn: "বেবি ড্রেস ও বাচ্চাদের পোশাক", en: "Baby Dresses & Clothing" },
  clothings: { bn: "বাচ্চাদের জামাকাপড়", en: "Kids Clothing" },
  "combo-offers": { bn: "বাচ্চাদের কম্বো অফার", en: "Kids Combo Offers" },
  education: { bn: "বাচ্চাদের শিক্ষামূলক খেলনা", en: "Educational Toys for Kids" },
  "feeding-nursing": { bn: "বাবুর ফিডিং ও নার্সিং সামগ্রী", en: "Baby Feeding & Nursing" },
  "gift-box": { bn: "বাচ্চাদের গিফট বক্স", en: "Gift Boxes for Kids" },
  "health-safety": { bn: "বাবুর স্বাস্থ্য ও সুরক্ষা সামগ্রী", en: "Baby Health & Safety" },
  "nursery-bedding": { bn: "বাবুর বিছানা ও নার্সারি সামগ্রী", en: "Baby Bedding & Nursery" },
  party: { bn: "বাচ্চাদের জন্মদিন ও পার্টির জিনিস", en: "Kids Birthday & Party Supplies" },
  "school-stationery-supplies": { bn: "বাচ্চাদের স্কুল ও স্টেশনারি সামগ্রী", en: "Kids School & Stationery" },
  "skincare-bath": { bn: "বাবুর ত্বকের যত্ন ও গোসলের জিনিস", en: "Baby Skincare & Bath" },
  sports: { bn: "বাচ্চাদের খেলাধুলার জিনিস", en: "Kids Sports & Outdoor" },
  "strollers-carriers": { bn: "বেবি স্ট্রলার ও ক্যারিয়ার", en: "Baby Strollers & Carriers" },
  toys: { bn: "বাচ্চাদের খেলনা", en: "Kids & Baby Toys" },
};

export const categoryHeading = (slug: string) => HEADINGS[slug];

/** English shows WordPress's own name. */
export function categoryLabel(category: { slug: string; name: string }, lang: Lang = "bn") {
  return lang === "en" ? category.name : (BANGLA[category.slug] ?? category.name);
}
