"use client";

import NextLink from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useLang } from "@/lib/i18n";
import { localizePath } from "@/lib/localePath";

/**
 * Names the language it switches to, written in that language, so either reader
 * can find it. A real link, which also shows crawlers the other language's page.
 */
export default function LanguageSwitch() {
  const lang = useLang();
  const router = useRouter();
  const other = lang === "en" ? "bn" : "en";
  const pathname = usePathname();
  // The prerendered 404 page reports an internal route that has no other-language page.
  const href = localizePath(pathname.includes("_not-found") ? "/" : pathname, other);
  return (
    <NextLink
      href={href}
      prefetch={false}
      hrefLang={other}
      lang={other}
      onClick={(e) => {
        // Keeps filters and a search in place when the language changes.
        e.preventDefault();
        router.push(`${href}${window.location.search}${window.location.hash}`);
      }}
      aria-label={lang === "en" ? "বাংলায় দেখুন" : "View in English"}
      className="shrink-0 rounded-lg px-2 py-1.5 text-sm font-semibold text-plum-700 ring-1 ring-plum-100 transition-colors hover:bg-plum-50"
    >
      {lang === "en" ? "বাংলা" : "EN"}
    </NextLink>
  );
}
