import type { Metadata } from "next";
import { englishMetadata } from "@/lib/localePath";
import { metadata as bangla } from "@/app/play/animals/page";

export { default } from "@/app/play/animals/page";

export const metadata: Metadata = englishMetadata(
  bangla,
  "/play/animals/",
  "Animal Sounds Game for Kids",
  "How does a cow, cat, duck or tiger sound? Tap an animal and Gedu makes its sound. Free in Bangla and English.",
);
