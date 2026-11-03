"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Eraser, Printer } from "lucide-react";
import { playEffect, speak } from "@/lib/sound";
import { useT } from "@/lib/i18n";
import { toBanglaDigits } from "@/lib/format";
import { earnSticker } from "@/lib/stickers";

// Same order as the recorded letter names (name-0 is অ), see scripts/generate-bangla-voices.mjs.
const BANGLA = "অ আ ই ঈ উ ঊ এ ও ক খ গ ঘ চ ছ জ ড ত দ ন প ফ ব ভ ম র ল শ স হ".split(" ").map((glyph, i) => ({ glyph, clip: `name-${i}`, folder: "bn" as const }));
const ENGLISH = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map((glyph) => ({ glyph, clip: `abc-${glyph}`, folder: "en" as const }));
const INKS = ["#e4574c", "#7cc4f5", "#6fcf8e", "#9b7fd4", "#f59e42"];
// Enough finger travel to have gone over the letter, in screen pixels.
const ENOUGH = 260;

function Outline({ glyph, size = 220 }: { glyph: string; size?: number }) {
  return (
    <text x="150" y="150" textAnchor="middle" dominantBaseline="central" fontSize={size} fontWeight="700" className="font-heading" fill="none" stroke="#b9b1d6" strokeWidth="3" strokeDasharray="10 8" strokeLinecap="round">
      {glyph}
    </text>
  );
}

/** Trace a big dotted letter with a finger or the mouse; a sheet of the same letter prints for pencil practice. */
export default function TraceGame() {
  const t = useT();
  const [set, setSet] = useState<"bn" | "en">("bn");
  const [index, setIndex] = useState(0);
  const [drawn, setDrawn] = useState(0);
  const [done, setDone] = useState(0);
  const canvas = useRef<HTMLCanvasElement>(null);
  const last = useRef<{ x: number; y: number } | null>(null);
  const travel = useRef(0);
  const letters = set === "bn" ? BANGLA : ENGLISH;
  const letter = letters[index];

  const clear = () => {
    const c = canvas.current;
    c?.getContext("2d")?.clearRect(0, 0, c.width, c.height);
    travel.current = 0;
    setDrawn(0);
  };

  useEffect(() => {
    // The drawing surface matches its on-screen size so lines stay sharp on phones.
    const c = canvas.current;
    if (!c) return;
    const fit = () => {
      const scale = window.devicePixelRatio || 1;
      c.width = c.clientWidth * scale;
      c.height = c.clientHeight * scale;
      const ctx = c.getContext("2d")!;
      ctx.scale(scale, scale);
      travel.current = 0;
      setDrawn(0);
    };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  const go = (next: number, nextSet = set) => {
    clear();
    setSet(nextSet);
    setIndex(next);
    const item = (nextSet === "bn" ? BANGLA : ENGLISH)[next];
    speak(item.clip, item.folder);
  };

  const point = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    return { x: e.clientX - box.left, y: e.clientY - box.top };
  };

  const move = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!last.current) return;
    const ctx = e.currentTarget.getContext("2d")!;
    const p = point(e);
    ctx.strokeStyle = INKS[done % INKS.length];
    ctx.lineWidth = 14;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(last.current.x, last.current.y);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
    travel.current += Math.hypot(p.x - last.current.x, p.y - last.current.y);
    last.current = p;
    if (travel.current >= ENOUGH && drawn < ENOUGH) setDrawn(travel.current);
  };

  const finish = () => {
    playEffect("win");
    const count = done + 1;
    setDone(count);
    // Every third letter written earns a sticker.
    if (count % 3 === 0) earnSticker();
    go((index + 1) % letters.length);
  };

  return (
    <div className="space-y-4">
      <div className="no-print flex flex-wrap gap-2">
        {(["bn", "en"] as const).map((s) => (
          <button
            key={s}
            onClick={() => {
              playEffect("tap");
              go(0, s);
            }}
            aria-pressed={s === set}
            className={`rounded-full px-4 py-2 font-bold ${s === set ? "bg-plum-800 text-white" : "bg-white text-plum-800 ring-2 ring-plum-100"}`}
          >
            {s === "bn" ? t("বাংলা বর্ণ", "Bangla letters") : t("ইংরেজি বর্ণ", "English letters")}
          </button>
        ))}
      </div>

      <div className="no-print relative mx-auto aspect-square w-full max-w-sm overflow-hidden rounded-3xl border-2 border-plum-100 bg-white">
        <svg viewBox="0 0 300 300" aria-hidden className="absolute inset-0 size-full">
          <Outline glyph={letter.glyph} />
        </svg>
        <canvas
          ref={canvas}
          data-trace={letter.glyph}
          aria-label={t(`${letter.glyph} আঙুল দিয়ে লেখো`, `Trace the letter ${letter.glyph}`)}
          className="absolute inset-0 size-full touch-none"
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            last.current = point(e);
          }}
          onPointerMove={move}
          onPointerUp={() => (last.current = null)}
          onPointerCancel={() => (last.current = null)}
        />
      </div>

      <div className="no-print flex flex-wrap items-center justify-center gap-3">
        <button onClick={clear} className="toy-press flex items-center gap-2 rounded-full bg-white px-5 py-3 font-bold text-plum-800">
          <Eraser className="size-5" /> {t("মুছি", "Clear")}
        </button>
        <button onClick={finish} disabled={drawn < ENOUGH} className="toy-press flex items-center gap-2 rounded-full bg-coral-500 px-5 py-3 font-bold text-white enabled:hover:bg-coral-600 disabled:opacity-40">
          <Check className="size-5" /> {t("লেখা হয়ে গেছে!", "I wrote it!")}
        </button>
        <button onClick={() => window.print()} className="toy-press flex items-center gap-2 rounded-full bg-mint-300 px-5 py-3 font-bold text-plum-900">
          <Printer className="size-5" /> {t("খাতার পাতা প্রিন্ট", "Print a practice sheet")}
        </button>
      </div>
      <p className="no-print text-center text-plum-700">{t(`আজ ${toBanglaDigits(done)}টা বর্ণ লিখেছ`, `${done} letters written`)}</p>

      <div className="no-print grid grid-cols-8 gap-1.5 sm:grid-cols-10">
        {letters.map((l, i) => (
          <button
            key={l.glyph}
            onClick={() => go(i)}
            aria-pressed={i === index}
            className={`flex aspect-square items-center justify-center rounded-xl font-heading text-xl font-bold ${i === index ? "bg-plum-800 text-white" : "bg-white text-plum-900 ring-2 ring-plum-100"}`}
          >
            {l.glyph}
          </button>
        ))}
      </div>

      {/* Printed instead of the screen game: the letter to copy, then rows of dotted letters to trace. */}
      <div className="print-only">
        <svg viewBox="0 0 1500 1800" className="w-full">
          {Array.from({ length: 6 }, (_, row) =>
            Array.from({ length: 5 }, (_, col) => (
              <g key={`${row}-${col}`} transform={`translate(${col * 300} ${row * 300})`}>
                {col === 0 && row === 0 ? (
                  <text x="150" y="150" textAnchor="middle" dominantBaseline="central" fontSize="220" fontWeight="700" className="font-heading" fill="#2f2749">
                    {letter.glyph}
                  </text>
                ) : (
                  <Outline glyph={letter.glyph} />
                )}
              </g>
            )),
          )}
        </svg>
        <p className="mt-2 text-center text-sm">gedushop.com/play/trace/</p>
      </div>
    </div>
  );
}
