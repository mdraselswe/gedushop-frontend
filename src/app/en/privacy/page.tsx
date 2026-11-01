import type { Metadata } from "next";
import { englishMetadata } from "@/lib/localePath";
import { metadata as bangla } from "@/app/privacy/page";

export { default } from "@/app/privacy/page";

export const metadata: Metadata = englishMetadata(
  bangla,
  "/privacy/",
  "Privacy Policy",
  "How GeduShop collects, uses and protects customer and order information.",
);
