"use client";

import { useEffect, useState } from "react";
import { playEffect, speak } from "@/lib/sound";
import { useT } from "@/lib/i18n";
import PlayWin from "./PlayWin";

const PAIRS = [
  { word: "আম", picture: "🥭" },
  { word: "হাঁস", picture: "🦆" },
  { word: "বল", picture: "⚽" },
  { word: "মাছ", picture: "🐟" },
  { word: "ফুল", picture: "🌸" },
  { word: "গাড়ি", picture: "🚗" },
];

type Card = { id: string; pair: number; face: string; isWord: boolean };

function deal(): Card[] {
  const cards = PAIRS.flatMap((p, pair) => [
    { id: `w${pair}`, pair, face: p.word, isWord: true },
    { id: `p${pair}`, pair, face: p.picture, isWord: false },
  ]);
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }
  return cards;
}

/** Find each word's picture. Dealt after mount, since a shuffle cannot match the server's HTML. */
export default function MatchGame() {
  const [cards, setCards] = useState<Card[]>([]);
  const [open, setOpen] = useState<number[]>([]);
  const [found, setFound] = useState<number[]>([]);
  const t = useT();

  useEffect(() => {
    const raf = requestAnimationFrame(() => setCards(deal()));
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    if (open.length !== 2) return;
    const [a, b] = open;
    const match = cards[a].pair === cards[b].pair;
    const timer = setTimeout(() => {
      if (match) setFound((f) => [...f, cards[a].pair]);
      setOpen([]);
    }, match ? 350 : 900);
    return () => clearTimeout(timer);
  }, [open, cards]);

  if (found.length === PAIRS.length) {
    return (
      <PlayWin
        message={t("বাহ! সব মিলে গেছে!", "Well done! All matched!")}
        onAgain={() => {
          setFound([]);
          setCards(deal());
        }}
      />
    );
  }

  return (
    <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4">
      {cards.map((card, i) => {
        const shown = open.includes(i) || found.includes(card.pair);
        return (
          <button
            key={card.id}
            data-card={card.id}
            disabled={shown || open.length === 2}
            onClick={() => {
              // Judged here, inside the tap: browsers refuse sound started later from a timer.
              const first = open.length === 1 ? cards[open[0]] : null;
              if (first && first.pair === card.pair) playEffect("right");
              else if (first) playEffect("wrong");
              else playEffect("tap");
              if (card.isWord || !first) speak(`word-${card.pair}`);
              setOpen((o) => [...o, i]);
            }}
            aria-label={shown ? card.face : t("উল্টানো কার্ড", "Face-down card")}
            className={`flex aspect-square items-center justify-center rounded-2xl font-heading font-bold transition-colors ${
              found.includes(card.pair)
                ? "bg-mint-100 text-plum-900"
                : shown
                  ? "pop-in bg-white text-plum-900 ring-2 ring-plum-200"
                  : "toy-press bg-sky-300 text-transparent"
            } ${card.isWord ? "text-3xl" : "text-5xl"}`}
          >
            {shown ? card.face : "?"}
          </button>
        );
      })}
    </div>
  );
}
