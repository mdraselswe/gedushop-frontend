import type { Metadata } from "next";
import { englishMetadata } from "@/lib/localePath";
import { metadata as bangla } from "@/app/play/bedtime/page";

export { default } from "@/app/play/bedtime/page";

export const metadata: Metadata = englishMetadata(
  bangla,
  "/play/bedtime/",
  "Bedtime Stars and Lullaby for Babies",
  "Tap the night sky to light stars and play a soft lullaby that stops by itself after 10 minutes.",
);
