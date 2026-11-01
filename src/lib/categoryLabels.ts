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

/** English shows WordPress's own name. */
export function categoryLabel(category: { slug: string; name: string }, lang: Lang = "bn") {
  return lang === "en" ? category.name : (BANGLA[category.slug] ?? category.name);
}
