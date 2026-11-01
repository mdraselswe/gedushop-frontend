import type { Metadata } from "next";
import { HOME_OG_IMAGE } from "@/lib/seo";

// Bangla lives at the root and English under /en, so each language has its own
// URL for search engines. Plain functions: metadata and client code both use them.

export type Lang = "bn" | "en";

export function langOfPath(path: string): Lang {
  return /^\/en(\/|$)/.test(path) ? "en" : "bn";
}

/** "/en/shop/" becomes "/shop/". */
export function stripLocale(path: string) {
  return path.replace(/^\/en(?=\/|$)/, "") || "/";
}

/** The same page in a language. Leaves external links and hashes alone. */
export function localizePath(path: string, lang: Lang) {
  if (!path.startsWith("/") || path.startsWith("//")) return path;
  const bare = stripLocale(path);
  if (lang === "bn") return bare;
  return bare === "/" ? "/en/" : `/en${bare}`;
}

/** Canonical and hreflang for a page, given its Bangla path. */
export function alternatesFor(path: string, lang: Lang = "bn"): NonNullable<Metadata["alternates"]> {
  return {
    canonical: localizePath(path, lang),
    languages: { bn: path, en: localizePath(path, "en"), "x-default": path },
  };
}

/** The Bangla page's metadata, rewritten for its /en copy. Robots and images carry over. */
export function englishMetadata(base: Metadata, path: string, title: string, description: string): Metadata {
  return {
    ...base,
    title,
    description,
    alternates: alternatesFor(path, "en"),
    openGraph: {
      images: [HOME_OG_IMAGE],
      ...base.openGraph,
      title,
      description,
      type: "website",
      locale: "en_US",
      url: localizePath(path, "en"),
    },
    twitter: base.twitter ? { ...base.twitter, title, description } : undefined,
  };
}
