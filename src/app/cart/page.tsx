import type { Metadata } from "next";
import { ShoppingBag } from "lucide-react";
import CartView from "@/components/CartView";
import GeduBaby from "@/components/GeduBaby";

export const metadata: Metadata = {
  title: "Your Cart",
  robots: { index: false, follow: false },
};

export default function CartPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 pt-4">
      <div className="page-banner bg-sky-100 flex items-center gap-4 p-5">
        <GeduBaby mood="wave" className="page-banner-gedu" />
        <span className="flex size-12 items-center justify-center rounded-2xl bg-white ring-1 ring-plum-100"><ShoppingBag className="size-6" /></span>
        <div><h1 className="font-heading text-2xl font-bold" lang="bn">আপনার কার্ট</h1></div>
      </div>
      <CartView />
    </div>
  );
}
