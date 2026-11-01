"use client";

import dynamic from "next/dynamic";
import { useCallback, useState } from "react";
import { Eye } from "lucide-react";
import type { StoreProduct } from "@/lib/types";
import { useT } from "@/lib/i18n";

const QuickViewDialog = dynamic(() => import("./QuickViewDialog"), { ssr: false });

/**
 * Quick view: eye button on the product card opens a modal with the product
 * essentials — no page navigation, cart stays one tap away.
 */
export default function QuickView({ product }: { product: StoreProduct }) {
  const t = useT();
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  return (
    <>
      <button
        onClick={(e) => {
          e.preventDefault();
          setOpen(true);
        }}
        aria-label={t(`এক নজরে দেখুন: ${product.name}`, `Quick view: ${product.name}`)}
        className="flex size-8 items-center justify-center rounded-full bg-white text-plum-600 shadow-md transition-[opacity,color,background-color,transform,box-shadow] duration-300 ease-out hover:scale-105 hover:bg-plum-600 hover:text-white md:opacity-0 md:group-hover:opacity-100"
      >
        <Eye className="size-4" strokeWidth={2.25} />
      </button>

      {open && <QuickViewDialog card={product} onClose={close} />}
    </>
  );
}
