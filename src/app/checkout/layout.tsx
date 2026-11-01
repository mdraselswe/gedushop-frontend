import type { Metadata } from "next";
import Image from "next/image";
import Link from "@/components/Link";
import { LockKeyhole } from "lucide-react";
import { T } from "@/lib/i18n";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function CheckoutLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="checkout-route min-h-dvh w-full bg-cream">
      <header className="border-b-2 border-plum-100 bg-white">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-4 px-4 py-3">
          <Link href="/">
            <span className="sr-only"><T en="Back to GeduShop">GeduShop-এ ফিরে যান</T></span>
            <Image src="/logo-light.webp" alt="GeduShop" width={277} height={200} className="h-11 w-auto" loading="eager" />
          </Link>
          <span className="flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-700 ring-1 ring-emerald-100">
            <LockKeyhole className="size-4 text-emerald-700" strokeWidth={2.25} />
            <T en="Secure checkout">নিরাপদ অর্ডার</T>
          </span>
        </div>
      </header>
      {children}
    </div>
  );
}
