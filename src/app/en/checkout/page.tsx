import type { Metadata } from "next";
import { englishMetadata } from "@/lib/localePath";
import { metadata as bangla } from "@/app/checkout/page";

export { default } from "@/app/checkout/page";

export const metadata: Metadata = englishMetadata(
  bangla,
  "/checkout/",
  "Checkout",
  "Complete your GeduShop order.",
);
