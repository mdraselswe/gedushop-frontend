"use client";

import { useEffect, useState } from "react";
import GeduBaby from "@/components/GeduBaby";
import { playEffect, speak } from "@/lib/sound";
import { useLang, useT } from "@/lib/i18n";
import { toBanglaDigits } from "@/lib/format";
import PlayWin from "./PlayWin";

// Made for the youngest players: nothing can go wrong. An empty spot hides a
// friendly animal instead, so every tap gets a surprise.
const SPOTS = [
  { icon: "🌳", name: "গাছের পেছনে", en: "Behind the tree" },
  { icon: "🧺", name: "ঝুড়ির ভেতরে", en: "In the basket" },
  { icon: "🛋️", name: "সোফার পেছনে", en: "Behind the sofa" },
];
const FRIENDS = [
  { icon: "🐸", say: "ঘ্যাঙর!", en: "Ribbit!" },
  { icon: "🐱", say: "মিয়াও!", en: "Meow!" },
  { icon: "🐥", say: "চিঁ চিঁ!", en: "Cheep!" },
  { icon: "🐶", say: "ঘেউ!", en: "Woof!" },
];
const ROUNDS = 3;

const random = (n: number) => Math.floor(Math.random() * n);

export default function PeekabooGame() {
  const t = useT();
  const lang = useLang();
  // Picked on the first tap, so the server and the browser draw the same page.
  const [hiding, setHiding] = useState<number | null>(null);
  const [open, setOpen] = useState<number[]>([]);
  const [friend, setFriend] = useState(0);
  const [found, setFound] = useState(0);
  const caught = hiding !== null && open.includes(hiding);

  useEffect(() => {
    if (!caught) return;
    // Gedu runs off to hide again after a moment, or the round ends after the last find.
    const timer = setTimeout(() => {
      setOpen([]);
      setHiding(null);
    }, 1800);
    return () => clearTimeout(timer);
  }, [caught]);

  const look = (spot: number) => {
    if (caught || open.includes(spot)) return;
    const where = hiding ?? random(SPOTS.length);
    setHiding(where);
    setOpen([...open, spot]);
    if (spot === where) {
      playEffect("boing");
      speak(found % 2 ? "peek-1" : "peek-0", lang);
      setFound(found + 1);
    } else {
      playEffect("pop");
      setFriend(random(FRIENDS.length));
    }
  };

  if (found >= ROUNDS && !caught) {
    return (
      <PlayWin
        message={t("গেদুকে ৩ বার খুঁজে পেয়েছ!", "You found Gedu 3 times!")}
        onAgain={() => {
          setFound(0);
          setOpen([]);
          setHiding(null);
        }}
      />
    );
  }

  return (
    <div className="space-y-4">
      <p className="text-center font-heading text-2xl font-bold text-plum-900" data-found={found}>
        {caught ? t("টুকি! পেয়ে গেছ!", "Peekaboo! Found me!") : t("গেদু কোথায় লুকাল?", "Where is Gedu hiding?")}
      </p>
      <div className="grid grid-cols-3 gap-3">
        {SPOTS.map((spot, i) => {
          const opened = open.includes(i);
          const gedu = opened && i === hiding;
          const pal = FRIENDS[friend];
          return (
            <button
              key={spot.icon}
              onClick={() => look(i)}
              data-spot={i}
              data-gedu={gedu || undefined}
              aria-label={t(spot.name, spot.en)}
              className="toy-press relative flex aspect-[3/4] flex-col items-center justify-end overflow-hidden rounded-3xl bg-sky-100 p-2"
            >
              {opened && (
                <span key={`${i}${found}`} className="pop-in absolute inset-x-0 top-3 flex flex-col items-center">
                  {gedu ? (
                    // Drawn inline: an image file would still be loading at the very moment Gedu should appear.
                    <GeduBaby mood="wow" className="size-24 sm:size-32" />
                  ) : (
                    <>
                      <span aria-hidden className="text-5xl sm:text-6xl">{pal.icon}</span>
                      <span className="mt-1 rounded-full bg-white px-2 font-bold text-plum-800">{t(pal.say, pal.en)}</span>
                    </>
                  )}
                </span>
              )}
              <span aria-hidden className={`relative text-7xl transition-transform duration-300 sm:text-8xl ${opened ? "translate-x-1/3 rotate-6" : ""}`}>
                {spot.icon}
              </span>
            </button>
          );
        })}
      </div>
      <p className="text-center text-plum-700">{t(`${toBanglaDigits(found)} / ${toBanglaDigits(ROUNDS)} বার পেয়েছ`, `Found ${found} of ${ROUNDS}`)}</p>
    </div>
  );
}
