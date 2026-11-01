import { useId, type SVGProps } from "react";

/**
 * Gedu, the shop's baby. "Gedu" is what a little one gets called at home. Inline
 * SVG with CSS motion, so a mood costs no image and no JS. Soft gradients give the
 * face its depth; ids come from useId because a page shows several Gedus and some
 * of them sit in hidden containers.
 */
export type GeduMood = "happy" | "wave" | "sleep" | "wow" | "sad";

const LIP = "#d4666a";
const SHADE = "#d98f6e";
const LIMB = "#f8cdac";

function Eye({ cx, cy, r, iris }: { cx: number; cy: number; r: number; iris: string }) {
  return (
    <>
      <circle cx={cx} cy={cy} r={r} fill={iris} />
      <circle cx={cx} cy={cy + 0.4} r={r * 0.62} fill="#1c110d" />
      <circle cx={cx + r * 0.34} cy={cy - r * 0.38} r={r * 0.34} fill="#fff" />
      <circle cx={cx - r * 0.36} cy={cy + r * 0.4} r={r * 0.15} fill="#fff" opacity=".85" />
    </>
  );
}

/** An upper lid for one eye; side -1 is the left eye, and its corner lifts outward. */
function lid(cx: number, cy: number, r: number, side: 1 | -1) {
  const outer = cx + side * (r + 0.8);
  return `M${outer} ${cy + 0.5}A${r + 1} ${r + 1} 0 0 ${side === 1 ? 0 : 1} ${cx - side * (r + 0.4)} ${cy - 1.500}M${outer} ${cy + 0.5}l${side * 2} -1.700`;
}

function Eyes({ mood, iris }: { mood: GeduMood; iris: string }) {
  if (mood === "sleep") {
    return (
      <g fill="none" stroke="#3d2a22" strokeWidth="1.700" strokeLinecap="round">
        <path d="M36 59q7 5 14 0M37 61l-1.500 1.500M43 62.500v2M49 61l1.500 1.500" />
        <path d="M70 59q7 5 14 0M71 61l-1.500 1.500M77 62.500v2M83 61l1.500 1.500" />
      </g>
    );
  }
  const r = mood === "wow" ? 8.500 : 7.500;
  return (
    <g className={mood === "sad" ? undefined : "gedu-blink"}>
      <Eye cx={43} cy={59} r={r} iris={iris} />
      <Eye cx={77} cy={59} r={r} iris={iris} />
      <path d={`${lid(43, 59, r, -1)}${lid(77, 59, r, 1)}`} fill="none" stroke="#3d2a22" strokeWidth="1.500" strokeLinecap="round" />
    </g>
  );
}

function Brows({ mood }: { mood: GeduMood }) {
  if (mood === "sleep") return null;
  const d = mood === "sad" ? "M36 47q5-3 10-3.500M84 47q-5-3-10-3.500" : "M36 46.500q6-3 11-1.500M84 46.500q-6-3-11-1.500";
  return <path d={d} fill="none" stroke="#8b6249" strokeWidth="1.300" strokeLinecap="round" opacity=".6" />;
}

function Mouth({ mood }: { mood: GeduMood }) {
  switch (mood) {
    case "sleep":
      return <path d="M57 75.500q3 2 6 0" fill="none" stroke={LIP} strokeWidth="1.600" strokeLinecap="round" />;
    case "wow":
      return <ellipse cx="60" cy="76" rx="3.600" ry="4.400" fill="#9c3f47" stroke={LIP} strokeWidth="1.200" />;
    case "sad":
      return <path d="M54.500 78q5.500-4 11 0" fill="none" stroke={LIP} strokeWidth="1.800" strokeLinecap="round" />;
    default:
      return (
        <>
          <path d="M53.500 73.500q6.500 1.500 13 0q-1 6.500-6.500 6.500t-6.500-6.500z" fill="#9c3f47" stroke={LIP} strokeWidth="1.100" strokeLinejoin="round" />
          <path d="M56.500 78q3.500-2 7 0q-1.500 1.800-3.500 1.800t-3.500-1.800z" fill="#ef8f94" />
        </>
      );
  }
}

