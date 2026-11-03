"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import { Download, Share2, Shuffle, Eraser } from "lucide-react";
import GeduBaby, { type GeduMood } from "@/components/GeduBaby";
import { playEffect, speak } from "@/lib/sound";
import { useLang, useT } from "@/lib/i18n";
import { canSharePictures, downloadFile, shareFile, svgToPng } from "@/lib/picture";
import { earnSticker } from "@/lib/stickers";

// Every item is drawn in Gedu's own 120 x 124 grid, so it lands on the head, eyes,
// nose or neck without any measuring. `box` frames the item for its button.
type Item = { id: string; name: string; en: string; box: string; art: React.ReactNode };

const INK = "#2f2749";

const HEART = (cx: number, cy: number) => `M${cx} ${cy + 9}C${cx - 14} ${cy - 1} ${cx - 9} ${cy - 13} ${cx} ${cy - 5}C${cx + 9} ${cy - 13} ${cx + 14} ${cy - 1} ${cx} ${cy + 9}z`;

const HATS: Item[] = [
  {
    id: "party",
    name: "পার্টি টুপি",
    en: "Party hat",
    box: "30 -34 60 60",
    art: (
      <g transform="rotate(-8 60 18)">
        <path d="M40 20L60-24l20 44z" fill="#7cc4f5" stroke={INK} strokeWidth="1.600" strokeLinejoin="round" />
        <path d="M46 7l20 8M52-6l14 6" stroke="#ffd84d" strokeWidth="4" strokeLinecap="round" />
        <circle cx="60" cy="-25" r="5.500" fill="#f7a1c4" stroke={INK} strokeWidth="1.400" />
      </g>
    ),
  },
  {
    id: "crown",
    name: "মুকুট",
    en: "Crown",
    box: "30 -14 60 45",
    art: (
      <>
        <path d="M36 22V2l8 9 8-14 8 12 8-12 8 14 8-9v20q-24 5-48 0z" fill="#ffd84d" stroke="#c98a12" strokeWidth="1.600" strokeLinejoin="round" />
        <circle cx="48" cy="16" r="2.600" fill="#e4574c" />
        <circle cx="60" cy="17" r="3" fill="#6fcf8e" />
        <circle cx="72" cy="16" r="2.600" fill="#7cc4f5" />
      </>
    ),
  },
  {
    id: "bunny",
    name: "খরগোশের কান",
    en: "Bunny ears",
    box: "28 -36 64 64",
    art: (
      <>
        <g transform="rotate(-14 46 10)">
          <ellipse cx="46" cy="-10" rx="8" ry="22" fill="#fff" stroke={INK} strokeWidth="1.500" />
          <ellipse cx="46" cy="-8" rx="4" ry="15" fill="#f7a1c4" />
        </g>
        <g transform="rotate(14 74 10)">
          <ellipse cx="74" cy="-10" rx="8" ry="22" fill="#fff" stroke={INK} strokeWidth="1.500" />
          <ellipse cx="74" cy="-8" rx="4" ry="15" fill="#f7a1c4" />
        </g>
        <path d="M28 30Q60-6 92 30" fill="none" stroke="#f7a1c4" strokeWidth="4" strokeLinecap="round" />
      </>
    ),
  },
  {
    id: "flowers",
    name: "ফুলের মালা",
    en: "Flower crown",
    box: "22 4 76 36",
    art: (
      <>
        {[[30, 32, "#f7a1c4"], [40, 21, "#ffd84d"], [52, 15, "#e4574c"], [66, 15, "#9b7fd4"], [79, 20, "#f7a1c4"], [90, 31, "#ffd84d"]].map(([x, y, c]) => (
          <g key={`${x}`}>
            {[0, 72, 144, 216, 288].map((turn) => (
              <circle key={turn} cx={Number(x)} cy={Number(y) - 3.600} r="3" fill={String(c)} transform={`rotate(${turn} ${x} ${y})`} />
            ))}
            <circle cx={Number(x)} cy={Number(y)} r="2.200" fill="#fff3b8" />
          </g>
        ))}
      </>
    ),
  },
];

