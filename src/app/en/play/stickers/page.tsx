import type { Metadata } from "next";
import { englishMetadata } from "@/lib/localePath";
import { metadata as bangla } from "@/app/play/stickers/page";

export { default } from "@/app/play/stickers/page";

export const metadata: Metadata = englishMetadata(
  bangla,
  "/play/stickers/",
  "Sticker Book for Kids — Win Stickers by Playing",
  "Every finished game in Gedu's play area wins a sticker. See them all here, with no account needed.",
);
