"use client";

import Link from "@/components/Link";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense } from "react";

const LINKS = [
  { href: "/shop", label: "Shop", tint: "hover:bg-sky-100" },
  { href: "/combos", label: "Combos", tint: "hover:bg-mint-100" },
  { href: "/my-orders", label: "My Orders", tint: "hover:bg-sun-100" },
  { href: "/play", label: "খেলাঘর", tint: "hover:bg-bubble-100" },
  { href: "/about", label: "About", tint: "hover:bg-bubble-100" },
  { href: "/contact", label: "Contact", tint: "hover:bg-sky-100" },
] as const;

function HeaderNavInner() {
  const pathname = usePathname().replace(/\/+$/, "") || "/";
  const params = useSearchParams();

  // "Shop" highlights only on the plain shop listing. When a category / sale /
  // sort / search is active, the sidebar shows the selection instead — so the
  // header tab shouldn't also light up.
  const shopFiltered =
    params.has("category") || params.has("sale") || params.has("sort") || params.has("search");

  function isActive(href: string) {
    if (href === "/shop") return pathname === "/shop" && !shopFiltered;
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <nav className="ml-auto hidden items-center gap-1 text-sm font-bold md:flex">
      {LINKS.map(({ href, label, tint }) => {
        const active = isActive(href);
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={`rounded-xl px-3 py-2 text-plum-700 transition-colors ${active ? "bg-sun-300 text-plum-900" : tint}`}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}

export default function HeaderNav() {
  return (
    <Suspense fallback={<div className="ml-auto hidden md:block" />}>
      <HeaderNavInner />
    </Suspense>
  );
}
