import type { Metadata } from "next";
import { englishMetadata } from "@/lib/localePath";
import { metadata as bangla } from "@/app/play/page";

export { default } from "@/app/play/page";

export const metadata: Metadata = englishMetadata(
  bangla,
  "/play/",
  "Kids Play Area — Colouring, Letters & Numbers",
  "Free games with Gedu: colouring and printing, Bangla and English letters, numbers, matching and balloons.",
);
