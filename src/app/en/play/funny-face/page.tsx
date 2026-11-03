import type { Metadata } from "next";
import { englishMetadata } from "@/lib/localePath";
import { metadata as bangla } from "@/app/play/funny-face/page";

export { default } from "@/app/play/funny-face/page";

export const metadata: Metadata = englishMetadata(
  bangla,
  "/play/funny-face/",
  "Funny Face Maker for Kids",
  "Swap eyes, noses, ears and mouths to make a silly face, then save or share the picture. Free on GeduShop.",
);
