"use client";

import { useEffect, useState } from "react";
import { Camera, Loader2, Star, X } from "lucide-react";
import type { StoreReview } from "@/lib/types";
import { decodeEntities, plainTextFromHtml } from "@/lib/decode";
import { apiFetch, GEDU_API } from "@/lib/api";
import Stars from "./Stars";
import { T, useLang, useT } from "@/lib/i18n";

function formatDate(iso: string, lang: "bn" | "en") {
  return new Date(iso).toLocaleDateString(lang === "bn" ? "bn-BD" : "en-GB", { day: "numeric", month: "short", year: "numeric" });
}

const MAX_PHOTOS = 3;

/** Downscale to ≤1280px JPEG so the base64 payload stays small on mobile data. */
function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new window.Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      URL.revokeObjectURL(url);
      const scale = Math.min(1, 1280 / Math.max(img.width, img.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      canvas.getContext("2d")!.drawImage(img, 0, 0, canvas.width, canvas.height);
      resolve(canvas.toDataURL("image/jpeg", 0.82));
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("bad image"));
    };
    img.src = url;
  });
}

export default function ProductReviews({
  productId,
  averageRating,
  reviewCount,
}: {
  productId: number;
  averageRating: number;
  reviewCount: number;
}) {
  const t = useT();
  const lang = useLang();
  const [reviews, setReviews] = useState<StoreReview[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);

  // form state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [text, setText] = useState("");
  const [photos, setPhotos] = useState<string[]>([]); // data URLs
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Custom endpoint (not the Store API) so reviews can carry photos.
    apiFetch(`${GEDU_API}/reviews?product_id=${productId}`)
      .then((r) => (r.ok ? r.json() : []))
      .then((d: StoreReview[]) => setReviews(Array.isArray(d) ? d : []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [productId]);

  async function addPhotos(files: FileList | null) {
    if (!files) return;
    setError(null);
    const room = MAX_PHOTOS - photos.length;
    const picked = Array.from(files).slice(0, room);
    try {
      const urls = await Promise.all(picked.map(fileToDataUrl));
      setPhotos((p) => [...p, ...urls]);
    } catch {
      setError(t("একটি ছবি পড়া যায়নি, অন্য ছবি দিন।", "Couldn't read one of the photos — try a different image."));
    }
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (rating < 1 || !name.trim() || !text.trim()) {
      setError(t("আপনার নাম, রেটিং আর ছোট একটা রিভিউ লিখুন।", "Please add your name, a rating and a short review."));
      return;
    }
    setSubmitting(true);
    try {
      const res = await apiFetch(`${GEDU_API}/review`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ product_id: productId, reviewer: name, email, rating, review: text, photos }),
      });
      if (!res.ok) {
        const d = await res.json();
        setError(d.error || t("পাঠানো যায়নি, আবার চেষ্টা করুন।", "Could not submit. Try again."));
        return;
      }
      setDone(true);
    } catch {
      setError(t("নেটওয়ার্কে সমস্যা, আবার চেষ্টা করুন।", "Network problem — please try again."));
    } finally {
      setSubmitting(false);
    }
  }

  const inputCls =
    "w-full rounded-xl border border-plum-100 bg-white px-4 py-2.5 text-sm text-plum-800 placeholder:text-plum-400 outline-none";

  return (
    <section className="mt-8 rounded-3xl bg-white p-6 shadow-[var(--shadow-soft)] ring-1 ring-plum-100/50">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-heading text-lg font-semibold text-plum-700">{t("রিভিউ", "Reviews")}</h2>
          {reviewCount > 0 ? (
            <div className="mt-1 flex items-center gap-2">
              <Stars value={averageRating} className="size-4" />
              <span className="text-sm font-bold text-plum-600">{averageRating.toFixed(1)}</span>
              <span className="text-xs font-semibold text-plum-400">({reviewCount})</span>
            </div>
          ) : (
            <p className="mt-1 text-sm text-plum-400">{t("এখনো কোনো রিভিউ নেই। আপনিই প্রথম লিখুন!", "No reviews yet — be the first!")}</p>
          )}
        </div>
        {!showForm && !done && (
          <button
            onClick={() => setShowForm(true)}
            className="rounded-full bg-plum-600 px-5 py-2 text-sm font-extrabold text-white hover:bg-plum-700"
          >
            <T en="Write a review">রিভিউ লিখুন</T>
          </button>
        )}
      </div>

      {done && (
        <p className="mt-4 rounded-xl bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">
          <T en="Thanks! Your review was submitted and will show after approval.">ধন্যবাদ! রিভিউটি পেয়েছি, যাচাইয়ের পর এখানে দেখা যাবে।</T>
        </p>
      )}

      {showForm && !done && (
        <form onSubmit={submit} className="mt-4 space-y-3 border-t border-plum-100 pt-4">
          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setRating(n)}
                onMouseEnter={() => setHover(n)}
                onMouseLeave={() => setHover(0)}
                aria-label={`${n} star`}
              >
                <Star
                  className={`size-7 ${(hover || rating) >= n ? "fill-amber-400 text-amber-400" : "text-plum-200"}`}
                  strokeWidth={2}
                />
              </button>
            ))}
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder={t("আপনার নাম *", "Your name *")} className={inputCls} />
            <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder={t("ইমেইল (না দিলেও চলবে)", "Email (optional)")} type="email" className={inputCls} />
          </div>
          <textarea value={text} onChange={(e) => setText(e.target.value)} placeholder={t("পণ্যটি কেমন লাগল লিখুন *", "Share your experience *")} rows={3} className={inputCls} />

          {/* Photos (optional, up to 3) */}
          <div className="flex flex-wrap items-center gap-2">
            {photos.map((p, i) => (
              <span key={i} className="relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p} alt={t(`ছবি ${i + 1}`, `Photo ${i + 1}`)} className="size-16 rounded-xl object-cover ring-1 ring-plum-100" />
                <button
                  type="button"
                  onClick={() => setPhotos((ps) => ps.filter((_, j) => j !== i))}
                  aria-label={t("ছবি সরান", "Remove photo")}
                  className="absolute -right-1.5 -top-1.5 flex size-5 items-center justify-center rounded-full bg-plum-700 text-white ring-2 ring-white"
                >
                  <X className="size-3" strokeWidth={3} />
                </button>
              </span>
            ))}
            {photos.length < MAX_PHOTOS && (
              <label className="flex size-16 cursor-pointer flex-col items-center justify-center gap-0.5 rounded-xl border-2 border-dashed border-plum-200 text-plum-400 transition-colors hover:border-coral-300 hover:text-coral-500">
                <Camera className="size-5" strokeWidth={2} />
                <span className="text-xs font-bold">{t("ছবি", "Photo")}</span>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  className="hidden"
                  onChange={(e) => {
                    addPhotos(e.target.files);
                    e.target.value = "";
                  }}
                />
              </label>
            )}
          </div>

          {error && <p className="rounded-xl bg-red-50 px-3 py-2 text-xs font-bold text-red-600">{error}</p>}
          <div className="flex gap-2">
            <button
              type="submit"
              disabled={submitting}
              className="flex items-center gap-2 rounded-full bg-coral-500 px-6 py-2.5 text-sm font-extrabold text-white hover:bg-coral-600 disabled:opacity-60"
            >
              {submitting && <Loader2 className="size-4 animate-spin" />}
              <T en="Submit review">রিভিউ পাঠান</T>
            </button>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="rounded-full border border-plum-200 px-5 py-2.5 text-sm font-bold text-plum-500 hover:bg-plum-50"
            >
              <T en="Cancel">বাতিল</T>
            </button>
          </div>
        </form>
      )}

      <div className="mt-5 space-y-4 border-t border-plum-100 pt-4">
        {loading ? (
          <div className="flex justify-center py-4">
            <Loader2 className="size-5 animate-spin text-plum-400" />
          </div>
        ) : reviews.length === 0 ? (
          <p className="text-sm text-plum-400">{t("এখনো দেখানোর মতো কোনো রিভিউ নেই।", "No reviews to show yet.")}</p>
        ) : (
          reviews.map((r) => (
            <div key={r.id} className="border-b border-plum-50 pb-4 last:border-0">
              <div className="flex items-center gap-2">
                <Stars value={r.rating} className="size-3.5" />
                <span className="text-sm font-bold text-plum-700">{decodeEntities(r.reviewer)}</span>
                {r.verified && <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-bold text-emerald-700">{t("যাচাইকৃত", "Verified")}</span>}
                <span className="ml-auto text-xs text-plum-400">{formatDate(r.date_created, lang)}</span>
              </div>
              <p className="mt-1.5 whitespace-pre-line text-sm leading-relaxed text-plum-600">
                {plainTextFromHtml(r.review)}
              </p>
              {r.photos && r.photos.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-2">
                  {r.photos.map((p, i) => (
                    <a key={i} href={p.full} target="_blank" rel="noopener noreferrer">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={p.thumb}
                        alt={t(`রিভিউর ছবি ${i + 1}`, `Review photo ${i + 1}`)}
                        loading="lazy"
                        className="size-16 rounded-xl object-cover ring-1 ring-plum-100 transition-transform hover:scale-105"
                      />
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </section>
  );
}
