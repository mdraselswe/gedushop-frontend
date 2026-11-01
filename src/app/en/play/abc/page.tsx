import type { Metadata } from "next";
import { englishMetadata } from "@/lib/localePath";
import { metadata as bangla } from "@/app/play/abc/page";

export { default } from "@/app/play/abc/page";

export const metadata: Metadata = englishMetadata(
  bangla,
  "/play/abc/",
  "English Alphabet for Kids — Learn A to Z",
  "Learn A to Z with pictures and sound. Free on GeduShop.",
);
