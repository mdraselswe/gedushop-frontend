"use client";

import { useState } from "react";
import { BellRing, Loader2 } from "lucide-react";
import { apiFetch, GEDU_API } from "@/lib/api";
import { useT } from "@/lib/i18n";

/**
 * Out-of-stock capture: the customer leaves a phone number and the shop pings
 * them when the product is restocked (request lands in WP + Telegram).
 */
export default function RestockNotify({ productId }: { productId: number }) {
  const t = useT();
  const [phone, setPhone] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState<string | null>(null);

  async function submit() {
    const p = phone.trim();
    if (!/^01[3-9]\d{8}$/.test(p)) {
      setError(t("১১ সংখ্যার সঠিক মোবাইল নম্বর দিন (01XXXXXXXXX)", "Enter a valid 11-digit mobile number (01XXXXXXXXX)"));
      return;
    }
    setError(null);
    setState("sending");
    try {
      const r = await apiFetch(`${GEDU_API}/restock-request`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ product_id: productId, phone: p }),
      });
      const d = await r.json().catch(() => null);
      if (!r.ok) {
        setError(d?.error || t("আবার চেষ্টা করুন", "Please try again"));
        setState("idle");
        return;
      }
      setState("done");
    } catch {
      setError(t("নেটওয়ার্কে সমস্যা, আবার চেষ্টা করুন", "Network problem — please try again"));
      setState("idle");
    }
  }

  if (state === "done") {
    return (
      <p className="mt-4 rounded-2xl bg-emerald-50 px-4 py-3 text-sm font-bold text-emerald-700">
        ✅ {t("ধন্যবাদ! পণ্যটি স্টকে এলেই আপনাকে জানানো হবে।", "Thanks! We'll let you know when it's back in stock.")}
      </p>
    );
  }

  return (
    <div className="mt-4 rounded-2xl bg-plum-50/60 p-4 ring-1 ring-plum-100/60">
      <p className="flex items-center gap-2 text-sm font-extrabold text-plum-700">
        <BellRing className="size-4.5 text-coral-500" strokeWidth={2.25} />
        {t("স্টকে এলে জানান", "Notify me when it's back")}
</p>
      <p className="mt-0.5 text-xs text-plum-500">{t("নম্বর দিন, পণ্যটি এলেই আমরা জানিয়ে দেব", "Leave your number and we'll tell you when it arrives")}</p>
      <div className="mt-2.5 flex gap-2">
        <input
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              submit();
            }
          }}
          placeholder="01XXXXXXXXX"
          className="min-w-0 flex-1 rounded-xl border border-plum-100 bg-white px-3 py-2.5 text-sm text-plum-800 placeholder:text-plum-400 outline-none"
        />
        <button
          type="button"
          onClick={submit}
          disabled={state === "sending"}
          className="flex shrink-0 items-center gap-1.5 rounded-xl bg-plum-600 px-5 py-2.5 text-sm font-extrabold text-white transition-colors hover:bg-plum-700 disabled:opacity-60"
        >
          {state === "sending" ? <Loader2 className="size-4 animate-spin" /> : t("জানান", "Notify")}
        </button>
      </div>
      {error && <p className="mt-1.5 text-xs font-bold text-coral-600">{error}</p>}
    </div>
  );
}
