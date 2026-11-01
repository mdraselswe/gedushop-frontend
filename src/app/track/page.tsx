import type { Metadata } from "next";
import { Radar } from "lucide-react";
import OrderTracker from "@/components/OrderTracker";
import GeduPicture from "@/components/GeduPicture";
import { T } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Track Your Order — অর্ডার ট্র্যাক করুন",
  robots: { index: false, follow: false },
};

export default function TrackPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 pt-4">
      <div className="page-banner bg-sky-100 flex items-center gap-4 p-5 sm:p-6">
        <GeduPicture mood="wow" className="page-banner-gedu" />
        <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-white ring-1 ring-plum-100"><Radar className="size-6" /></span>
        <div><h1 className="font-heading text-2xl font-bold"><T en="Track Your Order">আপনার অর্ডার কোথায় আছে দেখুন</T></h1><p className="mt-1 text-sm text-plum-700"><T en="Enter your order number and mobile number — no login needed.">অর্ডার নম্বর আর মোবাইল নম্বর দিন। লগইন লাগবে না।</T></p></div>
      </div>
      <OrderTracker />
    </div>
  );
}
