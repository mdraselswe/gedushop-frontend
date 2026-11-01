import type { Metadata } from "next";
import { PackageSearch } from "lucide-react";
import OrderList from "@/components/OrderList";
import GeduPicture from "@/components/GeduPicture";
import { T } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "My Orders — আমার অর্ডার",
  robots: { index: false, follow: false },
};

export default function MyOrdersPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 pt-4">
      <div className="page-banner bg-mint-100 flex items-center gap-4 p-5 sm:p-6">
        <GeduPicture mood="happy" className="page-banner-gedu" />
        <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-white ring-1 ring-plum-100"><PackageSearch className="size-6" /></span>
        <div><h1 className="font-heading text-2xl font-bold"><T en="My Orders">আমার অর্ডার</T></h1><p className="mt-1 text-sm text-plum-700"><T en="Every order and its current status — no login needed.">আপনার সব অর্ডার আর সেগুলোর অবস্থা। লগইন লাগবে না।</T></p></div>
      </div>
      <OrderList />
    </div>
  );
}
