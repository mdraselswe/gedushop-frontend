"use client";

import { useEffect } from "react";
import Link from "@/components/Link";
import GeduPicture from "@/components/GeduPicture";
import { playEffect, speak } from "@/lib/sound";
import { useLang, useT } from "@/lib/i18n";
import { earnSticker } from "@/lib/stickers";

/** End of a round: Gedu cheers, the game can restart, and the shop is one soft step away. */
export default function PlayWin({ message, onAgain }: { message: string; onAgain: () => void }) {
  const t = useT();
  const lang = useLang();
  // The context and audio element were already unlocked by the game's earlier taps.
  useEffect(() => {
    playEffect("win");
    speak("win", lang);
    earnSticker();
    // Once per round, in the language the round ended in.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div role="status" className="pop-in flex flex-col items-center gap-2 rounded-blob bg-sun-100 p-6 text-center">
      <GeduPicture mood="wow" className="size-28" />
      <p className="font-heading text-2xl font-bold text-plum-900">{message}</p>
      <div className="mt-2 flex flex-wrap justify-center gap-3">
        <button onClick={onAgain} className="toy-press rounded-full bg-coral-500 px-6 py-3 font-bold text-white hover:bg-coral-600">
          {t("আবার খেলি", "Play again")}
        </button>
        <Link href="/category/toys" className="toy-press rounded-full bg-white px-6 py-3 font-bold text-plum-800">
          {t("খেলনা দেখুন", "See toys")}
        </Link>
      </div>
    </div>
  );
}
