"use client";

import Image from "next/image";
import Link from "@/components/Link";
import SearchBar from "./SearchBar";
import HeaderNav from "./HeaderNav";
import HeaderCartButton from "./HeaderCartButton";
import HeaderWishlistButton from "./HeaderWishlistButton";
import HeaderCallButton from "./HeaderCallButton";

export default function Header() {
  return (
    <header className="site-chrome sticky top-0 z-40 bg-white">
      <div aria-hidden className="scallop-down absolute inset-x-0 top-full [--scallop:#fff]" />
      <div className="mx-auto flex max-w-[120rem] flex-wrap items-center gap-x-4 gap-y-2 px-4 py-2.5 lg:px-6">
        <Link href="/" className="shrink-0 rounded-2xl transition-transform hover:scale-[1.02]" aria-label="GeduShop home">
          <Image src="/logo-light.webp" alt="GeduShop" width={277} height={200} className="h-12 w-auto md:h-14" loading="eager" />
        </Link>

        <HeaderNav />

        <div className="order-3 w-full md:order-none md:ml-2 md:w-80 lg:w-96">
          <SearchBar />
        </div>

        {/* Call first, then wishlist and cart. Reading order on a wide screen
            is the order of intent: ask, save, buy. */}
        <div className="ml-auto flex items-center gap-1 md:ml-0 md:gap-2">
          <HeaderCallButton />
          <HeaderWishlistButton />
          <HeaderCartButton />
        </div>
      </div>
    </header>
  );
}
