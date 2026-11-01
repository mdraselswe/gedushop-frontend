"use client";

import { Banknote, Gift, RotateCcw, Truck } from "lucide-react";
import { useLiveProduct } from "@/lib/liveProduct";
import type { StoreProduct } from "@/lib/types";
import { formatTaka, useStoreSettings } from "@/context/StoreSettingsContext";
import { T, useT } from "@/lib/i18n";

/**
 * The same two rows for a product that carries its own free delivery —
 * a combo's promotion as often as a plain product's own.
 *
 * The shop's general rates are still true, but on this page they answer the
 * wrong question. A customer reading the normal delivery threshold
 * above a ৳520 item concludes they will pay for delivery — and they will not.
 * Saying it once, plainly, beats leaving the offer to be discovered in the
 * cart, or contradicted here and confirmed further down the page.
 */
const DELIVERY_FREE = [
  { Icon: Truck, title: <T en="Free delivery">ফ্রি ডেলিভারি</T>, sub: <T en="Included with this item">এই পণ্যে ডেলিভারি চার্জ নেই</T>, key: "free" },
] as const;

const REST = [
  { Icon: Banknote, title: <T en="Cash on Delivery">ক্যাশ অন ডেলিভারি</T>, sub: <T en="Pay when it arrives">হাতে পেয়ে দাম দিন</T>, key: "cod" },
  { Icon: RotateCcw, title: <T en="Easy returns">সহজ রিটার্ন</T>, sub: <T en="Damaged or wrong item">ভুল বা ভাঙা পণ্য এলে</T>, key: "returns" },
] as const;

/**
 * Delivery + trust reassurance block shown under the buy box.
 *
 * Refetches like everything else on this page that makes a promise. The page
 * is HTML written at build time; whether a product carries free delivery is a
 * setting somebody can change this afternoon, and — for a combo — the combo
 * panel further down already asks the shop too. Reading a stale flag here
 * would put the two in disagreement about the same offer, on the same screen.
 */
export default function ProductAssurance({ product }: { product?: StoreProduct }) {
  const t = useT();
  const settings = useStoreSettings();
  const live = useLiveProduct(product ?? null);
  const freeDelivery = live?.extensions?.gedushop?.free_shipping === true;
  const delivery = [
    { Icon: Truck, key: "charge", title: t("ডেলিভারি চার্জ", "Delivery charge"), sub: t(`ঢাকায় ${formatTaka(settings.insideDhakaCharge)}, ঢাকার বাইরে ${formatTaka(settings.outsideDhakaCharge)}`, `Dhaka ${formatTaka(settings.insideDhakaCharge)} · Outside ${formatTaka(settings.outsideDhakaCharge)}`) },
    { Icon: Gift, key: "minimum", title: t("ফ্রি ডেলিভারি", "Free delivery"), sub: t(`${formatTaka(settings.freeDeliveryMinimum)} বা তার বেশি অর্ডারে`, `On orders of ${formatTaka(settings.freeDeliveryMinimum)}+`) },
  ] as const;
  const rows = [...(freeDelivery ? DELIVERY_FREE : delivery), ...REST];
  return (
    <div className="mt-5 grid grid-cols-1 gap-x-4 gap-y-3 rounded-2xl bg-white p-4 shadow-[var(--shadow-soft)] ring-1 ring-plum-100/50 sm:grid-cols-2">
      {rows.map(({ Icon, title, sub, key }, i) => {
        // Only the delivery row changes colour, and only when it is the offer
        // rather than the price list: a block where everything is highlighted
        // highlights nothing.
        const highlight = freeDelivery && i === 0;
        return (
          <div key={key} className="flex items-center gap-3">
            <span
              className={
                highlight
                  ? "flex size-9 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-700"
                  : "flex size-9 shrink-0 items-center justify-center rounded-full bg-coral-50 text-coral-500"
              }
            >
              <Icon className="size-4.5" strokeWidth={2.25} />
            </span>
            <span className="min-w-0">
              <span
                className={
                  highlight
                    ? "block text-sm font-extrabold leading-tight text-emerald-700"
                    : "block text-sm font-extrabold leading-tight text-plum-700"
                }
              >
                {title}
              </span>
              <span className={highlight ? "block text-xs text-emerald-700" : "block text-xs text-plum-400"}>
                {sub}
              </span>
            </span>
          </div>
        );
      })}
    </div>
  );
}
