"use client";

import { useState } from "react";

const LETTERS = [
  ["অ", "অজগর", "🐍"], ["আ", "আম", "🥭"], ["ই", "ইলিশ", "🐟"], ["ঈ", "ঈগল", "🦅"],
  ["উ", "উট", "🐫"], ["ঊ", "ঊষা", "🌅"], ["এ", "একতারা", "🪕"], ["ও", "ওল", "🥔"],
  ["ক", "কলা", "🍌"], ["খ", "খরগোশ", "🐇"], ["গ", "গরু", "🐄"], ["ঘ", "ঘড়ি", "⏰"],
  ["চ", "চশমা", "👓"], ["ছ", "ছাতা", "☂️"], ["জ", "জবা", "🌺"], ["ড", "ডিম", "🥚"],
  ["ত", "তারা", "⭐"], ["দ", "দই", "🥛"], ["ন", "নৌকা", "⛵"], ["প", "পাখি", "🐦"],
  ["ফ", "ফুল", "🌸"], ["ব", "বই", "📖"], ["ভ", "ভালুক", "🐻"], ["ম", "মাছ", "🐟"],
  ["র", "রংধনু", "🌈"], ["ল", "লেবু", "🍋"], ["শ", "শিশু", "👶"], ["স", "সূর্য", "☀️"],
  ["হ", "হাতি", "🐘"],
] as const;

function say(word: string) {
  // Reads aloud only where the phone has a Bangla voice; a wrong accent would teach badly.
  const voice = window.speechSynthesis?.getVoices().find((v) => v.lang.toLowerCase().startsWith("bn"));
  if (!voice) return;
  window.speechSynthesis.cancel();
  const line = new SpeechSynthesisUtterance(word);
  line.voice = voice;
  line.lang = voice.lang;
  window.speechSynthesis.speak(line);
}

/** Tap a letter to meet its word and picture. */
export default function LetterGame() {
  const [active, setActive] = useState(0);
  const [letter, word, picture] = LETTERS[active];

  return (
    <div className="space-y-4">
      <div key={letter} data-letter-card className="pop-in flex items-center justify-center gap-5 rounded-blob bg-sun-100 p-6">
        <span className="font-heading text-8xl font-bold text-coral-600">{letter}</span>
        <span className="text-center">
          <span className="block text-7xl" aria-hidden>{picture}</span>
          <span className="mt-1 block font-heading text-3xl font-bold text-plum-900">{word}</span>
        </span>
      </div>
      <div className="grid grid-cols-5 gap-2 sm:grid-cols-8">
        {LETTERS.map(([l, w], i) => (
          <button
            key={l}
            onClick={() => {
              setActive(i);
              say(w);
            }}
            aria-pressed={i === active}
            className={`flex aspect-square items-center justify-center rounded-2xl font-heading text-2xl font-bold ${
              i === active ? "bg-plum-800 text-white" : "bg-white text-plum-900 ring-2 ring-plum-100 hover:bg-sky-100"
            }`}
          >
            {l}
          </button>
        ))}
      </div>
    </div>
  );
}
