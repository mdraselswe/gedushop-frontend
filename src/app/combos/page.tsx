import type { Metadata } from "next";
import { alternatesFor } from "@/lib/localePath";
import JsonLd from "@/components/JsonLd";
import { PackageCheck } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import CombosGrid from "@/components/CombosGrid";
import { getCombos, comboSaving } from "@/lib/wp";
import GeduPicture from "@/components/GeduPicture";
import { T } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Combo Offers — কম্বো অফার, একসাথে কিনলে দাম কম",
  description:
    "GeduShop-এর কম্বো প্যাকে কয়েকটি পণ্য একসাথে কিনুন, আলাদা কেনার চেয়ে দাম কম পড়বে। সারা বাংলাদেশে ক্যাশ অন ডেলিভারি। Combo offers: buy sets and save.",
  alternates: alternatesFor("/combos/"),
};

const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://gedushop.com";

export default async function CombosPage() {
  // Unguarded, like the other listing pages: a combos page that silently built
  // empty would look exactly like a shop that runs no offers.
  const combos = await getCombos();

  // Biggest saving first — the reason anyone opens this page.
  const sorted = [...combos].sort((a, b) => comboSaving(b) - comboSaving(a));

  const listLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "GeduShop combo offers",
    itemListElement: sorted.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${SITE}/product/${p.slug}`,
      name: p.name,
    })),
  };

  return (
    <div className="w-full space-y-4 px-3 sm:px-4 lg:px-3 pt-3 sm:pt-4 lg:pt-3">
      {sorted.length > 0 && (
        <JsonLd data={listLd} />
      )}
      <Breadcrumbs items={[{ label: <T en="Home">হোম</T>, href: "/" }, { label: <T en="Combo offers">কম্বো অফার</T> }]} />

      <div className="page-banner bg-bubble-100 p-6">
        <GeduPicture mood="wow" className="page-banner-gedu" />
        <h1 className="relative flex items-center gap-2 font-heading text-2xl font-bold md:text-3xl">
          <span className="flex size-11 items-center justify-center rounded-2xl bg-white ring-1 ring-plum-100"><PackageCheck className="size-6" strokeWidth={2.25} /></span>
          <T en="Combo offers">কম্বো অফার</T>
        </h1>
        <p className="relative mt-2 max-w-2xl text-sm text-plum-700">
          <T en="Products bundled into a set at one price — always less than buying them one by one.">কয়েকটি পণ্য একসাথে এক দামে। আলাদা আলাদা কেনার চেয়ে দাম কম পড়ে।</T>
        </p>
      </div>

      <CombosGrid initial={sorted} />
    </div>
  );
}
