"use client";

import Image from "next/image";
import Link from "@/components/Link";
import { useEffect, useState } from "react";
import SearchBar from "./SearchBar";
import HeaderNav from "./HeaderNav";
import HeaderCartButton from "./HeaderCartButton";
import HeaderWishlistButton from "./HeaderWishlistButton";
import HeaderCallButton from "./HeaderCallButton";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`site-chrome sticky top-0 z-40 border-b bg-white/82 backdrop-blur-xl transition-[border-color,box-shadow,background-color] ${
        scrolled ? "border-plum-100/70 bg-white/94 shadow-[0_4px_16px_rgba(47,39,73,0.055)]" : "border-white/70"
      }`}
    >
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
