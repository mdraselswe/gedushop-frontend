import type { Metadata } from "next";
import { englishMetadata } from "@/lib/localePath";
import { metadata as bangla } from "@/app/my-orders/page";

export { default } from "@/app/my-orders/page";

export const metadata: Metadata = englishMetadata(
  bangla,
  "/my-orders/",
  "My Orders",
  "See your GeduShop orders.",
);
