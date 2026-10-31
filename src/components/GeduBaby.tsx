import type { SVGProps } from "react";

/**
 * Gedu, the shop's baby. "Gedu" is what a little one gets called at home, and
 * the black dot on the forehead is the nojor tika a Bengali baby wears against
 * the evil eye. Inline SVG with CSS motion, so a mood costs no image and no JS.
 */
export type GeduMood = "happy" | "wave" | "sleep" | "wow" | "sad";

const INK = "#2f2749";

function Eyes({ mood }: { mood: GeduMood }) {
  if (mood === "sleep") {
    return (
      <g fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round">
        <path d="M38 54q6 5 12 0" />
        <path d="M70 54q6 5 12 0" />
      </g>
    );
  }
  if (mood === "sad") {
    return (
      <g fill={INK}>
        <circle cx="44" cy="55" r="4.5" />
        <circle cx="76" cy="55" r="4.5" />
        <path d="M36 46l11-3M84 46l-11-3" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
      </g>
    );
  }
  const r = mood === "wow" ? 6.5 : 5;
  return (
    <g className="gedu-blink" fill={INK}>
      <circle cx="44" cy="54" r={r} />
      <circle cx="76" cy="54" r={r} />
      <circle cx="46" cy="52" r="1.6" fill="#fff" />
      <circle cx="78" cy="52" r="1.6" fill="#fff" />
    </g>
  );
}

function Mouth({ mood }: { mood: GeduMood }) {
  switch (mood) {
    case "sleep":
      return <circle cx="60" cy="72" r="2.5" fill="#c9605a" />;
    case "wow":
      return <ellipse cx="60" cy="73" rx="5" ry="6.5" fill="#c9605a" />;
    case "sad":
      return <path d="M52 76q8-7 16 0" fill="none" stroke="#c9605a" strokeWidth="3" strokeLinecap="round" />;
    default:
      return <path d="M49 68q11 13 22 0z" fill="#c9605a" stroke="#c9605a" strokeWidth="2" strokeLinejoin="round" />;
  }
}

export default function GeduBaby({
  mood = "happy",
  className = "",
  ...svgProps
}: { mood?: GeduMood } & SVGProps<SVGSVGElement>) {
  return (
    <svg {...svgProps} viewBox="0 0 120 124" className={className} aria-hidden="true" focusable="false">
      <g className={mood === "sleep" ? "gedu-breathe" : undefined}>
        {/* onesie */}
        <path d="M34 92c0-9 12-14 26-14s26 5 26 14v16c0 9-12 14-26 14s-26-5-26-14z" fill="var(--color-sky-300)" />
        <circle cx="60" cy="96" r="2.2" fill="#fff" />
        <circle cx="60" cy="106" r="2.2" fill="#fff" />
        {/* arms */}
        <ellipse cx="32" cy="98" rx="7" ry="11" transform="rotate(24 32 98)" fill="#f6c9a4" />
        {mood === "wave" ? (
          <g className="gedu-wave">
            <ellipse cx="94" cy="78" rx="7" ry="12" transform="rotate(24 94 78)" fill="#f6c9a4" />
          </g>
        ) : (
          <ellipse cx="88" cy="98" rx="7" ry="11" transform="rotate(-24 88 98)" fill="#f6c9a4" />
        )}
        {/* head */}
        <circle cx="22" cy="56" r="8" fill="#eeb88f" />
        <circle cx="98" cy="56" r="8" fill="#eeb88f" />
        <circle cx="60" cy="50" r="38" fill="#f6c9a4" />
        <circle cx="33" cy="66" r="7.5" fill="var(--color-bubble-300)" opacity=".75" />
        <circle cx="87" cy="66" r="7.5" fill="var(--color-bubble-300)" opacity=".75" />
        {/* hair curl and nojor tika */}
        <path d="M62 13c-1-7-13-10-17-3-3 6 4 11 9 7" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" />
        <circle cx="42" cy="30" r="3.4" fill={INK} />
        <g data-gedu-eyes>
          <Eyes mood={mood} />
        </g>
        <Mouth mood={mood} />
      </g>
    </svg>
  );
}
