"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import type { gsap as GsapType } from "gsap";
import GeduBaby, { type GeduMood } from "./GeduBaby";
import { useLang, useT } from "@/lib/i18n";
import { playEffect, speak } from "@/lib/sound";

const GSAP_DELAY_MS = 3000;

// Each line has a recorded clip, /audio/{bn,en}/gedu-{index}.mp3.
const LINES = [
  ["হ্যালো! আমি গেদু।", "Hi! I'm Gedu."],
  ["আমার সাথে খেলবে?", "Will you play with me?"],
  ["হি হি, কাতুকুতু লাগে!", "Hee hee, that tickles!"],
  ["চলো, খেলনা দেখি!", "Let's look at toys!"],
] as const;
const SPEECH_MS = 2600;

const CLOUDS = [
  { x: 40, y: 50, scale: 1 },
  { x: 300, y: 30, scale: 0.75 },
];

/**
 * The nursery at the top of the home page.
 *
 * The drawing is complete without JavaScript, so it paints straight away and
 * nothing shifts. GSAP arrives once the page is idle (or on the first tap) and
 * only ever moves things from where they already are. People who ask for reduced
 * motion never download it; tapping still gets Gedu's reply.
 */
export default function HeroScene() {
  const t = useT();
  const lang = useLang();
  const root = useRef<HTMLDivElement>(null);
  const gsapRef = useRef<typeof GsapType | null>(null);
  const loadGsap = useRef<() => void>(() => {});
  const giggle = useRef(0);
  const resetTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const [mood, setMood] = useState<GeduMood>("wave");
  const [speech, setSpeech] = useState<string | null>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    let started = false;
    let cleanup = () => {};

    const start = async () => {
      if (started) return;
      started = true;
      const { gsap } = await import("gsap");
      if (cancelled) return;
      gsapRef.current = gsap;
      // Slow drift and short hops: 30 frames look the same and cost half on a phone.
      gsap.ticker.fps(30);

      const ctx = gsap.context(() => {
        gsap.to("[data-cloud]", {
          x: "+=26",
          duration: 7,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
          stagger: 1.5,
        });
        // The one orchestrated moment: everything hops to say hello.
        gsap.to("[data-toy]", {
          y: -18,
          duration: 0.28,
          ease: "power2.out",
          yoyo: true,
          repeat: 1,
          stagger: 0.09,
        });
      }, el);

      // Gedu watches the pointer, where there is one.
      let removePointer = () => {};
      const eyes = el.querySelector("[data-gedu-eyes]");
      if (eyes && window.matchMedia("(hover: hover)").matches) {
        const toX = gsap.quickTo(eyes, "x", { duration: 0.3, ease: "power2.out" });
        const toY = gsap.quickTo(eyes, "y", { duration: 0.3, ease: "power2.out" });
        const onMove = (e: PointerEvent) => {
          const box = eyes.getBoundingClientRect();
          toX(gsap.utils.clamp(-3, 3, (e.clientX - (box.left + box.width / 2)) / 60));
          toY(gsap.utils.clamp(-2.5, 2.5, (e.clientY - (box.top + box.height / 2)) / 60));
        };
        window.addEventListener("pointermove", onMove, { passive: true });
        removePointer = () => window.removeEventListener("pointermove", onMove);
      }

      // Nothing runs while the hero is scrolled away.
      const clouds = gsap.getTweensOf(el.querySelectorAll("[data-cloud]"));
      const io = new IntersectionObserver(([entry]) => {
        clouds.forEach((t) => (entry.isIntersecting ? t.play() : t.pause()));
      });
      io.observe(el);

      cleanup = () => {
        removePointer();
        io.disconnect();
        ctx.revert();
      };
    };
    loadGsap.current = () => void start();

    // Well after load, so hydration on a slow phone never competes with it.
    let delay: ReturnType<typeof setTimeout> | undefined;
    const idle = () => {
      delay = setTimeout(() => {
        if ("requestIdleCallback" in window) window.requestIdleCallback(() => void start(), { timeout: 2000 });
        else void start();
      }, GSAP_DELAY_MS);
    };
    if (document.readyState === "complete") idle();
    else window.addEventListener("load", idle, { once: true });

    return () => {
      cancelled = true;
      window.removeEventListener("load", idle);
      clearTimeout(delay);
      clearTimeout(resetTimer.current);
      cleanup();
    };
  }, []);

  const onTap = (e: MouseEvent<HTMLDivElement>) => {
    loadGsap.current();
    const gsap = gsapRef.current;
    const target = e.target as Element;

    const toy = target.closest("[data-toy]");
    if (toy) {
      const letter = toy.getAttribute("data-letter-clip");
      if (letter) speak(letter);
      else playEffect("pop");
      gsap?.fromTo(toy, { y: 0, rotation: 0 }, {
        y: -46,
        rotation: 360,
        svgOrigin: toy.getAttribute("data-toy") ?? undefined,
        duration: 0.7,
        ease: "power2.out",
        yoyo: true,
        repeat: 1,
        repeatDelay: 0,
        onComplete: () => void gsap.set(toy, { clearProps: "transform" }),
      });
      return;
    }

    const baby = target.closest("[data-baby]");
    if (!baby) return;
    gsap?.fromTo(baby, { scaleY: 0.86, scaleX: 1.08 }, {
      scaleY: 1,
      scaleX: 1,
      svgOrigin: "285 310",
      duration: 0.7,
      ease: "elastic.out(1, 0.4)",
    });
    setMood("wow");
    const line = giggle.current++ % LINES.length;
    setSpeech(t(LINES[line][0], LINES[line][1]));
    speak(`gedu-${line}`, lang);
    clearTimeout(resetTimer.current);
    resetTimer.current = setTimeout(() => {
      setMood("wave");
      setSpeech(null);
    }, SPEECH_MS);
  };

  return (
    <div ref={root} onClick={onTap} data-hero-scene className="relative select-none" aria-hidden="true">
      {speech && (
        <span
          data-gedu-speech
          className="pop-in absolute left-[58%] top-[6%] z-10 rounded-2xl rounded-bl-sm bg-white px-3 py-1 font-heading text-base font-semibold text-plum-800 sm:text-lg"
        >
          {speech}
        </span>
      )}
      <svg viewBox="0 0 560 330" className="block h-auto w-full" focusable="false">
        <circle cx="478" cy="74" r="44" fill="var(--color-sun-300)" />
        {CLOUDS.map(({ x, y, scale }) => (
          <g key={x} transform={`translate(${x} ${y}) scale(${scale})`}>
            <g data-cloud fill="#fff">
              <ellipse cx="50" cy="30" rx="50" ry="20" />
              <circle cx="32" cy="20" r="18" />
              <circle cx="62" cy="14" r="23" />
            </g>
          </g>
        ))}

        {/* Hills rise from the bottom corner, so wide screens show no hard edge. */}
        <path d="M0 330Q120 214 300 250T560 226V330Z" fill="var(--color-mint-100)" />
        <path d="M0 330Q140 256 330 288T560 270V330Z" fill="var(--color-mint-300)" />
        <ellipse cx="285" cy="302" rx="124" ry="20" fill="var(--color-bubble-300)" />

        {/* Alphabet blocks: the first toys a Bengali child learns from. */}
        <g fontFamily="var(--font-heading)" fontWeight="700" fontSize="30" textAnchor="middle" className="cursor-pointer">
          <g data-toy="66 300" data-letter-clip="name-0">
            <rect x="34" y="256" width="58" height="58" rx="11" fill="var(--color-sky-500)" />
            <text x="63" y="296" fill="#fff">অ</text>
          </g>
          <g data-toy="124 300" data-letter-clip="name-1">
            <rect x="96" y="256" width="58" height="58" rx="11" fill="var(--color-bubble-500)" />
            <text x="125" y="296" fill="#fff">আ</text>
          </g>
          <g data-toy="95 228" data-letter-clip="name-8">
            <rect x="66" y="198" width="58" height="58" rx="11" fill="var(--color-sun-500)" />
            <text x="95" y="238" fill="var(--color-plum-900)">ক</text>
          </g>
        </g>

        <g data-toy="465 280" className="cursor-pointer">
          <circle cx="465" cy="280" r="33" fill="var(--color-coral-500)" />
          <path d="M432 280a33 33 0 0 1 66 0z" fill="#fff" />
          <circle cx="465" cy="280" r="9" fill="var(--color-sun-300)" />
        </g>

        <g data-toy="385 288" className="cursor-pointer">
          <ellipse cx="385" cy="296" rx="27" ry="19" fill="var(--color-sun-300)" />
          <circle cx="404" cy="270" r="15" fill="var(--color-sun-300)" />
          <path d="M416 266l15 5-15 6z" fill="var(--color-coral-500)" />
          <circle cx="408" cy="266" r="2.4" fill="var(--color-plum-900)" />
        </g>

        <g data-baby className="cursor-pointer">
          <GeduBaby mood={mood} x={178} y={92} width={214} height={221} />
        </g>
      </svg>
    </div>
  );
}
