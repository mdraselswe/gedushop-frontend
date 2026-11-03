"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import { ChevronLeft, ChevronRight, Download, Share2, Shuffle } from "lucide-react";
import { playEffect } from "@/lib/sound";
import { useT } from "@/lib/i18n";
import { canSharePictures, downloadFile, shareFile, svgToPng } from "@/lib/picture";
import { earnSticker } from "@/lib/stickers";

// A face in a 200 x 200 grid: head centred at 100,105. Mixing a frog's eyes with an
// elephant's trunk is the whole joke, so every part fits every other part.
const INK = "#2f2749";
type Part = { name: string; en: string; art: React.ReactNode };

const COLORS = [
  { name: "গোলাপি", en: "Peach", value: "#f9cba9" },
  { name: "সবুজ", en: "Green", value: "#8fd694" },
  { name: "নীল", en: "Blue", value: "#9fd3f7" },
  { name: "বেগুনি", en: "Purple", value: "#c7b2ef" },
  { name: "হলুদ", en: "Yellow", value: "#ffe17a" },
];

const ears = (fill: string): Part[] => [
  { name: "গোল কান", en: "Round ears", art: <path d="M38 91a14 14 0 1 0 .1 28zM162 91a14 14 0 1 1-.1 28z" fill={fill} stroke={INK} strokeWidth="3" /> },
  {
    name: "খরগোশের কান",
    en: "Bunny ears",
    art: (
      <g stroke={INK} strokeWidth="3">
        <ellipse cx="72" cy="34" rx="14" ry="36" fill={fill} transform="rotate(-12 72 34)" />
        <ellipse cx="128" cy="34" rx="14" ry="36" fill={fill} transform="rotate(12 128 34)" />
        <ellipse cx="72" cy="38" rx="6" ry="24" fill="#f7a1c4" stroke="none" transform="rotate(-12 72 34)" />
        <ellipse cx="128" cy="38" rx="6" ry="24" fill="#f7a1c4" stroke="none" transform="rotate(12 128 34)" />
      </g>
    ),
  },
  { name: "বিড়ালের কান", en: "Cat ears", art: <path d="M48 76l8-52 36 30zM152 76l-8-52-36 30z" fill={fill} stroke={INK} strokeWidth="3" strokeLinejoin="round" /> },
  { name: "হাতির কান", en: "Elephant ears", art: <path d="M44 72c-34-10-46 30-34 54 8 16 26 18 38 8zM156 72c34-10 46 30 34 54-8 16-26 18-38 8z" fill={fill} stroke={INK} strokeWidth="3" /> },
];

const EYES: Part[] = [
  {
    name: "মিষ্টি চোখ",
    en: "Sweet eyes",
    art: (
      <g stroke={INK} strokeWidth="2.500">
        <circle cx="76" cy="94" r="12" fill="#fff" />
        <circle cx="124" cy="94" r="12" fill="#fff" />
        <circle cx="78" cy="96" r="6" fill={INK} stroke="none" />
        <circle cx="126" cy="96" r="6" fill={INK} stroke="none" />
      </g>
    ),
  },
  {
    name: "ট্যারা চোখ",
    en: "Googly eyes",
    art: (
      <g stroke={INK} strokeWidth="2.500">
        <circle cx="74" cy="92" r="18" fill="#fff" />
        <circle cx="128" cy="96" r="14" fill="#fff" />
        <circle cx="66" cy="84" r="7" fill={INK} stroke="none" />
        <circle cx="134" cy="103" r="6" fill={INK} stroke="none" />
      </g>
    ),
  },
  { name: "ঘুম চোখ", en: "Sleepy eyes", art: <path d="M62 96q14 10 28 0M110 96q14 10 28 0" fill="none" stroke={INK} strokeWidth="3.500" strokeLinecap="round" /> },
  {
    name: "তারা চোখ",
    en: "Star eyes",
    art: (
      <g fill="#ffd84d" stroke="#c98a12" strokeWidth="2" strokeLinejoin="round">
        <path d="M76 80l4 9 10 1-7 7 2 10-9-5-9 5 2-10-7-7 10-1z" />
        <path d="M124 80l4 9 10 1-7 7 2 10-9-5-9 5 2-10-7-7 10-1z" />
      </g>
    ),
  },
  {
    name: "এক চোখ",
    en: "One big eye",
    art: (
      <g stroke={INK} strokeWidth="3">
        <circle cx="100" cy="90" r="24" fill="#fff" />
        <circle cx="100" cy="94" r="11" fill="#6fcf8e" />
        <circle cx="100" cy="94" r="6" fill={INK} stroke="none" />
        <circle cx="104" cy="90" r="2.500" fill="#fff" stroke="none" />
      </g>
    ),
  },
];

