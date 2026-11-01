import type { Metadata } from "next";

export { default } from "@/app/not-found";

// scripts/localize-html.mjs copies this to en/404.html, which Cloudflare serves for a missing /en/ URL.
export const metadata: Metadata = { title: "Page not found", robots: { index: false, follow: false } };
