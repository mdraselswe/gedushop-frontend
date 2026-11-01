import type { Metadata } from "next";
import { englishMetadata } from "@/lib/localePath";
import { metadata as bangla } from "@/app/shop/page";

export { default } from "@/app/shop/page";

export const metadata: Metadata = englishMetadata(
  bangla,
  "/shop/",
  "All Baby Products & Kids Toys in Bangladesh",
  "Browse every baby product and kids toy at GeduShop. Fair prices and cash on delivery nationwide.",
);
