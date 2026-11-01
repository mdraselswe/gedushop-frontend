import type { Metadata } from "next";
import { englishMetadata } from "@/lib/localePath";
import { metadata as bangla } from "@/app/track/page";

export { default } from "@/app/track/page";

export const metadata: Metadata = englishMetadata(
  bangla,
  "/track/",
  "Track Your Order",
  "Check where your GeduShop order is.",
);