const NOSES: Part[] = [
  { name: "ছোট নাক", en: "Button nose", art: <ellipse cx="100" cy="118" rx="6" ry="4.500" fill="#e9a583" stroke={INK} strokeWidth="2" /> },
  {
    name: "শূকরের নাক",
    en: "Piggy nose",
    art: (
      <g stroke={INK} strokeWidth="2.500">
        <ellipse cx="100" cy="119" rx="15" ry="11" fill="#f7a1c4" />
        <ellipse cx="94" cy="119" rx="3" ry="4.500" fill={INK} stroke="none" />
        <ellipse cx="106" cy="119" rx="3" ry="4.500" fill={INK} stroke="none" />
      </g>
    ),
  },
  { name: "জোকারের নাক", en: "Clown nose", art: <circle cx="100" cy="118" r="11" fill="#e4574c" stroke="#b83c33" strokeWidth="2" /> },
  { name: "হাতির শুঁড়", en: "Trunk", art: <path d="M90 110c-6 30 6 52 30 58 12 3 16-8 8-12-20-6-26-22-22-46z" fill="#b8b8d1" stroke={INK} strokeWidth="3" strokeLinejoin="round" /> },
];

const MOUTHS: Part[] = [
  { name: "হাসি", en: "Smile", art: <path d="M76 138q24 22 48 0" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" /> },
  {
    name: "জিভ বের",
    en: "Tongue out",
    art: (
      <>
        <path d="M78 136q22 18 44 0z" fill="#9c3f47" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
        <path d="M92 142q8 22 16 0" fill="#f37f8c" stroke={INK} strokeWidth="2.500" />
      </>
    ),
  },
  {
    name: "খরগোশ দাঁত",
    en: "Bunny teeth",
    art: (
      <>
        <path d="M80 136q20 10 40 0" fill="none" stroke={INK} strokeWidth="3.500" strokeLinecap="round" />
        <path d="M92 140h16v12h-16z M100 140v12" fill="#fff" stroke={INK} strokeWidth="2.500" />
      </>
    ),
  },
  { name: "ও মা!", en: "Oh!", art: <ellipse cx="100" cy="144" rx="10" ry="13" fill="#9c3f47" stroke={INK} strokeWidth="3" /> },
  { name: "আঁকাবাঁকা", en: "Wiggly", art: <path d="M74 142l9-6 9 6 8-6 8 6 9-6 9 6" fill="none" stroke={INK} strokeWidth="3.500" strokeLinecap="round" strokeLinejoin="round" /> },
];

const TOPS: Part[] = [
  { name: "কিছু না", en: "Nothing", art: null },
  { name: "খাড়া চুল", en: "Spiky hair", art: <path d="M50 74l6-30 12 20 8-30 12 26 12-32 10 30 12-26 6 30 10-20 4 32q-50-18-92 0z" fill="#3a241a" strokeLinejoin="round" /> },
  {
    name: "কোঁকড়া চুল",
    en: "Curly hair",
    art: (
      <g fill="#e4574c">
        {[[58, 60], [74, 48], [92, 42], [110, 42], [128, 48], [144, 60], [66, 44], [100, 32], [134, 44]].map(([x, y]) => (
          <circle key={`${x}${y}`} cx={x} cy={y} r="13" />
        ))}
      </g>
    ),
  },
  {
    name: "ফিতা",
    en: "Bow",
    art: (
      <g stroke="#b83c33" strokeWidth="2" strokeLinejoin="round">
        <path d="M100 46l-26-14v28zM100 46l26-14v28z" fill="#f7a1c4" />
        <circle cx="100" cy="46" r="6" fill="#e4574c" />
      </g>
    ),
  },
  {
    name: "চারা গাছ",
    en: "Sprout",
    art: (
      <g stroke="#3c9a5e" strokeWidth="3" strokeLinecap="round">
        <path d="M100 44V16" fill="none" />
        <path d="M100 26c-4-14-20-16-26-10 6 10 18 12 26 10zM100 20c4-14 20-16 26-10-6 10-18 12-26 10z" fill="#6fcf8e" strokeWidth="2" />
      </g>
    ),
  },
];

type Choice = { color: number; ears: number; eyes: number; nose: number; mouth: number; top: number };
const START: Choice = { color: 0, ears: 0, eyes: 0, nose: 0, mouth: 0, top: 0 };
const random = (n: number) => Math.floor(Math.random() * n);

export default function FunnyFaceGame() {
  const t = useT();
  const [face, setFace] = useState(START);
  const svg = useRef<SVGSVGElement>(null);
  const canShare = useSyncExternalStore(() => () => {}, canSharePictures, () => false);
  const skin = COLORS[face.color].value;
  const earList = ears(skin);

  const rows: { key: keyof Choice; name: string; en: string; count: number; label: (i: number) => string }[] = [
    { key: "color", name: "রং", en: "Colour", count: COLORS.length, label: (i) => t(COLORS[i].name, COLORS[i].en) },
    { key: "ears", name: "কান", en: "Ears", count: earList.length, label: (i) => t(earList[i].name, earList[i].en) },
    { key: "eyes", name: "চোখ", en: "Eyes", count: EYES.length, label: (i) => t(EYES[i].name, EYES[i].en) },
    { key: "nose", name: "নাক", en: "Nose", count: NOSES.length, label: (i) => t(NOSES[i].name, NOSES[i].en) },
    { key: "mouth", name: "মুখ", en: "Mouth", count: MOUTHS.length, label: (i) => t(MOUTHS[i].name, MOUTHS[i].en) },
    { key: "top", name: "মাথায়", en: "On top", count: TOPS.length, label: (i) => t(TOPS[i].name, TOPS[i].en) },
  ];

  const step = (key: keyof Choice, count: number, by: number) => {
    playEffect("boing");
    setFace((f) => ({ ...f, [key]: (f[key] + by + count) % count }));
  };

  const picture = async () => {
    if (!svg.current) return null;
    playEffect("tap");
    const file = await svgToPng(svg.current, 900, t("mojar-mukh.png", "funny-face.png"));
    if (file) earnSticker();
    return file;
  };

  return (
    <div className="space-y-4">
      <svg ref={svg} viewBox="0 0 200 200" role="img" aria-label={t("মজার মুখ", "Funny face")} className="mx-auto block w-full max-w-sm rounded-3xl border-2 border-plum-100" data-face={Object.values(face).join("-")}>
        <rect width="200" height="200" fill="#fff8e7" />
        {earList[face.ears].art}
        <circle cx="100" cy="105" r="62" fill={skin} stroke={INK} strokeWidth="3" />
        <ellipse cx="66" cy="124" rx="10" ry="7" fill="#ff7d8f" opacity=".35" />
        <ellipse cx="134" cy="124" rx="10" ry="7" fill="#ff7d8f" opacity=".35" />
        {TOPS[face.top].art}
        {EYES[face.eyes].art}
        {MOUTHS[face.mouth].art}
        {NOSES[face.nose].art}
        <text x="195" y="195" textAnchor="end" fontSize="8" fontFamily="sans-serif" fontWeight="700" fill={INK} opacity=".5">gedushop.com</text>
      </svg>

      <div className="grid gap-2 sm:grid-cols-2">
        {rows.map((row) => (
          <div key={row.key} className="flex items-center gap-2 rounded-2xl bg-white p-1.5 ring-2 ring-plum-100">
            <button onClick={() => step(row.key, row.count, -1)} aria-label={t(`আগের ${row.name}`, `Previous ${row.en.toLowerCase()}`)} className="toy-press flex size-11 items-center justify-center rounded-xl bg-sky-100 text-plum-800">
              <ChevronLeft className="size-6" />
            </button>
            <span className="flex-1 text-center">
              <span className="block text-xs font-bold text-plum-700">{t(row.name, row.en)}</span>
              <span className="block font-bold text-plum-900" data-part={row.key}>{row.label(face[row.key])}</span>
            </span>
            <button onClick={() => step(row.key, row.count, 1)} aria-label={t(`পরের ${row.name}`, `Next ${row.en.toLowerCase()}`)} className="toy-press flex size-11 items-center justify-center rounded-xl bg-sky-100 text-plum-800">
              <ChevronRight className="size-6" />
            </button>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          onClick={() => {
            playEffect("win");
            setFace({ color: random(COLORS.length), ears: random(4), eyes: random(EYES.length), nose: random(NOSES.length), mouth: random(MOUTHS.length), top: random(TOPS.length) });
          }}
          className="toy-press flex items-center gap-2 rounded-full bg-sun-300 px-5 py-3 font-bold text-plum-900"
        >
          <Shuffle className="size-5" /> {t("এলোমেলো মুখ", "Mix it up")}
        </button>
        <button
          onClick={async () => {
            const file = await picture();
            if (file) downloadFile(file);
          }}
          className="toy-press flex items-center gap-2 rounded-full bg-mint-300 px-5 py-3 font-bold text-plum-900"
        >
          <Download className="size-5" /> {t("ছবি রাখি", "Save picture")}
        </button>
        {canShare && (
          <button
            onClick={async () => {
              const file = await picture();
              if (file) await shareFile(file, t("আমার মজার মুখ", "My funny face"), "gedushop.com/play/funny-face/");
            }}
            className="toy-press flex items-center gap-2 rounded-full bg-sky-300 px-5 py-3 font-bold text-plum-900"
          >
            <Share2 className="size-5" /> {t("শেয়ার করি", "Share")}
          </button>
        )}
      </div>
    </div>
  );
}
