"use client";

import Link from "@/components/Link";
import { useSearchParams } from "next/navigation";
import { usePathname } from "@/lib/i18n";
import { Suspense } from "react";
import type { StoreCategory } from "@/lib/types";
import { categoryIcon, Flame, Sparkles, Zap } from "@/lib/categoryIcons";
import { categoryLabel } from "@/lib/categoryLabels";
import { PHONE, PHONE_DISPLAY } from "@/lib/contact";
import GeduPicture from "./GeduPicture";
import { useT } from "@/lib/i18n";

const COLLECTIONS = [
  { href: "/", label: "জনপ্রিয়", en: "Popular", Icon: Flame },
  { href: "/shop?sale=1", label: "ফ্ল্যাশ সেল", en: "Flash sales", Icon: Zap },
  { href: "/shop?sort=date", label: "নতুন পণ্য", en: "New arrivals", Icon: Sparkles },
] as const;

const TILES = ["bg-sky-100", "bg-mint-100", "bg-sun-100", "bg-bubble-100"];

const itemCls = (active: boolean) =>
  `wiggle-on-hover flex items-center gap-2.5 rounded-xl px-2 py-1.5 text-sm font-medium transition-colors duration-200 ${
    active ? "bg-plum-600 text-white" : "text-plum-700 hover:bg-plum-50 hover:text-plum-900"
  }`;
const tileCls = (active: boolean, tint: string) =>
  `wiggle-target flex size-8 shrink-0 items-center justify-center rounded-xl ${active ? "bg-white text-plum-700" : `${tint} text-plum-800`}`;

function Collections({ sale, sort }: { sale: boolean; sort: boolean }) {
  const t = useT();
  const pathname = usePathname().replace(/\/+$/, "") || "/";
  const onShop = pathname === "/shop";
  return (
    <nav className="space-y-0.5">
      {COLLECTIONS.map(({ href, label, en, Icon }, index) => {
        const active = href === "/" ? pathname === "/" : onShop && (href.includes("sale=1") ? sale : sort);
        return (
          <Link key={label} href={href} className={itemCls(active)}>
            <span className={tileCls(active, TILES[index % TILES.length])}>
              <Icon className="size-4.5" strokeWidth={2.25} />
            </span>
            {t(label, en)}
          </Link>
        );
      })}
    </nav>
  );
}

function LiveCollections() {
  const params = useSearchParams();
  return <Collections sale={params.get("sale") === "1"} sort={params.get("sort") === "date"} />;
}

// Search params do not exist at build time, so only this small list waits for
// them. The rest of the sidebar is in the HTML, which keeps it from popping in
// after load and gives crawlers every category link.
export default function Sidebar({ categories }: { categories: StoreCategory[] }) {
  const t = useT();
  // trailingSlash:true makes paths like "/shop/" — normalize for comparison.
  const pathname = usePathname().replace(/\/+$/, "") || "/";

  return (
    <aside className="site-chrome sticky top-[5rem] my-4 ml-3 hidden h-[calc(100vh-6rem)] w-64 shrink-0 overflow-y-auto rounded-2xl border border-plum-100 bg-white px-2.5 py-3 lg:block xl:w-72">
      <Suspense fallback={<Collections sale={false} sort={false} />}>
        <LiveCollections />
      </Suspense>

      <p className="mt-4 px-2 font-heading text-base font-semibold text-plum-800">{t("ক্যাটাগরি", "Categories")}</p>
      <nav className="mt-1 space-y-0.5">
        {categories.map((c, index) => {
          const Icon = categoryIcon(c.slug);
          const active = pathname === `/category/${c.slug}`;
          return (
            <Link key={c.id} href={`/category/${c.slug}`} className={itemCls(active)}>
              <span className={tileCls(active, TILES[index % TILES.length])}>
                <Icon className="size-4.5" strokeWidth={2} />
              </span>
              <span className="flex-1 leading-tight">{categoryLabel(c, t("bn", "en"))}</span>
              <span className={`shrink-0 pr-1 text-xs font-medium ${active ? "text-white/90" : "text-plum-400"}`}>
                {c.count}
              </span>
            </Link>
          );
        })}
      </nav>

      <a href={`tel:${PHONE}`} className="mt-4 flex items-center gap-2 rounded-2xl bg-sun-100 p-2 text-sm font-bold text-plum-800 hover:bg-sun-300">
        <GeduPicture mood="wave" className="size-14 shrink-0" />
        <span className="leading-tight">
          {t("কী কিনবেন বুঝতে পারছেন না?", "Not sure what to buy?")}
          <span className="block font-medium text-plum-700">{t("কল করুন", "Call")} {PHONE_DISPLAY}</span>
        </span>
      </a>
    </aside>
  );
}
