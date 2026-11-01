import type { Metadata } from "next";
import { englishMetadata } from "@/lib/localePath";
import { metadata as bangla } from "@/app/terms/page";

export { default } from "@/app/terms/page";

export const metadata: Metadata = englishMetadata(
  bangla,
  "/terms/",
  "Terms of Service",
  "Terms for ordering, pricing, delivery, returns and using the GeduShop website.",
);
