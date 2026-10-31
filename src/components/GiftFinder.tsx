"use client";

import { useState } from "react";
import Link from "@/components/Link";
import GeduBaby from "./GeduBaby";

const AGES = [
  { label: "০-১ বছর", picks: [["খাওয়ানোর জিনিস", "feeding-nursing"], ["জামাকাপড়", "baby-clothing"], ["প্রথম খেলনা", "toys"]] },
  { label: "১-৩ বছর", picks: [["খেলনা", "toys"], ["জামাকাপড়", "baby-clothing"], ["শেখার জিনিস", "education"]] },
  { label: "৩-৬ বছর", picks: [["শেখার জিনিস", "education"], ["খেলনা", "toys"], ["কম্বো উপহার", "combo-offers"]] },
  { label: "৬ বছরের বেশি", picks: [["স্কুলের জিনিস", "school-stationery-supplies"], ["শেখার জিনিস", "education"], ["কম্বো উপহার", "combo-offers"]] },
] as const;

const BUDGETS = [
  { label: "৫০০ টাকার মধ্যে", query: "?max_price=500" },
  { label: "১,০০০ টাকার মধ্যে", query: "?max_price=1000" },
  { label: "২,০০০ টাকার মধ্যে", query: "?max_price=2000" },
  { label: "যেকোনো দাম", query: "" },
];

const STEP_CLASS = "toy-press rounded-2xl bg-white px-4 py-4 text-center font-heading text-lg font-bold text-plum-900 [--lip:var(--color-sky-300)] hover:bg-sky-100";

/** Three taps from "what should I buy?" to a filtered list of real products. */
export default function GiftFinder() {
  const [age, setAge] = useState<number | null>(null);
  const [slug, setSlug] = useState<string | null>(null);

  const question = age === null ? "বাবুর বয়স কত?" : slug === null ? "কী খুঁজছেন?" : "বাজেট কত?";

  return (
    <div className="rounded-blob bg-sky-100 p-5 sm:p-7">
      <div className="mb-4 flex items-center gap-3">
        <GeduBaby mood="wave" className="size-20 shrink-0" />
        <h2 aria-live="polite" className="font-heading text-2xl font-bold text-plum-900">{question}</h2>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {age === null && AGES.map((a, i) => (
          <button key={a.label} onClick={() => setAge(i)} className={STEP_CLASS}>{a.label}</button>
        ))}
        {age !== null && slug === null && AGES[age].picks.map(([label, value]) => (
          <button key={value} onClick={() => setSlug(value)} className={STEP_CLASS}>{label}</button>
        ))}
        {slug !== null && BUDGETS.map((b) => (
          <Link key={b.label} href={`/category/${slug}/${b.query}`} className={STEP_CLASS}>{b.label}</Link>
        ))}
      </div>

      {age !== null && (
        <button
          onClick={() => (slug === null ? setAge(null) : setSlug(null))}
          className="mt-4 font-bold text-plum-800 underline"
        >
          পেছনে যাই
        </button>
      )}
    </div>
  );
}
