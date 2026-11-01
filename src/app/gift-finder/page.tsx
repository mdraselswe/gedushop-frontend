import type { Metadata } from "next";
import { alternatesFor } from "@/lib/localePath";
import GiftFinder from "@/components/GiftFinder";
import { T } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "বাচ্চার জন্য উপহার খুঁজুন — বয়স ও বাজেট অনুযায়ী",
  description: "বাচ্চার বয়স আর আপনার বাজেট বলুন, GeduShop মানানসই খেলনা ও উপহার দেখিয়ে দেবে। সারা বাংলাদেশে ক্যাশ অন ডেলিভারি।",
  alternates: alternatesFor("/gift-finder/"),
};

export default function GiftFinderPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-4 px-3 pb-8 pt-4 sm:px-4">
      <h1 className="font-heading text-3xl font-bold text-plum-900"><T en="Find a gift">উপহার খুঁজে দিই</T></h1>
      <GiftFinder />
    </div>
  );
}
