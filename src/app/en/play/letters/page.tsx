import type { Metadata } from "next";
import { englishMetadata } from "@/lib/localePath";
import { metadata as bangla } from "@/app/play/letters/page";

export { default } from "@/app/play/letters/page";

export const metadata: Metadata = englishMetadata(
  bangla,
  "/play/letters/",
  "Learn Bangla Letters for Kids",
  "Teach the Bangla alphabet with pictures, simple words and sound. Free on GeduShop.",
);
