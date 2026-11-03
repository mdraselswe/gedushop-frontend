import type { Metadata } from "next";
import { englishMetadata } from "@/lib/localePath";
import { metadata as bangla } from "@/app/play/dress-up/page";

export { default } from "@/app/play/dress-up/page";

export const metadata: Metadata = englishMetadata(
  bangla,
  "/play/dress-up/",
  "Dress Up Gedu — A Funny Dress-Up Game for Kids",
  "Put hats, glasses, a moustache and a bow tie on Gedu, then save or share the picture. Free on GeduShop.",
);
