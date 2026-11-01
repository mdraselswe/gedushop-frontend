import type { Metadata } from "next";
import { englishMetadata } from "@/lib/localePath";
import { metadata as bangla } from "@/app/faq/page";

export { default } from "@/app/faq/page";

export const metadata: Metadata = englishMetadata(
  bangla,
  "/faq/",
  "FAQ — Frequently Asked Questions",
  "Answers about delivery, cash on delivery, returns, order tracking and payment at GeduShop.",
);
