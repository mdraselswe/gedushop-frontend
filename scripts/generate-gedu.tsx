// Writes Gedu's drawing to public/gedu/<mood>.svg, motion included. Pages show these files,
// which adds no markup or hydration work; only the hero draws Gedu inline, to animate it.
// Run after changing src/components/GeduBaby.tsx:  npx -y tsx scripts/generate-gedu.tsx
import { mkdirSync, writeFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import GeduBaby, { type GeduMood } from "../src/components/GeduBaby";

const MOTION = `@keyframes b{0%,94%,100%{transform:scaleY(1)}97%{transform:scaleY(.1)}}@keyframes w{0%,100%{transform:rotate(0)}50%{transform:rotate(14deg)}}@keyframes r{0%,100%{transform:scale(1)}50%{transform:scale(1.025)}}@media (prefers-reduced-motion:no-preference){.gedu-blink{transform-origin:60px 59px;animation:b 5s infinite}.gedu-wave{transform-origin:84px 92px;animation:w .9s ease-in-out infinite}.gedu-breathe{transform-origin:60px 120px;animation:r 4s ease-in-out infinite}}`;

mkdirSync("public/gedu", { recursive: true });
for (const mood of ["happy", "wave", "sleep", "wow", "sad"] satisfies GeduMood[]) {
  const svg = renderToStaticMarkup(<GeduBaby mood={mood} />)
    .replace("<svg ", '<svg xmlns="http://www.w3.org/2000/svg" ')
    .replace(' aria-hidden="true" focusable="false"', "")
    .replace("<defs>", `<style>${MOTION}</style><defs>`);
  writeFileSync(`public/gedu/${mood}.svg`, svg);
  console.log(mood, svg.length);
}
