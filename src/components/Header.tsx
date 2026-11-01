"use client";

import Image from "next/image";
import Link from "@/components/Link";
import SearchBar from "./SearchBar";
import HeaderNav from "./HeaderNav";
import HeaderCartButton from "./HeaderCartButton";
import HeaderWishlistButton from "./HeaderWishlistButton";
import HeaderCallButton from "./HeaderCallButton";
import LanguageSwitch from "./LanguageSwitch";

export default function Header() {
  return (
    <header className="site-chrome sticky top-0 z-40 border-b border-plum-100 bg-white">
      <div className="mx-auto flex max-w-[120rem] flex-wrap items-center gap-x-4 gap-y-2 px-4 py-2 lg:flex-nowrap lg:px-6">
        <Link href="/" className="shrink-0 rounded-2xl transition-transform hover:scale-[1.02]" aria-label="GeduShop home">
          <Image src="/logo-light.webp" alt="GeduShop" width={277} height={200} className="h-11 w-auto md:h-12" loading="eager" />
        </Link>

        <HeaderNav />

        <div className="order-3 w-full lg:order-none lg:ml-auto lg:w-auto lg:min-w-0 lg:max-w-md lg:flex-1">
          <SearchBar />
        </div>

        {/* Call first, then wishlist and cart. Reading order on a wide screen
            is the order of intent: ask, save, buy. */}
        <div className="ml-auto flex shrink-0 items-center gap-1 lg:ml-0 md:gap-2">
          <LanguageSwitch />
          <HeaderCallButton />
          <HeaderWishlistButton />
          <HeaderCartButton />
        </div>
      </div>
    </header>
  );
}
