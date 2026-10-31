"use client";

import Link from "@/components/Link";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import type { StoreCategory } from "@/lib/types";
import { categoryIcon, Flame, Sparkles, Zap } from "@/lib/categoryIcons";
import { PHONE, PHONE_DISPLAY } from "@/lib/contact";
import GeduBaby from "./GeduBaby";

const COLLECTIONS = [
  { href: "/", label: "Popular", Icon: Flame },
  { href: "/shop?sale=1", label: "Flash Sales", Icon: Zap },
  { href: "/shop?sort=date", label: "New Arrivals", Icon: Sparkles },
] as const;

const TILES = ["bg-sky-100", "bg-mint-100", "bg-sun-100", "bg-bubble-100"];

function SidebarInner({ categories }: { categories: StoreCategory[] }) {
  // trailingSlash:true makes paths like "/shop/" — normalize for comparison.
  const pathname = usePathname().replace(/\/+$/, "") || "/";
  const params = useSearchParams();
  const onShop = pathname === "/shop";

  const itemCls = (active: boolean) =>
    `wiggle-on-hover flex items-center gap-2.5 rounded-2xl px-2 py-1.5 text-sm font-bold transition-colors duration-200 ${
      active ? "bg-plum-600 text-white" : "text-plum-700 hover:bg-plum-50 hover:text-plum-900"
    }`;
  const tileCls = (active: boolean, tint: string) =>
    `wiggle-target flex size-8 shrink-0 items-center justify-center rounded-xl ${active ? "bg-white text-plum-700" : `${tint} text-plum-800`}`;

  return (
    <aside className="site-chrome sticky top-[5.8rem] my-4 ml-3 hidden h-[calc(100vh-6.8rem)] w-64 shrink-0 overflow-y-auto rounded-[1.75rem] border-2 border-plum-100 bg-white px-2.5 py-3 lg:block xl:w-72">
      <nav className="space-y-0.5">
        {COLLECTIONS.map(({ href, label, Icon }, index) => {
          const active =
            href === "/"
              ? pathname === "/"
              : onShop &&
                (href.includes("sale=1") ? params.get("sale") === "1" : params.get("sort") === "date");
          return (
            <Link key={label} href={href} className={itemCls(active)}>
              <span className={tileCls(active, TILES[index % TILES.length])}>
                <Icon className="size-4.5" strokeWidth={2.25} />
              </span>
              {label}
            </Link>
          );
        })}
      </nav>

      <p className="mt-4 px-2 font-heading text-base font-semibold text-plum-800">Categories</p>
      <nav className="mt-1 space-y-0.5">
        {categories.map((c, index) => {
          const Icon = categoryIcon(c.slug);
          const active = pathname === `/category/${c.slug}`;
          return (
            <Link key={c.id} href={`/category/${c.slug}`} className={itemCls(active)}>
              <span className={tileCls(active, TILES[index % TILES.length])}>
                <Icon className="size-4.5" strokeWidth={2} />
              </span>
              <span className="flex-1 leading-tight">{c.name}</span>
              <span className={`shrink-0 pr-1 text-xs font-medium ${active ? "text-white/90" : "text-plum-400"}`}>
                {c.count}
              </span>
            </Link>
          );
        })}
      </nav>

      <a href={`tel:${PHONE}`} className="mt-4 flex items-center gap-2 rounded-2xl bg-sun-100 p-2 text-sm font-bold text-plum-800 hover:bg-sun-300">
        <GeduBaby mood="wave" className="size-14 shrink-0" />
        <span className="leading-tight">
          Not sure what to buy?
          <span className="block font-medium text-plum-700">Call {PHONE_DISPLAY}</span>
        </span>
      </a>
    </aside>
  );
}

export default function Sidebar({ categories }: { categories: StoreCategory[] }) {
  return (
    <Suspense fallback={<aside className="hidden w-64 shrink-0 lg:block xl:w-72" />}>
      <SidebarInner categories={categories} />
    </Suspense>
  );
}
