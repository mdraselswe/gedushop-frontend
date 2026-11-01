"use client";

import { useState } from "react";
import Link from "@/components/Link";
import GeduPicture from "./GeduPicture";
import { useT } from "@/lib/i18n";

const BABY_PICKS = [["খাওয়ানোর জিনিস", "feeding-nursing", "Feeding items"], ["জামাকাপড়", "baby-clothing", "Clothes"], ["প্রথম খেলনা", "toys", "First toys"]] as const;

const AGES = [
  { label: "০-৬ মাস", en: "0-6 months", age: "0-6-months", picks: BABY_PICKS },
  { label: "৬-১২ মাস", en: "6-12 months", age: "6-12-months", picks: BABY_PICKS },
  { label: "১-৩ বছর", en: "1-3 years", age: "1-3-years", picks: [["খেলনা", "toys", "Toys"], ["জামাকাপড়", "baby-clothing", "Clothes"], ["শেখার জিনিস", "education", "Learning items"]] },
  { label: "৩-৬ বছর", en: "3-6 years", age: "3-6-years", picks: [["শেখার জিনিস", "education", "Learning items"], ["খেলনা", "toys", "Toys"], ["কম্বো উপহার", "combo-offers", "Combo gifts"]] },
  { label: "৬ বছরের বেশি", en: "Over 6 years", age: "6-plus", picks: [["স্কুলের জিনিস", "school-stationery-supplies", "School items"], ["শেখার জিনিস", "education", "Learning items"], ["কম্বো উপহার", "combo-offers", "Combo gifts"]] },
] as const;

const BUDGETS = [
  { label: "৫০০ টাকার মধ্যে", en: "Under ৳500", query: "&max_price=500" },
  { label: "১,০০০ টাকার মধ্যে", en: "Under ৳1,000", query: "&max_price=1000" },
  { label: "২,০০০ টাকার মধ্যে", en: "Under ৳2,000", query: "&max_price=2000" },
  { label: "যেকোনো দাম", en: "Any price", query: "" },
];

const STEP_CLASS = "toy-press rounded-2xl bg-white px-4 py-4 text-center font-heading text-lg font-bold text-plum-900 hover:bg-sky-100";

/** Three taps from "what should I buy?" to a filtered list of real products. */
export default function GiftFinder() {
  const t = useT();
  const [age, setAge] = useState<number | null>(null);
  const [slug, setSlug] = useState<string | null>(null);

  const question = age === null ? t("বাবুর বয়স কত?", "How old is the baby?") : slug === null ? t("কী খুঁজছেন?", "What are you looking for?") : t("বাজেট কত?", "What is your budget?");

  return (
    <div className="rounded-blob bg-sky-100 p-5 sm:p-7">
      <div className="mb-4 flex items-center gap-3">
        <GeduPicture mood="wave" className="size-20 shrink-0" />
        <h2 aria-live="polite" className="font-heading text-2xl font-bold text-plum-900">{question}</h2>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {age === null && AGES.map((a, i) => (
          <button key={a.label} onClick={() => setAge(i)} className={STEP_CLASS}>{t(a.label, a.en)}</button>
        ))}
        {age !== null && slug === null && AGES[age].picks.map(([label, value, en]) => (
          <button key={value} onClick={() => setSlug(value)} className={STEP_CLASS}>{t(label, en)}</button>
        ))}
        {slug !== null && BUDGETS.map((b) => (
          <Link key={b.label} href={`/category/${slug}/?age=${AGES[age!].age}${b.query}`} className={STEP_CLASS}>{t(b.label, b.en)}</Link>
        ))}
      </div>

      {age !== null && (
        <button
          onClick={() => (slug === null ? setAge(null) : setSlug(null))}
          className="mt-4 font-bold text-plum-800 underline"
        >
          {t("পেছনে যাই", "Go back")}
        </button>
      )}
    </div>
  );
}
