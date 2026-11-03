"use client";

import { useEffect, useRef, useState } from "react";
import { Moon, Music, Square } from "lucide-react";
import GeduBaby from "@/components/GeduBaby";
import { playEffect, playTune, speak } from "@/lib/sound";
import { useLang, useT } from "@/lib/i18n";
import { toBanglaDigits } from "@/lib/format";

// "Twinkle, twinkle, little star", an old folk tune free for anyone to use, played slowly.
const C = 262, D = 294, E = 330, F = 349, G = 392, A = 440;
const LULLABY: [number, number][] = [
  [C, 1], [C, 1], [G, 1], [G, 1], [A, 1], [A, 1], [G, 2],
  [F, 1], [F, 1], [E, 1], [E, 1], [D, 1], [D, 1], [C, 2],
  [G, 1], [G, 1], [F, 1], [F, 1], [E, 1], [E, 1], [D, 2],
  [G, 1], [G, 1], [F, 1], [F, 1], [E, 1], [E, 1], [D, 2],
  [C, 1], [C, 1], [G, 1], [G, 1], [A, 1], [A, 1], [G, 2],
  [F, 1], [F, 1], [E, 1], [E, 1], [D, 1], [D, 1], [C, 2], [0, 2],
];
// The tune stops by itself, so a phone left playing beside a sleeping child goes quiet.
const MINUTES = 10;
const MAX_STARS = 40;

type Star = { id: number; x: number; y: number; size: number };

/** A calm screen for the end of the day: tap the sky to light stars, and play a soft lullaby. */
export default function BedtimeGame() {
  const t = useT();
  const lang = useLang();
  const [stars, setStars] = useState<Star[]>([]);
  const [playing, setPlaying] = useState(false);
  const stop = useRef<(() => void) | null>(null);
  const next = useRef(0);

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => setPlaying(false), MINUTES * 60_000);
    return () => {
      clearTimeout(timer);
      stop.current?.();
      stop.current = null;
    };
  }, [playing]);

  const toggleMusic = () => {
    if (playing) {
      setPlaying(false);
      return;
    }
    speak("night", lang);
    stop.current = playTune(LULLABY, 0.6);
    setPlaying(true);
  };

  const light = (e: React.PointerEvent<SVGSVGElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - box.left) / box.width) * 300;
    const y = ((e.clientY - box.top) / box.height) * 200;
    // Stars stay in the sky, above Gedu's bed.
    if (y > 130) return;
    playEffect("chime");
    setStars((list) => [...list.slice(-(MAX_STARS - 1)), { id: next.current++, x, y, size: 3 + Math.random() * 4 }]);
  };

  return (
    <div className="space-y-4">
      <svg viewBox="0 0 300 200" role="img" aria-label={t("রাতের আকাশ, গেদু ঘুমাচ্ছে", "Night sky with Gedu asleep")} onPointerDown={light} className="block w-full cursor-pointer touch-manipulation rounded-3xl" data-stars={stars.length}>
        <defs>
          <linearGradient id="bedtime-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1f1a3d" />
            <stop offset="1" stopColor="#3b3160" />
          </linearGradient>
        </defs>
        <rect width="300" height="200" fill="url(#bedtime-sky)" />
        <path d="M252 22a18 18 0 1 0 14 30 15 15 0 0 1-14-30z" fill="#fff3b8" />
        {stars.map((s) => (
          <path
            key={s.id}
            className="bedtime-star"
            d={`M${s.x} ${s.y - s.size}l${s.size * 0.3} ${s.size * 0.7} ${s.size * 0.7} ${s.size * 0.3}-${s.size * 0.7} ${s.size * 0.3}-${s.size * 0.3} ${s.size * 0.7}-${s.size * 0.3}-${s.size * 0.7}-${s.size * 0.7}-${s.size * 0.3} ${s.size * 0.7}-${s.size * 0.3}z`}
            fill="#ffe17a"
          />
        ))}
        {/* the bed and its blanket */}
        <rect x="70" y="160" width="160" height="30" rx="10" fill="#7a6bb0" />
        <GeduBaby mood="sleep" x={105} y={98} width={90} height={93} />
        <path d="M74 166q76-22 152 0v18H74z" fill="#9fd3f7" />
        <path d="M90 172q10-4 20 0M150 170q10-4 20 0" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity=".6" />
      </svg>
      <p className="text-center text-plum-700">{t("আকাশে চাপ দিলে তারা জ্বলবে।", "Tap the sky to light a star.")}</p>

      <div className="flex flex-wrap justify-center gap-3">
        <button onClick={toggleMusic} aria-pressed={playing} className={`toy-press flex items-center gap-2 rounded-full px-5 py-3 font-bold ${playing ? "bg-plum-800 text-white" : "bg-sky-300 text-plum-900"}`}>
          {playing ? <Square className="size-5" /> : <Music className="size-5" />}
          {playing ? t("গান থামাই", "Stop the lullaby") : t("ঘুমপাড়ানি গান", "Play a lullaby")}
        </button>
        <button
          onClick={() => {
            playEffect("tap");
            setStars([]);
          }}
          className="toy-press flex items-center gap-2 rounded-full bg-white px-5 py-3 font-bold text-plum-800"
        >
          <Moon className="size-5" /> {t("তারা নিভিয়ে দিই", "Put the stars out")}
        </button>
      </div>
      <p className="rounded-2xl bg-plum-50 p-3 text-sm text-plum-700">
        {t(`বাবা-মায়ের জন্য: স্ক্রিনের আলো কমিয়ে দিন। গানটা ${toBanglaDigits(MINUTES)} মিনিট পর নিজেই থেমে যাবে।`, `For parents: turn the screen brightness down. The lullaby stops by itself after ${MINUTES} minutes.`)}
      </p>
    </div>
  );
}
