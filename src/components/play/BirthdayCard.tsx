"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Download, Share2 } from "lucide-react";
import GeduBaby from "@/components/GeduBaby";
import { playEffect, speak } from "@/lib/sound";
import { useLang, useT } from "@/lib/i18n";
import { canSharePictures, downloadFile, shareFile, svgToPng } from "@/lib/picture";
import { toBanglaDigits } from "@/lib/format";
import { earnSticker } from "@/lib/stickers";

const THEMES = [
  { id: "pink", name: "গোলাপি", en: "Pink", back: "#ffe1ec", ink: "#b8336a", flags: ["#f7a1c4", "#ffd84d", "#7cc4f5"] },
  { id: "blue", name: "নীল", en: "Blue", back: "#d7efff", ink: "#24548f", flags: ["#7cc4f5", "#6fcf8e", "#ffd84d"] },
  { id: "green", name: "সবুজ", en: "Green", back: "#dcf5e3", ink: "#256b3e", flags: ["#6fcf8e", "#f59e42", "#9b7fd4"] },
  { id: "sun", name: "হলুদ", en: "Yellow", back: "#fff3c4", ink: "#8a5a00", flags: ["#ffd84d", "#e4574c", "#7cc4f5"] },
];
const AGES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
// The class sets the site font on screen; a saved picture cannot load web fonts, so it falls back to these.
const FONT = "Nunito, 'Noto Sans Bengali', 'Nirmala UI', sans-serif";
const W = 300;
const H = 420;
// Widest a line of text may run, leaving a margin on both sides of the card.
const FIT = 268;

