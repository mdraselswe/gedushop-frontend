"use client";

import { createContext, useContext, useEffect, useMemo, type ReactNode } from "react";
import { usePathname as useRawPathname, useRouter as useRawRouter } from "next/navigation";
import { langOfPath, localizePath, stripLocale, type Lang } from "@/lib/localePath";

// The language comes from the URL: Bangla at the root, English under /en. Each
// string lives where it is used as a Bangla/English pair, so there is no dictionary
// to download and nothing to fall out of step with the code.

export type { Lang };

const LangContext = createContext<Lang>("bn");

export function LangProvider({ children }: { children: ReactNode }) {
  const lang = langOfPath(useRawPathname());
  // The HTML ships with the right value; this keeps it right across client navigation.
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  return <LangContext.Provider value={lang}>{children}</LangContext.Provider>;
}

export function useLang(): Lang {
  return useContext(LangContext);
}

/** For client components: `t("বাংলা", "English")`. */
export function useT() {
  const lang = useLang();
  return <V,>(bn: V, en: V): V => (lang === "en" ? en : bn);
}

/** For server components, whose text cannot call a hook: `<T en="English">বাংলা</T>`. */
export function T({ children, en }: { children: ReactNode; en: ReactNode }) {
  return <>{useLang() === "en" ? en : children}</>;
}

/** The current path without /en, so menus can compare against plain routes. */
export function usePathname() {
  return stripLocale(useRawPathname());
}

/** useRouter that stays in the current language. */
export function useRouter() {
  const router = useRawRouter();
  const lang = useLang();
  return useMemo(
    () => ({
      ...router,
      push: (href: string, options?: Parameters<typeof router.push>[1]) => router.push(localizePath(href, lang), options),
      replace: (href: string, options?: Parameters<typeof router.replace>[1]) => router.replace(localizePath(href, lang), options),
    }),
    [router, lang],
  );
}
