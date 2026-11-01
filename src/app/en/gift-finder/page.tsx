import type { Metadata } from "next";
import { englishMetadata } from "@/lib/localePath";
import { metadata as bangla } from "@/app/gift-finder/page";

export { default } from "@/app/gift-finder/page";

export const metadata: Metadata = englishMetadata(
  bangla,
  "/gift-finder/",
  "Gift Finder for Kids",
  "Find the right gift by age and budget in a few taps at GeduShop.",
);
