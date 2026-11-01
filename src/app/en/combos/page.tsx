import type { Metadata } from "next";
import { englishMetadata } from "@/lib/localePath";
import { metadata as bangla } from "@/app/combos/page";

export { default } from "@/app/combos/page";

export const metadata: Metadata = englishMetadata(
  bangla,
  "/combos/",
  "Combo Offers — Buy Sets & Save",
  "Save more on GeduShop combo packs of toys, stationery and baby essentials. Cash on delivery nationwide.",
);
