"use client";

import { useSyncExternalStore } from "react";

// The sticker book: every finished game gives one sticker. It lives in this
// browser only, needs no account, and a missing or blocked store just starts empty.

export const STICKERS = [
  { id: "giraffe", icon: "🦒", name: "জিরাফ", en: "Giraffe" },
  { id: "elephant", icon: "🐘", name: "হাতি", en: "Elephant" },
  { id: "lion", icon: "🦁", name: "সিংহ", en: "Lion" },
  { id: "tiger", icon: "🐯", name: "বাঘ", en: "Tiger" },
  { id: "panda", icon: "🐼", name: "পান্ডা", en: "Panda" },
  { id: "rabbit", icon: "🐰", name: "খরগোশ", en: "Rabbit" },
  { id: "duck", icon: "🦆", name: "হাঁস", en: "Duck" },
  { id: "owl", icon: "🦉", name: "পেঁচা", en: "Owl" },
  { id: "turtle", icon: "🐢", name: "কচ্ছপ", en: "Turtle" },
  { id: "fish", icon: "🐠", name: "মাছ", en: "Fish" },
  { id: "butterfly", icon: "🦋", name: "প্রজাপতি", en: "Butterfly" },
  { id: "unicorn", icon: "🦄", name: "ইউনিকর্ন", en: "Unicorn" },
  { id: "rocket", icon: "🚀", name: "রকেট", en: "Rocket" },
  { id: "car", icon: "🚗", name: "গাড়ি", en: "Car" },
  { id: "train", icon: "🚂", name: "রেলগাড়ি", en: "Train" },
  { id: "boat", icon: "⛵", name: "নৌকা", en: "Boat" },
  { id: "star", icon: "⭐", name: "তারা", en: "Star" },
  { id: "rainbow", icon: "🌈", name: "রংধনু", en: "Rainbow" },
  { id: "sun", icon: "🌞", name: "সূর্য", en: "Sun" },
  { id: "moon", icon: "🌙", name: "চাঁদ", en: "Moon" },
  { id: "mango", icon: "🥭", name: "আম", en: "Mango" },
  { id: "icecream", icon: "🍦", name: "আইসক্রিম", en: "Ice cream" },
  { id: "balloon", icon: "🎈", name: "বেলুন", en: "Balloon" },
  { id: "teddy", icon: "🧸", name: "টেডি", en: "Teddy" },
] as const;

export type Sticker = (typeof STICKERS)[number];
type Book = { owned: string[]; days: Record<string, number> };

const KEY = "gedu-stickers";
const EMPTY: Book = { owned: [], days: {} };
const listeners = new Set<(sticker?: Sticker) => void>();
let cached: { raw: string | null; book: Book } | undefined;

function read(): Book {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(KEY);
  } catch {
    // Private mode: the book stays empty.
  }
  if (cached?.raw !== raw) {
    let book = EMPTY;
    try {
      const parsed = raw ? (JSON.parse(raw) as Book) : EMPTY;
      if (Array.isArray(parsed.owned) && parsed.days && typeof parsed.days === "object") book = parsed;
    } catch {
      // A damaged entry starts the book again rather than breaking the page.
    }
    cached = { raw, book };
  }
  return cached.book;
}

const today = () => new Date().toLocaleDateString("en-CA");

/** Gives the next sticker the child has not got yet (a random one once the book is full). */
export function earnSticker(): Sticker {
  const book = read();
  const missing = STICKERS.filter((s) => !book.owned.includes(s.id));
  const pool = missing.length ? missing : STICKERS;
  const sticker = pool[Math.floor(Math.random() * pool.length)];
  const next: Book = {
    owned: book.owned.includes(sticker.id) ? book.owned : [...book.owned, sticker.id],
    days: { ...book.days, [today()]: (book.days[today()] ?? 0) + 1 },
  };
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Not saved, but the child still sees the sticker they won.
  }
  listeners.forEach((listener) => listener(sticker));
  return sticker;
}

export function clearStickers() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    // Nothing stored to clear.
  }
  listeners.forEach((listener) => listener());
}

/** Listens for new stickers, to show the child the one they just won. */
export function onSticker(listener: (sticker?: Sticker) => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useStickerBook() {
  const book = useSyncExternalStore(onSticker, read, () => EMPTY);
  return { owned: book.owned, today: book.days[today()] ?? 0 };
}