const GLASSES: Item[] = [
  {
    id: "round",
    name: "গোল চশমা",
    en: "Round glasses",
    box: "18 42 84 34",
    art: (
      <g fill="none" stroke={INK} strokeWidth="2.400" strokeLinecap="round">
        <circle cx="43" cy="59" r="11" fill="#fff" fillOpacity=".18" />
        <circle cx="77" cy="59" r="11" fill="#fff" fillOpacity=".18" />
        <path d="M54 58q6-4 12 0M32 57l-11-3M88 57l11-3" />
      </g>
    ),
  },
  {
    id: "sun",
    name: "রোদচশমা",
    en: "Sunglasses",
    box: "18 42 84 34",
    art: (
      <>
        <path d="M56 57q4-3 8 0M30 56l-9-3M90 56l9-3" fill="none" stroke={INK} strokeWidth="2.400" strokeLinecap="round" />
        <rect x="29" y="50" width="27" height="18" rx="7" fill={INK} />
        <rect x="64" y="50" width="27" height="18" rx="7" fill={INK} />
        <path d="M34 55l6-2M69 55l6-2" stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity=".7" />
      </>
    ),
  },
  {
    id: "hearts",
    name: "হার্ট চশমা",
    en: "Heart glasses",
    box: "18 42 84 34",
    art: (
      <>
        <path d="M55 57q5-3 10 0M31 56l-10-3M89 56l10-3" fill="none" stroke="#e4574c" strokeWidth="2.400" strokeLinecap="round" />
        <path d={`${HEART(43, 58)}${HEART(77, 58)}`} fill="#f7a1c4" fillOpacity=".85" stroke="#e4574c" strokeWidth="2" strokeLinejoin="round" />
      </>
    ),
  },
];

const FACES: Item[] = [
  {
    id: "moustache",
    name: "গোঁফ",
    en: "Moustache",
    box: "30 56 60 26",
    art: <path d="M60 69c-4-4-11-4-15 0-3 3-8 3-11 0 2 7 11 9 17 6 4-2 7-4 9-6 2 2 5 4 9 6 6 3 15 1 17-6-3 3-8 3-11 0-4-4-11-4-15 0z" fill="#3a241a" />,
  },
  {
    id: "clown",
    name: "জোকারের নাক",
    en: "Clown nose",
    box: "44 54 32 28",
    art: (
      <>
        <circle cx="60" cy="67" r="6.500" fill="#e4574c" stroke="#b83c33" strokeWidth="1" />
        <circle cx="57.500" cy="64.500" r="1.800" fill="#fff" opacity=".8" />
      </>
    ),
  },
  {
    id: "cat",
    name: "বিড়ালের গোঁফ",
    en: "Cat whiskers",
    box: "6 54 108 30",
    art: (
      <>
        <path d="M32 66l-20-4M32 70H10M32 74l-20 4M88 66l20-4M88 70h22M88 74l20 4" stroke={INK} strokeWidth="1.600" strokeLinecap="round" />
        <path d="M56 65h8l-4 5z" fill="#f7a1c4" stroke="#e4574c" strokeWidth="1" strokeLinejoin="round" />
      </>
    ),
  },
];

