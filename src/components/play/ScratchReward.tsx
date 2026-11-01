"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { apiFetch, GEDU_API } from "@/lib/api";
import GeduPicture from "@/components/GeduPicture";
import { useT } from "@/lib/i18n";

const STORAGE_KEY = "gedu_reward_code";

function storedCode(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

/**
 * A scratch card holding a real coupon. The shop issues the code, one per visitor
 * per day, and enforces its limits at checkout, so nothing here can be forged.
 * Without the rewards plugin the status call fails and the card stays hidden.
 */
export default function ScratchReward() {
  const t = useT();
  const [enabled, setEnabled] = useState(false);
  const [code, setCode] = useState<string | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null);
  const scratched = useRef(0);

  useEffect(() => {
    apiFetch(`${GEDU_API}/reward/status`, undefined, 1)
      .then((r) => (r.ok ? r.json() : null))
      .then((data: { enabled?: boolean } | null) => {
        if (!data?.enabled) return;
        const saved = storedCode();
        if (saved) {
          setCode(saved);
          setRevealed(true);
        }
        setEnabled(true);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (!code || revealed || !canvas.current) return;
    const ctx = canvas.current.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = "#9b7fd4";
    ctx.fillRect(0, 0, canvas.current.width, canvas.current.height);
    ctx.globalCompositeOperation = "destination-out";
  }, [code, revealed]);

  const claim = async () => {
    setBusy(true);
    setError("");
    try {
      const res = await apiFetch(`${GEDU_API}/reward/claim`, { method: "POST" });
      const data: { code?: string } = await res.json().catch(() => ({}));
      if (res.ok && data.code) {
        try {
          localStorage.setItem(STORAGE_KEY, data.code);
        } catch {}
        setCode(data.code);
      } else {
        setError(res.status === 429 ? t("আজকের কার্ড নেওয়া হয়ে গেছে। কাল আবার আসুন!", "Today's card is taken. Come back tomorrow!") : t("এখন কার্ডটি খোলা যাচ্ছে না। একটু পরে চেষ্টা করুন।", "The card can't open right now. Try again soon."));
      }
    } catch {
      setError(t("এখন কার্ডটি খোলা যাচ্ছে না। একটু পরে চেষ্টা করুন।", "The card can't open right now. Try again soon."));
    } finally {
      setBusy(false);
    }
  };

  const scratch = (e: PointerEvent<HTMLCanvasElement>) => {
    if (e.buttons === 0 && e.pointerType === "mouse") return;
    const el = e.currentTarget;
    const box = el.getBoundingClientRect();
    const ctx = el.getContext("2d");
    if (!ctx) return;
    ctx.beginPath();
    ctx.arc(((e.clientX - box.left) / box.width) * el.width, ((e.clientY - box.top) / box.height) * el.height, 22, 0, Math.PI * 2);
    ctx.fill();
    if (++scratched.current > 25) setRevealed(true);
  };

  if (!enabled) return null;

  return (
    <section className="flex flex-col items-center gap-3 rounded-blob bg-bubble-100 p-5 text-center sm:flex-row sm:text-left">
      <GeduPicture mood="wow" className="size-24 shrink-0" />
      <div className="min-w-0 flex-1 space-y-2">
        <h2 className="font-heading text-2xl font-bold text-plum-900">{t("গেদুর উপহার কার্ড", "Gedu's gift card")}</h2>
        {!code && (
          <>
            <p className="text-plum-700">{t("কার্ড ঘষে দেখুন, ভেতরে ছাড়ের কুপন আছে।", "Scratch the card to find a discount coupon.")}</p>
            <button onClick={claim} disabled={busy} className="toy-press rounded-full bg-coral-500 px-6 py-3 font-bold text-white hover:bg-coral-600 disabled:opacity-60">
              {t("কার্ড নিন", "Get a card")}
</button>
          </>
        )}
        {error && <p role="alert" className="font-bold text-coral-700">{error}</p>}
        {code && (
          <>
            <div className="relative mx-auto w-full max-w-xs overflow-hidden rounded-2xl bg-white sm:mx-0">
              <p data-reward-code className="select-all py-5 text-center font-heading text-2xl font-bold tracking-wide text-plum-900">{code}</p>
              {!revealed && (
                <canvas
                  ref={canvas}
                  width={320}
                  height={80}
                  onPointerMove={scratch}
                  onPointerDown={scratch}
                  className="absolute inset-0 size-full cursor-pointer touch-none"
                  aria-hidden
                />
              )}
            </div>
            {revealed ? (
              <p className="text-plum-700">{t("অর্ডারের সময় এই কোডটি কুপনের ঘরে লিখুন।", "Enter this code in the coupon box when you order.")}</p>
            ) : (
              <button onClick={() => setRevealed(true)} className="font-bold text-plum-800 underline">
                {t("ঘষতে না চাইলে এখানে চাপুন", "Tap here instead of scratching")}
</button>
            )}
          </>
        )}
      </div>
    </section>
  );
}
