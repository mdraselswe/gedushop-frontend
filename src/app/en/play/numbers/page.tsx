import type { Metadata } from "next";
import { englishMetadata } from "@/lib/localePath";
import { metadata as bangla } from "@/app/play/numbers/page";

export { default } from "@/app/play/numbers/page";

export const metadata: Metadata = englishMetadata(
  bangla,
  "/play/numbers/",
  "Learn Numbers 1 to 20 for Kids",
  "Count from 1 to 20 in Bangla and English with pictures and sound. Free on GeduShop.",
);
