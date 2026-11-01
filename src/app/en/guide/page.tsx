import type { Metadata } from "next";
import { englishMetadata } from "@/lib/localePath";
import { metadata as bangla } from "@/app/guide/page";

export { default } from "@/app/guide/page";

export const metadata: Metadata = englishMetadata(
  bangla,
  "/guide/",
  "Guides for Parents: Toys, Clothes and Gifts",
  "Plain guides for parents on toys by age, newborn essentials, birthday gifts and choosing baby clothes.",
);
