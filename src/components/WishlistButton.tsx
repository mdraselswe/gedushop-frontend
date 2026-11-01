"use client";

import { Heart } from "lucide-react";
import { useWishlist } from "@/context/WishlistContext";
import { useT } from "@/lib/i18n";

export default function WishlistButton({ productId }: { productId: number }) {
  const t = useT();
  const { has, toggle } = useWishlist();
  const saved = has(productId);

  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        toggle(productId);
      }}
      aria-label={saved ? t("পছন্দের তালিকা থেকে সরান", "Remove from wishlist") : t("পছন্দের তালিকায় রাখুন", "Add to wishlist")}
      aria-pressed={saved}
      className="flex size-8 items-center justify-center rounded-full bg-white shadow-md transition-[transform,background-color,box-shadow] duration-300 ease-out hover:bg-white hover:shadow-[var(--shadow-lift)] active:scale-90"
    >
      <Heart
        className={`size-4 transition-all duration-200 ${saved ? "scale-110 fill-coral-500 text-coral-500" : "text-plum-400"}`}
        strokeWidth={2.25}
      />
    </button>
  );
}
