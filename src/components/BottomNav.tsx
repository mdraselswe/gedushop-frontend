"use client";

import Link from "@/components/Link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { LayoutGrid, PackageSearch } from "lucide-react";
import type { StoreCategory } from "@/lib/types";
import { HomeIcon, ShopIcon } from "./Icons";
import CategorySheet from "./CategorySheet";

export default function BottomNav({ categories }: { categories: StoreCategory[] }) {
  const pathname = usePathname().replace(/\/+$/, "") || "/";
  const [sheetOpen, setSheetOpen] = useState(false);

  const itemCls = (active: boolean) =>
    `relative flex flex-col items-center justify-center gap-1 py-1 text-[11px] font-bold transition-colors active:scale-95 ${
      active ? "text-plum-900" : "text-plum-500 hover:text-plum-700"
    }`;

  return (
    <>
      <nav className="site-chrome fixed inset-x-0 bottom-0 z-40 bg-white pb-[env(safe-area-inset-bottom)] md:hidden">
        <div aria-hidden className="scallop-up absolute inset-x-0 bottom-full [--scallop:#fff]" />
        <div className="grid h-[var(--bottom-nav-height,3.75rem)] grid-cols-4 items-center px-1">
          {/* Home */}
          <Link href="/" aria-current={pathname === "/" ? "page" : undefined} className={itemCls(pathname === "/")}>
            <span className={`flex h-7 w-12 items-center justify-center rounded-full ${pathname === "/" ? "pop-in bg-sun-300" : ""}`}>
              <HomeIcon className="size-5.5" />
            </span>
            Home
          </Link>

          {/* Shop */}
          <Link href="/shop" aria-current={pathname === "/shop" ? "page" : undefined} className={itemCls(pathname === "/shop")}>
            <span className={`flex h-7 w-12 items-center justify-center rounded-full ${pathname === "/shop" ? "pop-in bg-sun-300" : ""}`}>
              <ShopIcon className="size-5.5" />
            </span>
            Shop
          </Link>

          {/* Categories — opens bottom sheet */}
          <button onClick={() => setSheetOpen(true)} className={itemCls(sheetOpen)} aria-label="Browse categories">
            <span className={`flex h-7 w-12 items-center justify-center rounded-full ${sheetOpen ? "pop-in bg-sun-300" : ""}`}>
              <LayoutGrid className="size-5.5" strokeWidth={2} />
            </span>
            Categories
          </button>

          {/* My Orders — the list, which falls back to the single-order lookup when empty */}
          <Link href="/my-orders" aria-current={pathname === "/my-orders" ? "page" : undefined} className={itemCls(pathname === "/my-orders")}>
            <span className={`flex h-7 w-12 items-center justify-center rounded-full ${pathname === "/my-orders" ? "pop-in bg-sun-300" : ""}`}>
              <PackageSearch className="size-5.5" strokeWidth={2} />
            </span>
            Orders
          </Link>
        </div>
      </nav>

      <CategorySheet open={sheetOpen} onClose={() => setSheetOpen(false)} categories={categories} />
    </>
  );
}
