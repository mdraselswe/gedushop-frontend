"use client";

import Link from "@/components/Link";
import { moneyDigits } from "@/lib/format";
import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { apiFetch, GEDU_API } from "@/lib/api";
import { useT } from "@/lib/i18n";

interface Announcement {
  enabled: boolean;
  id?: string;
  message?: string;
  link?: string;
}

const DISMISS_KEY = "gedu_ann_dismissed";

/**
 * Thin top announcement bar. Content comes from WP (Settings → Announcement)
 * over REST, read client-side so on/off is instant with no rebuild. Dismissible
 * per-message and per-tab: closing hides it across reloads in the current tab,
 * while a separately opened tab gets its own fresh dismissal state.
 */
export default function AnnouncementBar({ initial = null }: { initial?: Announcement | null }) {
  const t = useT();
  const [ann, setAnn] = useState<Announcement | null>(initial);

  useEffect(() => {
    let cancelled = false;
    apiFetch(`${GEDU_API}/announcement`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data: Announcement | null) => {
        if (cancelled || !data) return; // A failed check keeps what the page already shows.
        if (data?.enabled && sessionStorage.getItem(DISMISS_KEY) === data.id) setAnn(null); // already dismissed in this tab
        else setAnn(data);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  if (!ann?.enabled || !ann.message) return null;

  const dismiss = () => {
    if (ann.id) sessionStorage.setItem(DISMISS_KEY, ann.id);
    setAnn(null);
  };

  const label = (
    <>
      {moneyDigits(ann.message)}
      {ann.link && <span aria-hidden> →</span>}
    </>
  );
  const linkCls = "flex-1 text-center text-xs font-bold hover:underline sm:text-sm";
  const external = !!ann.link && /^https?:\/\//i.test(ann.link);

  return (
    <div className="site-chrome relative z-50 bg-plum-800 text-white">
      <div className="mx-auto flex max-w-[120rem] items-center gap-2 px-4 py-2">
        {ann.link ? (
          external ? (
            <a href={ann.link} target="_blank" rel="noopener noreferrer" className={linkCls}>
              {label}
            </a>
          ) : (
            <Link href={ann.link} className={linkCls}>
              {label}
            </Link>
          )
        ) : (
          <span className="flex-1 text-center text-xs font-bold sm:text-sm">{moneyDigits(ann.message)}</span>
        )}
        <button
          onClick={dismiss}
          aria-label={t("বন্ধ করুন", "Dismiss announcement")}
          className="shrink-0 rounded-full p-1 text-white/90 transition-colors hover:bg-white/20 hover:text-white"
        >
          <X className="size-4" strokeWidth={2.5} />
        </button>
      </div>
    </div>
  );
}
