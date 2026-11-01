import type { Metadata } from "next";
import { englishMetadata } from "@/lib/localePath";
import { metadata as bangla } from "@/app/return-policy/page";

export { default } from "@/app/return-policy/page";

export const metadata: Metadata = englishMetadata(
  bangla,
  "/return-policy/",
  "Return & Refund Policy",
  "Read GeduShop's claim evidence, return eligibility, request process, replacement and refund policy for orders in Bangladesh.",
);
