"use client";

import Script from "next/script";
import { useEffect, useState } from "react";
import { CONSENT_CHANGED, hasAnalyticsConsent } from "@/lib/consent";
import { initGa } from "@/lib/ga";

/** Google Analytics 4 — renders only after analytics consent is granted. */
export default function Analytics() {
  const id = process.env.NEXT_PUBLIC_GA_ID;
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    const sync = () => {
      setAllowed(hasAnalyticsConsent());
      initGa();
    };
    sync();
    window.addEventListener(CONSENT_CHANGED, sync);
    return () => window.removeEventListener(CONSENT_CHANGED, sync);
  }, []);

  if (!id || !allowed) return null;
  return <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="lazyOnload" />;
}
