/** GA4 ecommerce events, sent only with analytics consent (no-op otherwise). */
import { hasAnalyticsConsent } from "@/lib/consent";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

type Gtag = (...args: unknown[]) => void;
type GaWindow = Window & { dataLayer?: unknown[]; gtag?: Gtag };

export interface GaItem {
  item_id: string | number;
  item_name?: string;
  price?: number;
  quantity?: number;
}

/**
 * Sets up the gtag queue, idempotently.
 *
 * The library itself loads late on purpose, but commands queued here are
 * replayed in order once it arrives. Doing this first, rather than in an inline
 * script, means an event fired from an effect on mount cannot land ahead of
 * `config` and get lost.
 */
export function initGa(): Gtag | null {
  if (typeof window === "undefined" || !GA_ID || !hasAnalyticsConsent()) return null;
  const w = window as GaWindow;
  if (!w.gtag) {
    w.dataLayer = w.dataLayer || [];
    // gtag.js only recognises the real `arguments` object, not an array.
    w.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      w.dataLayer!.push(arguments);
    };
    w.gtag("js", new Date());
    w.gtag("config", GA_ID);
  }
  return w.gtag;
}

export function gaEvent(name: string, params: { currency?: string; value?: number; transaction_id?: string; items: GaItem[] }) {
  initGa()?.("event", name, { currency: "BDT", ...params });
}