/** A birthday card with the child's name, age and a cake; blow the candles out, then save or send it. */
export default function BirthdayCard() {
  const t = useT();
  const lang = useLang();
  const [name, setName] = useState("");
  const [age, setAge] = useState(3);
  const [theme, setTheme] = useState(THEMES[0].id);
  const [lit, setLit] = useState(true);
  const svg = useRef<SVGSVGElement>(null);
  const nameText = useRef<SVGTextElement>(null);
  const canShare = useSyncExternalStore(() => () => {}, canSharePictures, () => false);
  const look = THEMES.find((th) => th.id === theme)!;
  const shown = name.trim() || t("সোনামণি", "Little one");
  const candles = Array.from({ length: age }, (_, i) => 150 - ((age - 1) * 11) / 2 + i * 11);

  useEffect(() => {
    // A long name in wide letters would run off the card, so it is squeezed to fit.
    // Set on the element itself so the saved picture keeps it too.
    const el = nameText.current;
    if (!el) return;
    el.removeAttribute("textLength");
    el.removeAttribute("lengthAdjust");
    if (el.getComputedTextLength() > FIT) {
      el.setAttribute("textLength", String(FIT));
      el.setAttribute("lengthAdjust", "spacingAndGlyphs");
    }
  }, [shown]);

  const blow = () => {
    if (lit) {
      playEffect("pop");
      speak("birthday", lang);
    } else playEffect("tap");
    setLit(!lit);
  };

  const picture = async () => {
    if (!svg.current) return null;
    playEffect("tap");
    const file = await svgToPng(svg.current, 900, t("jonmodin-card.png", "birthday-card.png"));
    if (file) earnSticker();
    return file;
  };

  return (
    <div className="grid gap-5 md:grid-cols-2 md:items-start">
      <svg ref={svg} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={t(`${shown}-এর জন্মদিনের card`, `Birthday card for ${shown}`)} className="mx-auto block w-full max-w-sm rounded-3xl shadow-md">
        <rect width={W} height={H} fill={look.back} />
        {/* bunting across the top */}
        <path d="M0 18Q150 56 300 18" fill="none" stroke={look.ink} strokeWidth="1.500" opacity=".5" />
        {Array.from({ length: 9 }, (_, i) => {
          const x = 12 + i * 34;
          const y = 18 + Math.sin((Math.PI * x) / W) * 19;
          return <path key={i} d={`M${x - 11} ${y}h22l-11 20z`} fill={look.flags[i % 3]} />;
        })}
        <text x="150" y="92" textAnchor="middle" fontSize={lang === "en" ? 30 : 34} fontWeight="800" fill={look.ink} fontFamily={FONT} className="font-heading">
          {t("শুভ জন্মদিন", "Happy Birthday")}
        </text>
        <text ref={nameText} x="150" y="132" textAnchor="middle" fontSize={shown.length > 12 ? 22 : 30} fontWeight="800" fill="#2f2749" fontFamily={FONT} className="font-heading" data-card-name>
          {shown}
        </text>
        <text x="150" y="160" textAnchor="middle" fontSize="16" fontWeight="700" fill={look.ink} fontFamily={FONT} className="font-heading">
          {t(`${toBanglaDigits(age)} বছরে পা দিলে!`, `You are ${age} today!`)}
        </text>

        {/* the cake: tap it to blow the candles out */}
        <g onClick={blow} className="cursor-pointer" data-candles={lit ? "lit" : "out"}>
          {candles.map((x) => (
            <g key={x}>
              <rect x={x - 2.500} y="196" width="5" height="22" rx="2" fill={look.flags[1]} stroke="#2f2749" strokeWidth=".8" />
              {lit ? (
                <path className="candle-flame" d={`M${x} 182q6 8 0 13q-6-5 0-13z`} fill="#ff9f1c" />
              ) : (
                <path d={`M${x} 194q-3-6 1-10q-3 6 2 9`} fill="none" stroke="#9b97a8" strokeWidth="1.200" strokeLinecap="round" />
              )}
            </g>
          ))}
          <rect x="88" y="216" width="124" height="34" rx="8" fill="#fff" stroke="#2f2749" strokeWidth="1.500" />
          <path d="M88 228q10 10 20 0t21 0 21 0 21 0 20 0 20 0" fill="none" stroke={look.flags[0]} strokeWidth="5" strokeLinecap="round" />
          <rect data-cake x="76" y="248" width="148" height="40" rx="9" fill={look.flags[0]} stroke="#2f2749" strokeWidth="1.500" />
          {[96, 124, 152, 180, 206].map((x, i) => (
            <circle key={x} cx={x} cy={268} r="3.500" fill={look.flags[(i % 2) + 1]} />
          ))}
          <ellipse cx="150" cy="292" rx="88" ry="7" fill="#2f2749" opacity=".12" />
        </g>
        <GeduBaby mood="wave" x={20} y={300} width={100} height={103} />
        <text x="276" y="360" textAnchor="end" fontSize="15" fontWeight="700" fill="#2f2749" fontFamily={FONT} className="font-heading">
          {t("অনেক অনেক ভালোবাসা", "Lots and lots of love")}
        </text>
        <text x="276" y="382" textAnchor="end" fontSize="15" fontWeight="700" fill="#2f2749" fontFamily={FONT} className="font-heading">
          {t("— গেদু", "— Gedu")}
        </text>
        <text x={W - 8} y={H - 8} textAnchor="end" fontSize="9" fontFamily="sans-serif" fontWeight="700" fill="#2f2749" opacity=".5">
          gedushop.com
        </text>
      </svg>

      <div className="space-y-4">
        <label className="block">
          <span className="mb-1 block font-bold text-plum-800">{t("বাবুর নাম", "Child's name")}</span>
          <input
            value={name}
            onChange={(e) => setName(e.target.value.slice(0, 20))}
            maxLength={20}
            autoComplete="off"
            placeholder={t("যেমন: আয়ান", "For example: Ayaan")}
            className="w-full rounded-2xl border-2 border-plum-100 bg-white px-4 py-3 text-lg text-plum-900 outline-none focus:border-coral-500"
          />
        </label>

        <div>
          <span className="mb-1 block font-bold text-plum-800">{t("বয়স", "Age")}</span>
          <div className="flex flex-wrap gap-2">
            {AGES.map((a) => (
              <button
                key={a}
                onClick={() => {
                  playEffect("tap");
                  setAge(a);
                  setLit(true);
                }}
                aria-pressed={a === age}
                className={`size-11 rounded-full font-bold ${a === age ? "bg-plum-800 text-white" : "bg-white text-plum-800 ring-2 ring-plum-100"}`}
              >
                {t(toBanglaDigits(a), String(a))}
              </button>
            ))}
          </div>
        </div>

        <div>
          <span className="mb-1 block font-bold text-plum-800">{t("রং", "Colour")}</span>
          <div className="flex flex-wrap gap-2">
            {THEMES.map((th) => (
              <button
                key={th.id}
                onClick={() => {
                  playEffect("tap");
                  setTheme(th.id);
                }}
                aria-pressed={th.id === theme}
                className={`rounded-full px-4 py-2 font-bold text-plum-900 ${th.id === theme ? "ring-4 ring-plum-800" : "ring-2 ring-plum-100"}`}
                style={{ backgroundColor: th.back }}
              >
                {t(th.name, th.en)}
              </button>
            ))}
          </div>
        </div>

        <p className="text-plum-700">{t("কেকে চাপ দিলে মোমবাতি নিভে যাবে, আবার চাপ দিলে জ্বলবে।", "Tap the cake to blow the candles out, and again to light them.")}</p>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={async () => {
              const file = await picture();
              if (file) downloadFile(file);
            }}
            className="toy-press flex items-center gap-2 rounded-full bg-mint-300 px-5 py-3 font-bold text-plum-900"
          >
            <Download className="size-5" /> {t("card রাখি", "Save the card")}
          </button>
          {canShare && (
            <button
              onClick={async () => {
                const file = await picture();
                if (file) await shareFile(file, t(`শুভ জন্মদিন, ${shown}!`, `Happy birthday, ${shown}!`), "gedushop.com/play/birthday-card/");
              }}
              className="toy-press flex items-center gap-2 rounded-full bg-sky-300 px-5 py-3 font-bold text-plum-900"
            >
              <Share2 className="size-5" /> {t("পাঠিয়ে দিই", "Send it")}
            </button>
          )}
        </div>
        <p className="text-sm text-plum-700">{t("নামটা শুধু এই card-এ বসে, কোথাও পাঠানো বা রাখা হয় না।", "The name only goes on this card. It is not sent or stored anywhere.")}</p>
      </div>
    </div>
  );
}
