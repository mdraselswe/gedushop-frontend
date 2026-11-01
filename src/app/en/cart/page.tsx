import type { Metadata } from "next";
import { englishMetadata } from "@/lib/localePath";
import { metadata as bangla } from "@/app/cart/page";

export { default } from "@/app/cart/page";

export const metadata: Metadata = englishMetadata(
  bangla,
  "/cart/",
  "Your Cart",
  "Review your cart at GeduShop.",
);
