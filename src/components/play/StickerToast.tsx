"use client";

import { useEffect, useState } from "react";
import Link from "@/components/Link";
import { onSticker, type Sticker } from "@/lib/stickers";
import { useT } from "@/lib/i18n";

/** Shows the sticker a child just won, with a way to their sticker book. */
export default function StickerToast() {
  const t = useT();
  // The count restarts the pop when two stickers come one after another.
  const [shown, setShown] = useState<{ sticker: Sticker; n: number } | null>(null);
  const sticker = shown?.sticker;

  useEffect(
    () =>
      onSticker((won) => {
        if (won) setShown((s) => ({ sticker: won, n: (s?.n ?? 0) + 1 }));
      }),
    [],
  );
  useEffect(() => {
    if (!shown) return;
    const timer = setTimeout(() => setShown(null), 4000);
    return () => clearTimeout(timer);
  }, [shown]);

  if (!shown || !sticker) return null;
  return (
    <div role="status" className="no-print pointer-events-none fixed inset-x-0 bottom-24 z-50 flex justify-center px-4">
      <Link
        key={shown.n}
        href="/play/stickers"
        data-sticker-toast={sticker.id}
        className="pop-in pointer-events-auto flex items-center gap-3 rounded-full bg-white py-2 pl-2 pr-5 font-bold text-plum-900 shadow-lg ring-2 ring-sun-300"
      >
        <span aria-hidden className="flex size-12 items-center justify-center rounded-full bg-sun-100 text-3xl">{sticker.icon}</span>
        <span>
          <span className="block">{t(`নতুন sticker: ${sticker.name}!`, `New sticker: ${sticker.en}!`)}</span>
          <span className="block text-sm font-semibold text-plum-700">{t("Sticker খাতায় রাখা হলো", "Saved in your sticker book")}</span>
        </span>
      </Link>
    </div>
  );
}
