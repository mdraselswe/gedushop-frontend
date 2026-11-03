"use client";

import { useRef, useState } from "react";
import GeduBaby from "@/components/GeduBaby";
import { playEffect, speak } from "@/lib/sound";
import { useLang, useT } from "@/lib/i18n";
import { toBanglaDigits } from "@/lib/format";
import { earnSticker } from "@/lib/stickers";

// Gedu does the animal voices himself: a child copying a cow is funnier than a
// recording of one, and needs no animal sound files.
const ANIMALS = [
  { id: "cow", icon: "🐄", name: "গরু", en: "Cow", line: "গরু ডাকে, হাম্বা!", lineEn: "The cow says moo!" },
  { id: "cat", icon: "🐈", name: "বিড়াল", en: "Cat", line: "বিড়াল ডাকে, মিয়াও!", lineEn: "The cat says meow!" },
  { id: "dog", icon: "🐕", name: "কুকুর", en: "Dog", line: "কুকুর ডাকে, ঘেউ ঘেউ!", lineEn: "The dog says woof woof!" },
  { id: "duck", icon: "🦆", name: "হাঁস", en: "Duck", line: "হাঁস ডাকে, প্যাঁক প্যাঁক!", lineEn: "The duck says quack quack!" },
  { id: "rooster", icon: "🐓", name: "মোরগ", en: "Rooster", line: "মোরগ ডাকে, কুক্কুরু কু!", lineEn: "The rooster says cock-a-doodle-doo!" },
  { id: "goat", icon: "🐐", name: "ছাগল", en: "Goat", line: "ছাগল ডাকে, ম্যা ম্যা!", lineEn: "The goat says maa maa!" },
  { id: "frog", icon: "🐸", name: "ব্যাঙ", en: "Frog", line: "ব্যাঙ ডাকে, ঘ্যাঙর ঘ্যাং!", lineEn: "The frog says ribbit ribbit!" },
  { id: "tiger", icon: "🐅", name: "বাঘ", en: "Tiger", line: "বাঘ ডাকে, হালুম!", lineEn: "The tiger says roar!" },
];

export default function AnimalsGame() {
  const t = useT();
  const lang = useLang();
  const [active, setActive] = useState<number | null>(null);
  const [heard, setHeard] = useState<number[]>([]);
  const gave = useRef(false);
  const animal = active === null ? null : ANIMALS[active];

  const hear = (i: number) => {
    playEffect("pop");
    speak(`animal-${ANIMALS[i].id}`, lang);
    setActive(i);
    const next = heard.includes(i) ? heard : [...heard, i];
    setHeard(next);
    // Meeting every animal once earns a sticker.
    if (next.length === ANIMALS.length && !gave.current) {
      gave.current = true;
      earnSticker();
    }
  };

  return (
    <div className="space-y-4">
      <div key={active ?? "start"} data-animal-card className="pop-in flex min-h-40 items-center justify-center gap-4 rounded-blob bg-mint-100 p-5">
        <GeduBaby mood={animal ? "wow" : "wave"} className="size-24 shrink-0" />
        <div className="text-center">
          {animal ? (
            <>
              <span aria-hidden className="block text-6xl">{animal.icon}</span>
              <span className="mt-1 block font-heading text-2xl font-bold text-plum-900">{t(animal.line, animal.lineEn)}</span>
            </>
          ) : (
            <span className="font-heading text-2xl font-bold text-plum-900">{t("একটা প্রাণীতে চাপ দাও, গেদু ওর মতো ডাকবে!", "Tap an animal and Gedu will make its sound!")}</span>
          )}
        </div>
      </div>
      <div className="grid grid-cols-4 gap-2">
        {ANIMALS.map((a, i) => (
          <button
            key={a.id}
            onClick={() => hear(i)}
            aria-pressed={i === active}
            data-animal={a.id}
            className={`toy-press flex aspect-square flex-col items-center justify-center rounded-2xl ${i === active ? "bg-plum-800 text-white" : "bg-white text-plum-900 ring-2 ring-plum-100"}`}
          >
            <span aria-hidden className="text-4xl sm:text-5xl">{a.icon}</span>
            <span className="text-sm font-bold">{t(a.name, a.en)}</span>
          </button>
        ))}
      </div>
      <p className="text-center text-plum-700">
        {heard.length === ANIMALS.length
          ? t("সব প্রাণীর ডাক শোনা হয়ে গেছে!", "You heard every animal!")
          : t(`${toBanglaDigits(heard.length)} / ${toBanglaDigits(ANIMALS.length)}টা প্রাণীর ডাক শুনেছ`, `${heard.length} of ${ANIMALS.length} animals heard`)}
      </p>
    </div>
  );
}