const NECK: Item[] = [
  {
    id: "bow",
    name: "বো টাই",
    en: "Bow tie",
    box: "40 74 40 24",
    art: (
      <>
        <path d="M60 87L46 80v14zM60 87l14-7v14z" fill="#e4574c" stroke="#b83c33" strokeWidth="1.300" strokeLinejoin="round" />
        <circle cx="60" cy="87" r="3.200" fill="#b83c33" />
      </>
    ),
  },
  {
    id: "medal",
    name: "পদক",
    en: "Medal",
    box: "42 78 36 32",
    art: (
      <>
        <path d="M50 82l10 15 10-15" fill="none" stroke="#7cc4f5" strokeWidth="5" strokeLinejoin="round" />
        <circle cx="60" cy="101" r="7" fill="#ffd84d" stroke="#c98a12" strokeWidth="1.500" />
        <path d="M60 96.500l1.300 2.800 3 .3-2.300 2 .7 3-2.700-1.600-2.700 1.600.7-3-2.300-2 3-.3z" fill="#c98a12" />
      </>
    ),
  },
  {
    id: "scarf",
    name: "মাফলার",
    en: "Scarf",
    box: "34 78 52 36",
    art: (
      <>
        <path d="M38 85q22 9 44 0v7q-22 9-44 0z" fill="#6fcf8e" stroke="#3c9a5e" strokeWidth="1.300" strokeLinejoin="round" />
        <path d="M68 92l4 17 7-2-3-17z" fill="#6fcf8e" stroke="#3c9a5e" strokeWidth="1.300" strokeLinejoin="round" />
        <path d="M46 88v6M54 90v6M62 90v6M74 104l5-1.500" stroke="#fff" strokeWidth="1.600" strokeLinecap="round" opacity=".75" />
      </>
    ),
  },
];

const SLOTS = [
  { key: "hat", name: "মাথায়", en: "Head", items: HATS },
  { key: "glasses", name: "চোখে", en: "Eyes", items: GLASSES },
  { key: "face", name: "মুখে", en: "Face", items: FACES },
  { key: "neck", name: "গলায়", en: "Neck", items: NECK },
] as const;

type SlotKey = (typeof SLOTS)[number]["key"];

const MOODS: { mood: GeduMood; name: string; en: string; icon: string }[] = [
  { mood: "happy", name: "হাসি", en: "Happy", icon: "😄" },
  { mood: "wow", name: "অবাক", en: "Surprised", icon: "😮" },
  { mood: "sleep", name: "ঘুম", en: "Sleepy", icon: "😴" },
  { mood: "sad", name: "মন খারাপ", en: "Sad", icon: "🥺" },
];

// Plain colors and shapes only, so the saved picture looks the same as the screen.
const SCENES = [
  {
    id: "sun",
    name: "রোদ",
    en: "Sunny",
    color: "#fff3c4",
    art: <circle cx="128" cy="-14" r="13" fill="#ffd84d" />,
  },
  {
    id: "sky",
    name: "আকাশ",
    en: "Sky",
    color: "#d7efff",
    art: (
      <>
        <path d="M-12-10a8 8 0 0 1 14-4 7 7 0 0 1 12 4z M110 2a8 8 0 0 1 14-4 7 7 0 0 1 12 4z" fill="#fff" />
        <rect x="-30" y="112" width="180" height="20" fill="#b8e6c2" />
      </>
    ),
  },
  {
    id: "night",
    name: "রাত",
    en: "Night",
    color: "#3b3160",
    art: (
      <>
        <path d="M128-24a12 12 0 1 0 8 21 10 10 0 0 1-8-21z" fill="#fff3b8" />
        {[[-16, -20], [4, -4], [-20, 30], [108, 30], [138, 60], [-10, 80], [124, 96]].map(([x, y]) => (
          <circle key={`${x}${y}`} cx={x} cy={y} r="1.600" fill="#fff3b8" />
        ))}
      </>
    ),
  },
  {
    id: "party",
    name: "পার্টি",
    en: "Party",
    color: "#ffe1ec",
    art: (
      <>
        {[[-18, -22, "#7cc4f5", 20], [2, 6, "#ffd84d", -30], [-22, 52, "#6fcf8e", 45], [112, -20, "#e4574c", -15], [134, 22, "#9b7fd4", 35], [118, 70, "#7cc4f5", -40], [-8, 96, "#e4574c", 10]].map(([x, y, c, turn]) => (
          <rect key={`${x}${y}`} x={Number(x)} y={Number(y)} width="7" height="3.500" rx="1" fill={String(c)} transform={`rotate(${turn} ${x} ${y})`} />
        ))}
      </>
    ),
  },
];

