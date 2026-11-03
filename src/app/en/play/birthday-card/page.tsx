import type { Metadata } from "next";
import { englishMetadata } from "@/lib/localePath";
import { metadata as bangla } from "@/app/play/birthday-card/page";

export { default } from "@/app/play/birthday-card/page";

export const metadata: Metadata = englishMetadata(
  bangla,
  "/play/birthday-card/",
  "Free Birthday Card Maker for Kids",
  "Add a child's name and age to make a colourful birthday card with Gedu, then save or send it.",
);
