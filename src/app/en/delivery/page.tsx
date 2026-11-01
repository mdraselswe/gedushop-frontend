import type { Metadata } from "next";
import { englishMetadata } from "@/lib/localePath";
import { metadata as bangla } from "@/app/delivery/page";

export { default } from "@/app/delivery/page";

export const metadata: Metadata = englishMetadata(
  bangla,
  "/delivery/",
  "Delivery Across Bangladesh",
  "GeduShop delivery charges, estimated times and cash-on-delivery information for Dhaka and the rest of Bangladesh.",
);
