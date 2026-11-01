import type { Metadata } from "next";
import { englishMetadata } from "@/lib/localePath";
import { metadata as bangla } from "@/app/page";

export { default } from "@/app/page";

export const metadata: Metadata = englishMetadata(
  bangla,
  "/",
  "GeduShop — Baby Toys, Kids Clothes & Essentials in Bangladesh",
  "Shop baby toys, kids clothes, feeding items and learning toys at GeduShop. Cash on delivery all over Bangladesh.",
);
