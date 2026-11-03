"use client";

import Link from "@/components/Link";
import { STICKERS, clearStickers, useStickerBook } from "@/lib/stickers";
import { playEffect } from "@/lib/sound";
import { useT } from "@/lib/i18n";
import { toBanglaDigits } from "@/lib/format";

/** Every sticker the child can win; the ones still to find show as a question mark. */
export default function StickerBook() {
  const t = useT();
  const { owned, today } = useStickerBook();
  const n = (value: number) => t(toBanglaDigits(value), String(value));

  return (
    <div className="space-y-4">
      <div className="rounded-3xl bg-sun-100 p-4 text-plum-900" data-sticker-count={owned.length}>
        <p className="font-heading text-2xl font-bold">
          {t(`${n(owned.length)}টা sticker পেয়েছ, বাকি ${n(STICKERS.length - owned.length)}টা`, `${owned.length} of ${STICKERS.length} stickers found`)}
        </p>
        <p className="mt-1 text-plum-700">
          {today
            ? t(`আজ খেলে ${n(today)}টা sticker পেয়েছে।`, `${today} won today.`)
            : t("যেকোনো খেলা শেষ করলেই একটা sticker পাবে।", "Finish any game to win a sticker.")}
        </p>
      </div>

      <ul className="grid grid-cols-4 gap-2 sm:grid-cols-6">
        {STICKERS.map((s) => {
          const got = owned.includes(s.id);
          return (
            <li
              key={s.id}
              data-sticker={s.id}
              data-owned={got || undefined}
              className={`flex aspect-square flex-col items-center justify-center rounded-2xl text-center ${got ? "bg-white ring-2 ring-sun-300" : "bg-plum-50 ring-2 ring-dashed ring-plum-100"}`}
            >
              <span aria-hidden className={`text-4xl ${got ? "" : "opacity-40 grayscale"}`}>{got ? s.icon : "❔"}</span>
              <span className="mt-1 text-xs font-bold text-plum-800">{got ? t(s.name, s.en) : t("লুকানো", "Hidden")}</span>
            </li>
          );
        })}
      </ul>

      <div className="flex flex-wrap gap-3">
        <Link href="/play" className="toy-press rounded-full bg-coral-500 px-6 py-3 font-bold text-white hover:bg-coral-600">
          {t("খেলে আরও sticker পাই", "Play for more stickers")}
        </Link>
        {owned.length > 0 && (
          <button
            onClick={() => {
              if (!window.confirm(t("সব sticker মুছে নতুন করে শুরু করবেন?", "Remove every sticker and start again?"))) return;
              playEffect("tap");
              clearStickers();
            }}
            className="toy-press rounded-full bg-white px-5 py-3 font-bold text-plum-800"
          >
            {t("খাতা নতুন করে শুরু", "Start a new book")}
          </button>
        )}
      </div>
      <p className="text-sm text-plum-700">{t("Sticker শুধু এই ফোন বা কম্পিউটারে রাখা থাকে, কোনো account লাগে না।", "Stickers stay on this phone or computer only. No account needed.")}</p>
    </div>
  );
}
