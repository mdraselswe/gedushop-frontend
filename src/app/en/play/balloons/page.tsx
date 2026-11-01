import type { Metadata } from "next";
import { englishMetadata } from "@/lib/localePath";
import { metadata as bangla } from "@/app/play/balloons/page";

export { default } from "@/app/play/balloons/page";

export const metadata: Metadata = englishMetadata(
  bangla,
  "/play/balloons/",
  "Balloon Letter Game for Kids",
  "Pop the balloon with the right Bangla letter in this free game on GeduShop.",
);
