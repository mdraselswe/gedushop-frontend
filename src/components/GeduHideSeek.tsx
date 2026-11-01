"use client";

import { useState } from "react";
import { ToyBrick, Gift, Package, type LucideIcon } from "lucide-react";
import GeduPicture from "./GeduPicture";
import { useLang, useT } from "@/lib/i18n";
import { playEffect, speak } from "@/lib/sound";

const BOXES: { Icon: LucideIcon; colour: string; bn: string; en: string }[] = [
  { Icon: Gift, colour: "bg-coral-100 text-coral-600", bn: "গিফট বক্স", en: "gift box" },
  { Icon: Package, colour: "bg-sun-300 text-plum-700", bn: "হলুদ বাক্স", en: "yellow box" },
  { Icon: ToyBrick, colour: "bg-mint-100 text-mint-500", bn: "খেলনার বাক্স", en: "toy box" },
];

const randomBox = () => Math.floor(Math.random() * BOXES.length);

/** The 404's small game: Gedu hid the missing page and is hiding too. Find Gedu in a box. */
export default function GeduHideSeek() {
  const t = useT();
  const lang = useLang();
  // Picked on the first tap, so the server and the browser render the same page.
  const [hiding, setHiding] = useState<number | null>(null);
  const [opened, setOpened] = useState<number[]>([]);
  const found = hiding !== null && opened.includes(hiding);

  const open = (box: number) => {
    if (found || opened.includes(box)) return;
    const spot = hiding ?? randomBox();
    setHiding(spot);
    setOpened([...opened, box]);
    if (box === spot) speak("gedu-2", lang);
    else playEffect("wrong");
  };
  const again = () => {
    setHiding(null);
    setOpened([]);
    playEffect("tap");
  };

  return (
    <div className="w-full">
      <p aria-live="polite" className="min-h-6 font-heading text-base font-bold text-plum-700">
        {found
          ? t("পেয়ে গেছ! খুব ভালো!", "You found Gedu! Well done!")
          : opened.length
            ? t("এখানে নেই! আরেকটা দেখো।", "Not in there! Try another.")
            : t("গেদু কোন বাক্সে লুকিয়েছে?", "Which box is Gedu hiding in?")}
      </p>
      <div className="mt-4 grid grid-cols-3 gap-3">
        {BOXES.map(({ Icon, colour, bn, en }, box) => {
          const isOpen = opened.includes(box);
          const holdsGedu = isOpen && box === hiding;
          return (
            <button
              key={en}
              type="button"
              onClick={() => open(box)}
              disabled={isOpen || found}
              aria-label={holdsGedu ? t("এই বাক্সে গেদু", "Gedu is in this box") : isOpen ? t(`${bn}: খালি`, `${en}: empty`) : t(`${bn} খুলুন`, `Open the ${en}`)}
              className={`flex aspect-square items-center justify-center rounded-3xl transition-transform enabled:hover:-translate-y-1 enabled:active:scale-95 ${isOpen && !holdsGedu ? "bg-plum-50 text-plum-200" : colour}`}
            >
              {holdsGedu ? <GeduPicture mood="wave" className="pop-in size-4/5" /> : <Icon className="size-1/2" strokeWidth={1.75} />}
            </button>
          );
        })}
      </div>
      {found && (
        <button type="button" onClick={again} className="mt-4 rounded-full px-4 py-2 text-sm font-extrabold text-coral-600 hover:bg-coral-50">
          {t("আবার লুকোচুরি", "Play again")}
        </button>
      )}
    </div>
  );
}
