"use client";

import Link from "@/components/Link";
import { useSearchParams } from "next/navigation";
import { usePathname } from "@/lib/i18n";
import { Suspense } from "react";
import { useT } from "@/lib/i18n";

const LINKS = [
  { href: "/shop", label: "শপ", en: "Shop" },
  { href: "/combos", label: "কম্বো", en: "Combos" },
  { href: "/my-orders", label: "আমার অর্ডার", en: "My Orders" },
  { href: "/play", label: "খেলাঘর", en: "Play" },
  { href: "/about", label: "আমাদের কথা", en: "About" },
  { href: "/contact", label: "যোগাযোগ", en: "Contact" },
] as const;

function NavLinks({ shopFiltered }: { shopFiltered: boolean }) {
  const t = useT();
  const pathname = usePathname().replace(/\/+$/, "") || "/";

  function isActive(href: string) {
    if (href === "/shop") return pathname === "/shop" && !shopFiltered;
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <nav className="ml-auto hidden shrink-0 items-center gap-0.5 text-sm font-medium md:flex lg:ml-2">
      {LINKS.map(({ href, label, en }) => {
        const active = isActive(href);
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={`whitespace-nowrap rounded-lg px-3 py-2 transition-colors ${active ? "bg-plum-50 font-semibold text-plum-900" : "text-plum-700 hover:bg-plum-50"}`}
          >
            {t(label, en)}
</Link>
        );
      })}
    </nav>
  );
}

function FilteredNavLinks() {
  const params = useSearchParams();
  // "Shop" highlights only on the plain shop listing. When a category / sale /
  // sort / search is active, the sidebar shows the selection instead — so the
  // header tab shouldn't also light up.
  return <NavLinks shopFiltered={params.has("category") || params.has("sale") || params.has("sort") || params.has("search")} />;
}

// The fallback is the real menu: search params do not exist at build time, and an
// empty fallback here would leave the static HTML with no menu at all.
export default function HeaderNav() {
  return (
    <Suspense fallback={<NavLinks shopFiltered={false} />}>
      <FilteredNavLinks />
    </Suspense>
  );
}
