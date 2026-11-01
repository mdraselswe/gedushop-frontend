import type { Metadata } from "next";
import { englishMetadata } from "@/lib/localePath";
import { metadata as bangla } from "@/app/play/match/page";

export { default } from "@/app/play/match/page";

export const metadata: Metadata = englishMetadata(
  bangla,
  "/play/match/",
  "Picture Matching Game for Kids",
  "Match Bangla words to their pictures in this free game on GeduShop.",
);
