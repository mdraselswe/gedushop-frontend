"use client";

import { useState } from "react";
import { Eraser, Printer } from "lucide-react";

const COLORS = [
  { name: "লাল", value: "#e4574c" },
  { name: "কমলা", value: "#f59e42" },
  { name: "হলুদ", value: "#ffd84d" },
  { name: "সবুজ", value: "#6fcf8e" },
  { name: "আকাশি", value: "#7cc4f5" },
  { name: "গোলাপি", value: "#f7a1c4" },
  { name: "বেগুনি", value: "#9b7fd4" },
  { name: "বাদামি", value: "#a9744f" },
];

const PICTURES = [
  {
    name: "বেলুন",
    parts: [
      "M100 30c-30 0-50 24-50 52 0 30 28 54 50 60 22-6 50-30 50-60 0-28-20-52-50-52z",
      "M92 142h16l-8 12z",
      "M200 60c-24 0-40 19-40 42 0 24 22 43 40 48 18-5 40-24 40-48 0-23-16-42-40-42z",
      "M193 150h14l-7 10z",
      "M300 40c-27 0-45 21-45 47 0 27 25 48 45 54 20-6 45-27 45-54 0-26-18-47-45-47z",
      "M292 141h16l-8 11z",
      "M0 250q100-50 200-10t200-10v70H0z",
    ],
  },
  {
    name: "মাছ",
    parts: [
      "M90 150c40-70 150-80 210 0-60 80-170 70-210 0z",
      "M95 150L25 95l15 55-15 55z",
      "M190 92q25-45 65-35-10 25-25 45z",
      "M195 208q25 40 60 30-10-22-25-40z",
      "M262 130a13 13 0 1 0 .1 0z",
      "M170 110q24 40 0 80-20-40 0-80z",
      "M0 265q50-22 100 0t100 0 100 0 100 0v35H0z",
    ],
  },
  {
    name: "ফুল",
    parts: [
      "M200 40a42 42 0 1 0 .1 0z",
      "M270 92a42 42 0 1 0 .1 0z",
      "M243 172a42 42 0 1 0 .1 0z",
      "M157 172a42 42 0 1 0 .1 0z",
      "M130 92a42 42 0 1 0 .1 0z",
      "M200 100a34 34 0 1 0 .1 0z",
      "M192 200h16v100h-16z",
      "M208 262q40-40 70-15-30 30-70 28z",
      "M192 262q-40-40-70-15 30 30 70 28z",
    ],
  },
  {
    name: "বাড়ি",
    parts: [
      "M90 140h220v130H90z",
      "M70 145L200 40l130 105z",
      "M175 190h50v80h-50z",
      "M110 165h45v45h-45z",
      "M245 165h45v45h-45z",
      "M340 20a30 30 0 1 0 .1 0z",
      "M0 270h400v30H0z",
    ],
  },
];

/** Tap a color, tap a shape. The black outlines print on their own for paper and crayons. */
export default function ColoringGame() {
  const [picture, setPicture] = useState(0);
  const [color, setColor] = useState(COLORS[0].value);
  const [fills, setFills] = useState<Record<string, string>>({});
  const current = PICTURES[picture];

  return (
    <div className="space-y-4">
      <div className="no-print flex flex-wrap gap-2">
        {PICTURES.map((p, i) => (
          <button
            key={p.name}
            onClick={() => setPicture(i)}
            aria-pressed={i === picture}
            className={`rounded-full px-4 py-2 font-bold ${i === picture ? "bg-plum-800 text-white" : "bg-white text-plum-800 ring-2 ring-plum-100"}`}
          >
            {p.name}
          </button>
        ))}
      </div>

      <svg viewBox="0 0 400 300" role="img" aria-label={`${current.name} এর ছবি`} className="block w-full rounded-3xl border-2 border-plum-100 bg-white">
        {current.parts.map((d, i) => {
          const key = `${picture}-${i}`;
          return (
            <path
              key={key}
              d={d}
              data-part={key}
              fill={fills[key] ?? "#fff"}
              stroke="#2f2749"
              strokeWidth="3"
              strokeLinejoin="round"
              className="cursor-pointer"
              onClick={() => setFills((f) => ({ ...f, [key]: color }))}
            />
          );
        })}
      </svg>

      <div className="no-print flex flex-wrap items-center gap-2.5">
        {COLORS.map((c) => (
          <button
            key={c.value}
            onClick={() => setColor(c.value)}
            aria-label={c.name}
            aria-pressed={c.value === color}
            className={`size-11 rounded-full ring-offset-2 ${c.value === color ? "ring-4 ring-plum-800" : "ring-2 ring-plum-100"}`}
            style={{ backgroundColor: c.value }}
          />
        ))}
      </div>

      <div className="no-print flex flex-wrap gap-3">
        <button onClick={() => setFills({})} className="toy-press flex items-center gap-2 rounded-full bg-white px-5 py-3 font-bold text-plum-800 [--lip:var(--color-plum-200)]">
          <Eraser className="size-5" /> মুছে ফেলি
        </button>
        <button onClick={() => window.print()} className="toy-press flex items-center gap-2 rounded-full bg-mint-300 px-5 py-3 font-bold text-plum-900 [--lip:var(--color-plum-400)]">
          <Printer className="size-5" /> প্রিন্ট করি
        </button>
      </div>
    </div>
  );
}
