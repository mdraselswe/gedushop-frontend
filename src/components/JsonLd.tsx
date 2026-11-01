"use client";

import { useLang } from "@/lib/i18n";
import { serializeJsonLd } from "@/lib/jsonLd";
import { localizePath } from "@/lib/localePath";
import { SITE_URL } from "@/lib/seo";

const FILE = /\.[a-z0-9]{2,5}(\?.*)?$/i;

/** Points the site's own page URLs at the /en copy. Images and other hosts stay as they are. */
function toEnglish(value: unknown): unknown {
  if (typeof value === "string") {
    return value.startsWith(`${SITE_URL}/`) && !FILE.test(value)
      ? SITE_URL + localizePath(value.slice(SITE_URL.length), "en")
      : value;
  }
  if (Array.isArray(value)) return value.map(toEnglish);
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([key, v]) => [key, toEnglish(v)]));
  }
  return value;
}

/** Structured data in the page's language. `en` is needed only where the text itself differs. */
export default function JsonLd({ data, en }: { data: unknown; en?: unknown }) {
  const lang = useLang();
  const value = lang === "en" ? toEnglish(en ?? data) : data;
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(value) }} />;
}