const VIEW = { x: -30, y: -36, width: 180, height: 166 };
const EMPTY: Record<SlotKey, string | null> = { hat: null, glasses: null, face: null, neck: null };

const pick = <V,>(list: readonly V[]) => list[Math.floor(Math.random() * list.length)];

/** Dress Gedu up: one item per spot, a face and a backdrop, then save or share the picture. */
export default function DressUpGame() {
  const t = useT();
  const lang = useLang();
  const [wear, setWear] = useState(EMPTY);
  const [mood, setMood] = useState<GeduMood>("happy");
  const [scene, setScene] = useState(SCENES[0].id);
  const [slot, setSlot] = useState<SlotKey>("hat");
  const [giggle, setGiggle] = useState(0);
  const canShare = useSyncExternalStore(() => () => {}, canSharePictures, () => false);
  const svg = useRef<SVGSVGElement>(null);
  const backdrop = SCENES.find((s) => s.id === scene)!;
  const shelf = SLOTS.find((s) => s.key === slot)!;
  const fileName = t("gedu-shajano.png", "dressed-up-gedu.png");

  const tickle = () => {
    setGiggle((n) => n + 1);
    speak("gedu-2", lang === "en" ? "en" : "bn");
  };

  const choose = (key: SlotKey, id: string) => {
    playEffect("pop");
    setWear((w) => ({ ...w, [key]: w[key] === id ? null : id }));
  };

  const surprise = () => {
    playEffect("win");
    setWear({ hat: pick(HATS).id, glasses: pick(GLASSES).id, face: pick(FACES).id, neck: pick(NECK).id });
    setMood(pick(MOODS).mood);
    setScene(pick(SCENES).id);
  };

  const picture = async () => {
    if (!svg.current) return null;
    playEffect("tap");
    const file = await svgToPng(svg.current, 1000, fileName);
    if (file) earnSticker();
    return file;
  };
  const save = async () => {
    const file = await picture();
    if (file) downloadFile(file);
  };
  const share = async () => {
    const file = await picture();
    if (file) await shareFile(file, t("আমার সাজানো গেদু", "My dressed-up Gedu"), "gedushop.com/play/dress-up/");
  };

  return (
    <div className="space-y-4">
      <div className="mx-auto max-w-md">
        <svg
          ref={svg}
          xmlns="http://www.w3.org/2000/svg"
          viewBox={`${VIEW.x} ${VIEW.y} ${VIEW.width} ${VIEW.height}`}
          role="img"
          aria-label={t("সাজানো গেদু", "Gedu dressed up")}
          className="block w-full rounded-3xl border-2 border-plum-100"
        >
          <rect x={VIEW.x} y={VIEW.y} width={VIEW.width} height={VIEW.height} fill={backdrop.color} />
          {backdrop.art}
          <g
            key={giggle}
            onClick={tickle}
            data-gedu-tickle
            className={`cursor-pointer ${giggle ? "gedu-giggle" : ""}`}
          >
            <GeduBaby mood={mood} x={0} y={0} width={120} height={124} />
            {SLOTS.map(({ key, items }) => {
              const item = items.find((i) => i.id === wear[key]);
              return item ? <g key={key} data-wearing={item.id}>{item.art}</g> : null;
            })}
          </g>
          <text x={VIEW.x + VIEW.width - 5} y={VIEW.y + VIEW.height - 5} textAnchor="end" fontSize="6" fontFamily="sans-serif" fontWeight="700" fill={scene === "night" ? "#fff3b8" : INK} opacity=".55">
            gedushop.com
          </text>
        </svg>
        <p className="mt-2 text-center text-sm text-plum-700">{t("গেদুর গায়ে চাপ দিলে ও হাসবে!", "Tap Gedu to hear a giggle!")}</p>
      </div>

      <div role="tablist" aria-label={t("কোথায় পরাবেন", "Where to wear it")} className="flex flex-wrap gap-2">
        {SLOTS.map((s) => (
          <button
            key={s.key}
            role="tab"
            aria-selected={s.key === slot}
            onClick={() => {
              playEffect("tap");
              setSlot(s.key);
            }}
            className={`rounded-full px-4 py-2 font-bold ${s.key === slot ? "bg-plum-800 text-white" : "bg-white text-plum-800 ring-2 ring-plum-100"}`}
          >
            {t(s.name, s.en)}
          </button>
        ))}
      </div>

      <div role="tabpanel" className="grid grid-cols-3 gap-2 sm:grid-cols-4">
        {shelf.items.map((item) => {
          const on = wear[slot] === item.id;
          return (
            <button
              key={item.id}
              onClick={() => choose(slot, item.id)}
              aria-pressed={on}
              data-item={item.id}
              className={`toy-press flex flex-col items-center gap-1 rounded-2xl bg-white p-2 text-sm font-bold text-plum-800 ${on ? "ring-4 ring-coral-500" : "ring-2 ring-plum-100"}`}
            >
              <svg viewBox={item.box} aria-hidden className="h-14 w-full">
                {item.art}
              </svg>
              {t(item.name, item.en)}
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <span className="mr-1 font-bold text-plum-800">{t("মুখের ভাব", "Face")}</span>
        {MOODS.map((m) => (
          <button
            key={m.mood}
            onClick={() => {
              playEffect("tap");
              setMood(m.mood);
            }}
            aria-pressed={m.mood === mood}
            aria-label={t(m.name, m.en)}
            className={`size-11 rounded-full bg-white text-2xl ${m.mood === mood ? "ring-4 ring-plum-800" : "ring-2 ring-plum-100"}`}
          >
            <span aria-hidden>{m.icon}</span>
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <span className="mr-1 font-bold text-plum-800">{t("পেছনে", "Backdrop")}</span>
        {SCENES.map((s) => (
          <button
            key={s.id}
            onClick={() => {
              playEffect("tap");
              setScene(s.id);
            }}
            aria-pressed={s.id === scene}
            className={`rounded-full px-3 py-1.5 text-sm font-bold ${s.id === scene ? "ring-4 ring-plum-800" : "ring-2 ring-plum-100"} ${s.id === "night" ? "text-white" : "text-plum-900"}`}
            style={{ backgroundColor: s.color }}
          >
            {t(s.name, s.en)}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap gap-3">
        <button onClick={surprise} className="toy-press flex items-center gap-2 rounded-full bg-sun-300 px-5 py-3 font-bold text-plum-900">
          <Shuffle className="size-5" /> {t("এলোমেলো সাজাই", "Surprise me")}
        </button>
        <button
          onClick={() => {
            playEffect("tap");
            setWear(EMPTY);
            setMood("happy");
          }}
          className="toy-press flex items-center gap-2 rounded-full bg-white px-5 py-3 font-bold text-plum-800"
        >
          <Eraser className="size-5" /> {t("সব খুলে ফেলি", "Take it all off")}
        </button>
        <button onClick={save} className="toy-press flex items-center gap-2 rounded-full bg-mint-300 px-5 py-3 font-bold text-plum-900">
          <Download className="size-5" /> {t("ছবি রাখি", "Save picture")}
        </button>
        {canShare && (
          <button onClick={share} className="toy-press flex items-center gap-2 rounded-full bg-sky-300 px-5 py-3 font-bold text-plum-900">
            <Share2 className="size-5" /> {t("শেয়ার করি", "Share")}
          </button>
        )}
      </div>
    </div>
  );
}
