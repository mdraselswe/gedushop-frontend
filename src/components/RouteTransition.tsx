"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { stripLocale } from "@/lib/localePath";
import { CatalogSkeleton, PageSkeleton, ProductSkeleton } from "@/components/CatalogSkeleton";

const GIVE_UP_MS = 10000;

function skeletonFor(localized: string) {
  const path = stripLocale(localized);
  if (/^\/(category|shop|combos)(\/|$)/.test(path)) return <CatalogSkeleton />;
  if (path.startsWith("/product/")) return <ProductSkeleton />;
  return <PageSkeleton />;
}

/**
 * Shows the next page's skeleton the moment a link is tapped.
 *
 * loading.tsx only appears once the router has fetched the route's tree, and on a
 * phone connection that left the old page sitting there for a second or more with
 * no sign the tap had worked. The old page stays mounted but hidden, so a failed
 * navigation can simply bring it back.
 */
export default function RouteTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [pending, setPending] = useState<{ from: string; to: string } | null>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      // A button inside a link (wishlist or quick view on a product card) stays on this page.
      const link = (e.target as Element).closest?.("a, button");
      if (!(link instanceof HTMLAnchorElement) || link.target === "_blank" || link.hasAttribute("download")) return;
      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname === window.location.pathname) return;
      setPending({ from: window.location.pathname, to: url.pathname });
      window.scrollTo(0, 0);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    if (!pending) return;
    const timer = setTimeout(() => setPending(null), GIVE_UP_MS);
    return () => clearTimeout(timer);
  }, [pending]);

  const here = pathname.replace(/\/+$/, "");
  const showing = pending !== null && pending.from.replace(/\/+$/, "") === here;

  return (
    <>
      {showing && skeletonFor(pending.to)}
      <div className={showing ? "hidden" : "contents"}>{children}</div>
    </>
  );
}
