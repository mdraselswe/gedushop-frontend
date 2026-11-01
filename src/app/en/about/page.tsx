import type { Metadata } from "next";
import { englishMetadata } from "@/lib/localePath";
import { metadata as bangla } from "@/app/about/page";

export { default } from "@/app/about/page";

export const metadata: Metadata = englishMetadata(
  bangla,
  "/about/",
  "About Us",
  "GeduShop is a Bangladeshi baby and kids store. Checked products, fair prices and cash on delivery nationwide.",
);
