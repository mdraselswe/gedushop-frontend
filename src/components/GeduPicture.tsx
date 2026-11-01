import type { GeduMood } from "./GeduBaby";

/** Gedu as a small image file, so a page carries no extra markup for it. See scripts/generate-gedu.tsx. */
export default function GeduPicture({ mood = "happy", className }: { mood?: GeduMood; className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element -- an SVG needs no resizing, and next/image adds script
  return <img src={`/gedu/${mood}.svg`} alt="" width={120} height={124} loading="lazy" decoding="async" className={className} />;
}
