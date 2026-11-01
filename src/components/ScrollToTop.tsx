"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { useT } from "@/lib/i18n";

export default function ScrollToTop() {
  const t = useT();
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!shown) return null;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label={t("উপরে যান", "Back to top")}
      className="fixed bottom-[calc(var(--bottom-nav-height,3.75rem)+5rem+env(safe-area-inset-bottom))] right-4 z-40 flex size-11 items-center justify-center rounded-full bg-white text-plum-600 shadow-[var(--shadow-lift)] ring-1 ring-plum-100 transition-transform hover:-translate-y-0.5 hover:text-coral-500 md:bottom-24 md:right-6"
    >
      <ArrowUp className="size-5" strokeWidth={2.5} />
    </button>
  );
}
