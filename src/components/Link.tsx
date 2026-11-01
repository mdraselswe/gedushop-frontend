"use client";

import NextLink from "next/link";
import { useState, type ComponentProps } from "react";
import { useLang } from "@/lib/i18n";
import { localizePath } from "@/lib/localePath";

/**
 * next/link that prefetches on intent rather than on sight.
 *
 * A catalog page shows dozens of links, and prefetching each one as it scrolled
 * into view cost more bytes than the page itself on a phone connection. Hover or
 * touch is early enough to keep navigation feeling instant for the link that is
 * actually about to be used. An explicit `prefetch` prop still wins. Internal links
 * stay in the current language.
 */
export default function Link({ href, prefetch, onMouseEnter, onTouchStart, ...props }: ComponentProps<typeof NextLink>) {
  const [intent, setIntent] = useState(false);
  const lang = useLang();
  return (
    <NextLink
      {...props}
      href={typeof href === "string" ? localizePath(href, lang) : href}
      prefetch={prefetch ?? (intent ? null : false)}
      onMouseEnter={(e) => {
        setIntent(true);
        onMouseEnter?.(e);
      }}
      onTouchStart={(e) => {
        setIntent(true);
        onTouchStart?.(e);
      }}
    />
  );
}
