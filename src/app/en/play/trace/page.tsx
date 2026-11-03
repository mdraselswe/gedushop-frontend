import type { Metadata } from "next";
import { englishMetadata } from "@/lib/localePath";
import { metadata as bangla } from "@/app/play/trace/page";

export { default } from "@/app/play/trace/page";

export const metadata: Metadata = englishMetadata(
  bangla,
  "/play/trace/",
  "Letter Tracing for Kids — Bangla and English",
  "Trace big dotted Bangla and English letters with a finger, and print a practice sheet for pencil work.",
);
