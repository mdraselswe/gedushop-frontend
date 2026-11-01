"use client";

import LearnGame from "./LearnGame";

const ABC = [
  ["A", "Apple", "🍎"], ["B", "Ball", "⚽"], ["C", "Cat", "🐱"], ["D", "Dog", "🐶"], ["E", "Elephant", "🐘"],
  ["F", "Fish", "🐟"], ["G", "Grapes", "🍇"], ["H", "Hat", "🎩"], ["I", "Ice cream", "🍦"], ["J", "Juice", "🧃"],
  ["K", "Kite", "🪁"], ["L", "Lion", "🦁"], ["M", "Moon", "🌙"], ["N", "Nest", "🪺"], ["O", "Orange", "🍊"],
  ["P", "Parrot", "🦜"], ["Q", "Queen", "👸"], ["R", "Rainbow", "🌈"], ["S", "Sun", "☀️"], ["T", "Tiger", "🐯"],
  ["U", "Umbrella", "☂️"], ["V", "Van", "🚐"], ["W", "Watch", "⌚"], ["X", "Xylophone", "🎶"], ["Y", "Yo-yo", "🪀"],
  ["Z", "Zebra", "🦓"],
].map(([glyph, word, picture]) => ({ glyph, word, picture, clip: `abc-${glyph}`, folder: "en" as const }));

export default function AbcGame() {
  return <LearnGame items={ABC} />;
}
