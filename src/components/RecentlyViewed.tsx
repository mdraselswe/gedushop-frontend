"use client";

import Link from "@/components/Link";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, ImageOff } from "lucide-react";
import { getRecent, type RecentItem } from "@/lib/recentlyViewed";
import { decodeEntities } from "@/lib/decode";
import { useT } from "@/lib/i18n";

const arrowBtn =
  "flex size-8 shrink-0 items-center justify-center rounded-full bg-white text-plum-600 shadow-[var(--shadow-soft)] ring-1 ring-plum-100/50 transition-colors hover:bg-plum-50 disabled:pointer-events-none disabled:opacity-30";

/** Horizontal "Recently viewed" strip, read from localStorage. Hidden if empty. */
export default function RecentlyViewed({ excludeSlug, title: titleProp }: { excludeSlug?: string; title?: string }) {
  const t = useT();
  const title = titleProp ?? t("সম্প্রতি দেখেছেন", "Recently viewed");
  const [items, setItems] = useState<RecentItem[]>([]);
  const scrollerRef = useRef<HTMLDivElement>(null);
  // Touch scrolls fine on its own — these are for the desktop mouse, which
  // has no visible scrollbar here (no-scrollbar) and no swipe gesture, so
  // anything past the first screenful was previously unreachable by mouse.
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  useEffect(() => {
    queueMicrotask(() => setItems(getRecent().filter((x) => x.slug !== excludeSlug)));
  }, [excludeSlug]);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const update = () => {
      // A couple of px of slack: a fractional scroll position (subpixel
      // zoom, some browsers) otherwise leaves the end arrow permanently lit.
      setCanScrollLeft(el.scrollLeft > 2);
      setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 2);
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
    // Re-measure once the row actually has cards in it, not just on mount.
  }, [items]);

  function scrollByCards(dir: 1 | -1) {
    scrollerRef.current?.scrollBy({ left: dir * scrollerRef.current.clientWidth * 0.8, behavior: "smooth" });
  }

  if (items.length === 0) return null;

  return (
    <section className="mt-8">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="font-heading text-lg font-bold text-plum-800">{title}</h2>
        {(canScrollLeft || canScrollRight) && (
          <div className="hidden items-center gap-2 md:flex">
            <button type="button" onClick={() => scrollByCards(-1)} disabled={!canScrollLeft} aria-label={t("বাঁয়ে সরান", "Scroll left")} className={arrowBtn}>
              <ChevronLeft className="size-4" strokeWidth={2.5} />
            </button>
            <button type="button" onClick={() => scrollByCards(1)} disabled={!canScrollRight} aria-label={t("ডানে সরান", "Scroll right")} className={arrowBtn}>
              <ChevronRight className="size-4" strokeWidth={2.5} />
            </button>
          </div>
        )}
      </div>
      <div ref={scrollerRef} className="no-scrollbar -mx-3 flex gap-3 overflow-x-auto px-3 pb-1 sm:-mx-4 sm:px-4 lg:-mx-3 lg:px-3">
        {items.map((p) => (
          <Link
            key={p.slug}
            href={`/product/${p.slug}`}
            className="group w-36 shrink-0 overflow-hidden rounded-2xl bg-white shadow-[var(--shadow-soft)] ring-1 ring-plum-100/50 transition-[box-shadow,ring-color] duration-300 ease-out hover:shadow-[var(--shadow-lift)] hover:ring-coral-200"
          >
            <div className="relative aspect-square overflow-hidden bg-plum-50">
              {p.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={p.image}
                  alt={decodeEntities(p.name)}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              ) : (
                <span className="flex h-full items-center justify-center">
                  <ImageOff className="size-8 text-plum-200" strokeWidth={1.5} />
                </span>
              )}
            </div>
            <div className="p-2.5">
              <p className="line-clamp-2 min-h-[2.5em] text-xs font-semibold leading-snug text-plum-800 transition-colors duration-200 group-hover:text-coral-600">
                {t(decodeEntities(p.nameBn || p.name), decodeEntities(p.name))}
              </p>
              <p className="mt-1 text-sm font-extrabold text-plum-700 tabular-nums">{p.price}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
