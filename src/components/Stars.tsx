"use client";

import { useT } from "@/lib/i18n";

/**
 * Read-only star rating. `value` 0–5 (supports halves via the fill position).
 * One element, because a grid of cards would otherwise carry dozens of SVGs per card.
 * `className` sets the height through a size-* class; the width follows.
 */
export default function Stars({ value, className = "size-4" }: { value: number; className?: string }) {
  const t = useT();
  const percent = Math.max(0, Math.min(100, value * 20));
  return (
    <span
      role="img"
      aria-label={t(`৫-এর মধ্যে ${value} রেটিং`, `Rated ${value} out of 5`)}
      className={`star-rating ${className}`}
      style={{ width: "auto", "--stars": `${percent}%` } as React.CSSProperties}
    />
  );
}