/** A chubby open hand: short round fingers, a thumb, and a dimple on the palm. */
function Hand({ x, y, turn = 0 }: { x: number; y: number; turn?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn})`}>
      <path d="M-3.300-3.500l-1.300-4.300M-1.100-4l-.5-5M1.200-4l.4-5M3.400-3.500l1.300-4.200M4.200 1l3.800-2" fill="none" stroke={LIMB} strokeWidth="2.900" strokeLinecap="round" />
      <ellipse rx="5.400" ry="5.800" fill={LIMB} />
      <path d="M-1.800 1.500q1.800 1.200 3.600 0" fill="none" stroke={SHADE} strokeWidth=".800" strokeLinecap="round" opacity=".6" />
    </g>
  );
}

export default function GeduBaby({
  mood = "happy",
  className = "",
  ...svgProps
}: { mood?: GeduMood } & SVGProps<SVGSVGElement>) {
  const id = useId();
  const skin = `url(#${id}s)`;
  const cloth = `url(#${id}c)`;
  const blush = `url(#${id}b)`;
  const iris = `url(#${id}i)`;
  const hair = `url(#${id}h)`;

  return (
    <svg {...svgProps} viewBox="0 0 120 124" overflow="visible" className={className} aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id={`${id}s`} cx=".42" cy=".34" r=".78">
          <stop offset="0" stopColor="#ffe6d2" />
          <stop offset=".6" stopColor="#f9cba9" />
          <stop offset="1" stopColor="#e9a583" />
        </radialGradient>
        <linearGradient id={`${id}c`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff3b8" />
          <stop offset="1" stopColor="#ffd25f" />
        </linearGradient>
        <radialGradient id={`${id}b`}>
          <stop offset="0" stopColor="#ff7d8f" stopOpacity=".6" />
          <stop offset="1" stopColor="#ff7d8f" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}i`} cy=".72" r=".75">
          <stop offset="0" stopColor="#a56c3f" />
          <stop offset="1" stopColor="#3f2416" />
        </radialGradient>
        <linearGradient id={`${id}h`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5b3a2a" />
          <stop offset="1" stopColor="#3a241a" />
        </linearGradient>
      </defs>
      <g className={mood === "sleep" ? "gedu-breathe" : undefined}>
        {/* legs tucked out in front, so Gedu reads as sitting */}
        <path d="M46 112q-8 3-14 1M74 112q8 3 14 1" fill="none" stroke={LIMB} strokeWidth="10" strokeLinecap="round" />
        <ellipse cx="28" cy="113" rx="5.500" ry="6.500" fill={LIMB} />
        <ellipse cx="92" cy="113" rx="5.500" ry="6.500" fill={LIMB} />
        {/* round tummy in a soft romper */}
        <path d="M60 82c-14 0-23 6-24 17-1 13 10 22 24 22s25-9 24-22c-1-11-10-17-24-17z" fill={cloth} />
        <ellipse cx="60" cy="87" rx="14" ry="4" fill="#d98f6e" opacity=".35" />
        <circle cx="60" cy="99" r="1.500" fill="#e8a93a" />
        <circle cx="60" cy="107" r="1.500" fill="#e8a93a" />
        {/* left arm rests on the tummy side */}
        <path d="M39 93q-8 4-11 9" fill="none" stroke={LIMB} strokeWidth="8.500" strokeLinecap="round" />
        <Hand x={25} y={106} turn={200} />
        {mood !== "wave" && (
          <>
            <path d="M81 93q8 4 11 9" fill="none" stroke={LIMB} strokeWidth="8.500" strokeLinecap="round" />
            <Hand x={95} y={106} turn={160} />
          </>
        )}
        {/* ears */}
        <circle cx="20" cy="60" r="7.500" fill={skin} />
        <circle cx="100" cy="60" r="7.500" fill={skin} />
        <path d="M18 56q4 3.500 2 8M102 56q-4 3.500-2 8" fill="none" stroke={SHADE} strokeWidth="1.200" strokeLinecap="round" />
        {/* big round head; the fullness sits low in the cheeks, as on a real baby */}
        <path d="M60 13c24 0 39 18 39 41 0 21-17 34-39 34S21 75 21 54c0-23 15-41 39-41z" fill={skin} />
        <ellipse cx="34" cy="71" rx="8" ry="6" fill={blush} />
        <ellipse cx="86" cy="71" rx="8" ry="6" fill={blush} />
        {/* soft side-swept hair: wide smooth locks and a small tuft */}
        <path d="M21 52C17 25 37 8 60 8c24 0 43 18 39 44-3-9-8-16-16-20-3 6-11 9-19 8 4-2 5-5 4-9-8 8-21 11-30 7 3-1 4-3 4-5-9 4-17 10-21 19z" fill={hair} />
        <path d="M34 22q12-9 28-9" fill="none" stroke="#fff" strokeWidth="2.600" strokeLinecap="round" opacity=".16" />
        <path d="M60 9c-2-6 2-9 6-7M60 9c-3-4-6-4-9-2" fill="none" stroke="#4a2e21" strokeWidth="2.200" strokeLinecap="round" />
        <Brows mood={mood} />
        <g data-gedu-eyes>
          <Eyes mood={mood} iris={iris} />
        </g>
        {/* button nose: a highlight and a soft shadow */}
        <ellipse cx="60" cy="68.500" rx="2.400" ry="1.700" fill="#f0b08f" />
        <ellipse cx="59.400" cy="67.900" rx=".900" ry=".500" fill="#fff" opacity=".7" />
        <Mouth mood={mood} />
        {/* the waving arm comes last so the hand stays in front of the head */}
        {mood === "wave" && (
          <g className="gedu-wave">
            <path d="M81 93q12 0 22-11" fill="none" stroke={LIMB} strokeWidth="8.500" strokeLinecap="round" />
            <Hand x={106} y={75} turn={15} />
          </g>
        )}
      </g>
    </svg>
  );
}
