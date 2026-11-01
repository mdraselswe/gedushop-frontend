"use client";

import { Volume2, VolumeX } from "lucide-react";
import { playEffect, setSoundMuted, useSoundMuted } from "@/lib/sound";
import { useT } from "@/lib/i18n";

export default function SoundToggle() {
  const muted = useSoundMuted();
  const t = useT();
  const Icon = muted ? VolumeX : Volume2;
  return (
    <button
      type="button"
      onClick={() => {
        setSoundMuted(!muted);
        if (muted) playEffect("right");
      }}
      aria-pressed={!muted}
      className="no-print toy-press flex shrink-0 items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-plum-800 ring-1 ring-plum-100"
    >
      <Icon className="size-5" strokeWidth={2.25} />
      {muted ? t("শব্দ বন্ধ", "Sound off") : t("শব্দ চালু", "Sound on")}
    </button>
  );
}
