"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "@/components/Link";
import { Check, CircleAlert, Loader2, PackageCheck, Search } from "lucide-react";
import { decodeEntities } from "@/lib/decode";
import { apiFetch, GEDU_API } from "@/lib/api";
import { addOrder, getOrders } from "@/lib/orderHistory";
import { STATUS_LABEL, STATUS_STEP, STEPS, formatOrderDate as formatDate } from "@/lib/orderStatus";
import { T, useT } from "@/lib/i18n";
import { useLabel } from "@/lib/labels";

interface TrackedItem {
  name: string;
  quantity: number;
  total: string;
}
interface TrackResult {
  id: number;
  status: string;
  isCancelled: boolean;
  dateCreated: string;
  shipping: string;
  total: string;
  currencySymbol: string;
  paymentMethodTitle: string;
  customerName: string;
  items: TrackedItem[];
  accessToken?: string;
}

function OrderTrackerInner() {
  const label = useLabel();
  const t = useT();
  const params = useSearchParams();
  // Both are handed straight through from a link built with data the caller
  // already knows for certain — the checkout success page, or "View details"
  // on the device's own order list — so there's no reason to make somebody
  // retype what got them here.
  const [phone, setPhone] = useState(params.get("phone") ?? "");
  const [orderId, setOrderId] = useState(params.get("order") ?? "");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<TrackResult | null>(null);

  async function track(orderIdVal: string, phoneVal = "", accessToken = "") {
    setError(null);
    setResult(null);
    setLoading(true);
    try {
      const res = await apiFetch(`${GEDU_API}/track`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          order_id: orderIdVal,
          ...(accessToken ? { access_token: accessToken } : { phone: phoneVal }),
        }),
      });
      const data = await res.json();
      if (!res.ok) setError(data.error || t("কিছু একটা সমস্যা হয়েছে।", "Something went wrong."));
      else {
        setResult(data);
        // Tracking an order proves this device owns it, so remember it — a
        // customer who lands here from a confirmation call now has a history
        // even though they never checked out in this browser.
        addOrder({
          id: data.id,
          ...(data.accessToken
            ? { accessToken: String(data.accessToken) }
            : { phone: phoneVal.trim() }),
          date: data.dateCreated,
          total: `${data.currencySymbol}${Number(data.total).toLocaleString("en-IN")}`,
          summary: (data.items as TrackedItem[])
            .map((i) => `${decodeEntities(i.name)} × ${i.quantity}`)
            .join(", "),
        });
      }
    } catch {
      setError(t("নেটওয়ার্কে সমস্যা, আবার চেষ্টা করুন।", "Network problem — please try again."));
    } finally {
      setLoading(false);
    }
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    void track(orderId, phone);
  }

  // Once, on arrival: a link that already names both fields skips straight to
  // the result instead of making the customer press the button a second time.
  // Order id alone (an old bookmark, a checkout-success link) is left as a
  // plain pre-filled form — there's no phone to search with yet.
  const autoTracked = useRef(false);
  useEffect(() => {
    if (autoTracked.current) return;
    autoTracked.current = true;
    const o = params.get("order");
    const p = params.get("phone");
    const saved = o ? getOrders().find((candidate) => String(candidate.id) === o) : undefined;
    // Deferred a tick: track()'s first line is setLoading(true), and calling
    // that synchronously inside the effect body is what this lint rule
    // actually flags — not the fetch itself.
    if (p) {
      const clean = new URL(window.location.href);
      clean.searchParams.delete("phone");
      window.history.replaceState(window.history.state, "", `${clean.pathname}${clean.search}${clean.hash}`);
    }
    if (o && saved?.accessToken) queueMicrotask(() => void track(o, "", saved.accessToken));
    else if (o && (p || saved?.phone)) queueMicrotask(() => void track(o, p || saved?.phone || ""));
    // Runs once against the URL this page loaded with.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const inputCls =
    "w-full rounded-xl border border-plum-100 bg-white px-4 py-3 text-sm text-plum-800 placeholder:text-plum-400 outline-none";

  const step = result ? (STATUS_STEP[result.status] ?? 0) : 0;

  return (
    <div className="mt-4 space-y-5 pb-8">
      <form onSubmit={submit} className="fancy-surface-strong grid gap-3 rounded-3xl p-4 sm:grid-cols-[1fr_1fr_auto]">
        <label className="grid gap-1 text-sm font-bold text-plum-700">
          <T en="Order number">অর্ডার নম্বর</T>
          <input
            value={orderId}
            onChange={(e) => setOrderId(e.target.value)}
            placeholder={t("যেমন 1923", "e.g. 1923")}
            className={`${inputCls} font-normal`}
            inputMode="numeric"
            required
          />
        </label>
        <label className="grid gap-1 text-sm font-bold text-plum-700">
          <T en="Mobile number">মোবাইল নম্বর</T>
          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="01XXXXXXXXX"
            className={`${inputCls} font-normal`}
            type="tel"
            required
          />
        </label>
        <button
          type="submit"
          disabled={loading}
          className="flex items-center justify-center gap-2 self-end rounded-xl bg-coral-500 px-6 py-3 text-sm font-extrabold text-white shadow-md shadow-coral-500/30 transition-colors hover:bg-coral-600 disabled:opacity-60"
        >
          {loading ? <Loader2 className="size-4 animate-spin" /> : <Search className="size-4" strokeWidth={2.5} />}
          <T en="Track">খুঁজুন</T>
        </button>
      </form>

      {error && (
        <div className="flex items-center gap-2.5 rounded-2xl bg-coral-50 px-4 py-3 text-sm font-semibold text-coral-700">
          <CircleAlert className="size-5 shrink-0" strokeWidth={2.25} />
          {error}
        </div>
      )}

      {result && (
        <div className="fancy-surface-strong overflow-hidden rounded-3xl">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-plum-100 bg-plum-50/50 px-5 py-3">
            <div>
              <p className="font-heading text-base font-semibold text-plum-700">{t("অর্ডার", "Order")} #{result.id}</p>
              <p className="text-xs font-semibold text-plum-400">{t("অর্ডারের তারিখ:", "Placed")} {formatDate(result.dateCreated)}</p>
            </div>
            <span
              className={`rounded-full px-3 py-1 text-xs font-extrabold ${
                result.isCancelled ? "bg-coral-100 text-coral-700" : "bg-plum-600 text-white"
              }`}
            >
              {label(STATUS_LABEL[result.status] ?? result.status)}
            </span>
          </div>

          <div className="p-5">
            {result.isCancelled ? (
              <div className="flex items-center gap-2.5 rounded-xl bg-coral-50 px-4 py-3 text-sm font-semibold text-coral-700">
                <CircleAlert className="size-5 shrink-0" strokeWidth={2.25} />
                {t(`এই অর্ডারটি এখন "${label(result.status)}" অবস্থায় আছে। ভুল মনে হলে আমাদের জানান।`, `This order was ${result.status}. Contact us if you think this is a mistake.`)}
              </div>
            ) : (
              <ol className="flex items-center">
                {STEPS.map((step_, i) => {
                  const done = i <= step;
                  const isLast = i === STEPS.length - 1;
                  return (
                    <li key={step_} className={`flex items-center ${isLast ? "" : "flex-1"}`}>
                      <div className="flex flex-col items-center gap-1.5">
                        <span
                          className={`flex size-9 items-center justify-center rounded-full transition-colors ${
                            done ? "bg-plum-600 text-white" : "bg-plum-100 text-plum-400"
                          }`}
                        >
                          {i === STEPS.length - 1 ? (
                            <PackageCheck className="size-5" strokeWidth={2.25} />
                          ) : done ? (
                            <Check className="size-5" strokeWidth={3} />
                          ) : (
                            <span className="text-sm font-extrabold">{i + 1}</span>
                          )}
                        </span>
                        <span className={`w-20 text-center text-xs font-bold leading-tight ${done ? "text-plum-700" : "text-plum-400"}`}>
                          {label(step_)}
</span>
                      </div>
                      {!isLast && <span className={`mx-1 h-1 flex-1 rounded-full ${i < step ? "bg-plum-600" : "bg-plum-100"}`} />}
                    </li>
                  );
                })}
              </ol>
            )}

            <ul className="mt-5 space-y-2 border-t border-plum-100 pt-4 text-sm text-plum-600">
              {result.items.map((it, i) => (
                <li key={i} className="flex justify-between gap-2">
                  <span className="line-clamp-1">
                    {decodeEntities(it.name)} × {it.quantity}
                  </span>
                  <span className="shrink-0 font-bold">
                    {result.currencySymbol}
                    {Number(it.total).toLocaleString("en-IN")}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-3 flex justify-between border-t border-plum-100 pt-3 text-sm text-plum-500">
              <span>{t("ডেলিভারি", "Delivery")}</span>
              <span className="tabular-nums">
                {Number(result.shipping) > 0 ? (
                  <>
                    {result.currencySymbol}
                    {Number(result.shipping).toLocaleString("en-IN")}
                  </>
                ) : (
                  <span className="font-bold text-emerald-700">{t("ফ্রি", "FREE")}</span>
                )}
              </span>
            </div>
            <div className="mt-2 flex justify-between border-t border-plum-100 pt-2 text-base font-extrabold text-plum-800">
              <span>Total ({result.paymentMethodTitle})</span>
              <span className="tabular-nums">
                {result.currencySymbol}
                {Number(result.total).toLocaleString("en-IN")}
              </span>
            </div>

            <Link
              href="/my-orders"
              className="mt-4 flex justify-center rounded-xl bg-plum-50 px-4 py-2.5 text-sm font-extrabold text-plum-600 transition-colors hover:bg-plum-100"
            >
              <T en="See all my orders">আমার সব অর্ডার দেখুন</T>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

export default function OrderTracker() {
  return (
    <Suspense fallback={<div className="mt-4 h-24 animate-pulse rounded-2xl bg-white" />}>
      <OrderTrackerInner />
    </Suspense>
  );
}
