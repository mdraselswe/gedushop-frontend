import type { Metadata } from "next";
import { englishMetadata } from "@/lib/localePath";
import { metadata as bangla } from "@/app/contact/page";

export { default } from "@/app/contact/page";

export const metadata: Metadata = englishMetadata(
  bangla,
  "/contact/",
  "Contact",
  "Get in touch with GeduShop by phone, WhatsApp, email or Facebook.",
);
