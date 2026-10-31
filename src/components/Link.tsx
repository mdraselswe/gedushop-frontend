"use client";

import NextLink from "next/link";
import { useState, type ComponentProps } from "react";

/**
 * next/link that prefetches on intent rather than on sight.
 *
 * A catalog page shows dozens of links, and prefetching each one as it scrolled
 * into view cost more bytes than the page itself on a phone connection. Hover or
 * touch is early enough to keep navigation feeling instant for the link that is
 * actually about to be used. An explicit `prefetch` prop still wins.
 */
export default function Link({ prefetch, onMouseEnter, onTouchStart, ...props }: ComponentProps<typeof NextLink>) {
  const [intent, setIntent] = useState(false);
  return (
    <NextLink
      {...props}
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
