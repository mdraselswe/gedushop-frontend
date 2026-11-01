import type { Metadata } from "next";
import { englishMetadata } from "@/lib/localePath";
import { metadata as bangla } from "@/app/play/coloring/page";

export { default } from "@/app/play/coloring/page";

export const metadata: Metadata = englishMetadata(
  bangla,
  "/play/coloring/",
  "Free Colouring for Kids",
  "Colour pictures on screen or print them to colour at home. Free on GeduShop.",
);
