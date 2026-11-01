"use client";

import { useState } from "react";
import LearnGame from "./LearnGame";

const BN_DIGITS = "০১২৩৪৫৬৭৮৯";
const BN_WORDS = ["এক", "দুই", "তিন", "চার", "পাঁচ", "ছয়", "সাত", "আট", "নয়", "দশ", "এগারো", "বারো", "তেরো", "চৌদ্দ", "পনেরো", "ষোলো", "সতেরো", "আঠারো", "উনিশ", "বিশ"];
const EN_WORDS = ["One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen", "Twenty"];
const PICTURES = ["🍎", "🐤", "🌸", "⭐", "🍌"];

const picture = (n: number) => PICTURES[(n - 1) % PICTURES.length].repeat(n);
const bangla = BN_WORDS.map((word, i) => ({
  glyph: String(i + 1).replace(/\d/g, (d) => BN_DIGITS[Number(d)]),
  word,
  picture: picture(i + 1),
  clip: `num-${i + 1}`,
}));
const english = EN_WORDS.map((word, i) => ({
  glyph: String(i + 1),
  word,
  picture: picture(i + 1),
  clip: `num-${i + 1}`,
  folder: "en" as const,
}));

/** Counting from 1 to 20, in either language whatever the site is set to. */
export default function NumberGame() {
  const [inBangla, setInBangla] = useState(true);
  const tab = (active: boolean) =>
    `rounded-full px-5 py-2 font-heading font-bold ${active ? "bg-plum-800 text-white" : "bg-white text-plum-800 ring-2 ring-plum-100"}`;

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <button onClick={() => setInBangla(true)} aria-pressed={inBangla} className={tab(inBangla)}>১ ২ ৩ বাংলা</button>
        <button onClick={() => setInBangla(false)} aria-pressed={!inBangla} className={tab(!inBangla)}>1 2 3 English</button>
      </div>
      <LearnGame key={inBangla ? "bn" : "en"} items={inBangla ? bangla : english} columns="grid-cols-5" />
    </div>
  );
}
