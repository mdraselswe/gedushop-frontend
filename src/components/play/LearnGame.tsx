"use client";

import { useRef, useState } from "react";
import { speak, type VoiceFolder } from "@/lib/sound";
import { earnSticker } from "@/lib/stickers";

// Hearing this many different items earns a sticker, once per visit.
const STICKER_AFTER = 8;

export type LearnItem = { glyph: string; word: string; picture: string; clip: string; folder?: VoiceFolder };

/** Tap a letter or number to hear it and meet its word and picture. */
export default function LearnGame({ items, columns = "grid-cols-5 sm:grid-cols-8" }: { items: LearnItem[]; columns?: string }) {
  const [active, setActive] = useState(0);
  const heard = useRef(new Set<number>());
  const { glyph, word, picture } = items[active] ?? items[0];
  // Counting pictures repeat, so they need a smaller size that can wrap. Each
  // one gets its own box: a row of stars (⭐) gives the browser no line break.
  const pictures = [...picture];
  const counting = pictures.length > 2;

  return (
    <div className="space-y-4">
      <div key={glyph} data-letter-card className="pop-in flex min-h-52 items-center justify-center gap-5 rounded-blob bg-sun-100 p-6">
        <span className="font-heading text-8xl font-bold text-coral-600">{glyph}</span>
        <span className="min-w-0 text-center">
          {counting ? (
            <span className="flex max-w-64 flex-wrap justify-center text-2xl leading-snug sm:text-3xl" aria-hidden>
              {pictures.map((p, i) => (
                <span key={i}>{p}</span>
              ))}
            </span>
          ) : (
            <span className="block text-7xl" aria-hidden>{picture}</span>
          )}
          <span className="mt-1 block font-heading text-3xl font-bold text-plum-900">{word}</span>
        </span>
      </div>
      <div className={`grid gap-2 ${columns}`}>
        {items.map((item, i) => (
          <button
            key={item.glyph}
            onClick={() => {
              setActive(i);
              heard.current.add(i);
              if (heard.current.size === STICKER_AFTER) earnSticker();
              speak(item.clip, item.folder);
            }}
            aria-pressed={i === active}
            className={`flex aspect-square items-center justify-center rounded-2xl font-heading text-2xl font-bold ${
              i === active ? "bg-plum-800 text-white" : "bg-white text-plum-900 ring-2 ring-plum-100 hover:bg-sky-100"
            }`}
          >
            {item.glyph}
          </button>
        ))}
      </div>
    </div>
  );
}
