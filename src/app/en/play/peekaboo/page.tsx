import type { Metadata } from "next";
import { englishMetadata } from "@/lib/localePath";
import { metadata as bangla } from "@/app/play/peekaboo/page";

export { default } from "@/app/play/peekaboo/page";

export const metadata: Metadata = englishMetadata(
  bangla,
  "/play/peekaboo/",
  "Peekaboo Game for Toddlers",
  "Gedu hides behind a tree, a basket or a sofa. Tap to find him. An easy free game for ages 1 to 3.",
);
