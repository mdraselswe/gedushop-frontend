"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "@/components/Link";
import GeduHideSeek from "@/components/GeduHideSeek";
import ProductFallback from "@/components/ProductFallback";
import { T } from "@/lib/i18n";

/**
 * The 404 page, which is also the front door for products this build predates.
 *
 * A static export has one HTML file per product, written at build time, while
 * the listing pages fetch live. Between publishing a product and the next
 * build, the shop lists something whose page does not exist — so before showing
 * anybody "page not found", check whether the address names a real product and
 * render it if it does. See ProductFallback.
 */
export default function NotFound() {
  const [showNotFound, setShowNotFound] = useState(false);
  const [isProductUrl, setIsProductUrl] = useState<boolean | null>(null);

  useEffect(() => {
    queueMicrotask(() => setIsProductUrl(/^(\/en)?\/product\/[^/]+\/?$/.test(window.location.pathname)));
  }, []);

  const onMiss = useCallback(() => setShowNotFound(true), []);

  // Nothing until the path is known: rendering "page not found" for a split
  // second before a product appears is worse than rendering nothing.
  if (isProductUrl === null) return null;
  if (isProductUrl && !showNotFound) return <ProductFallback onMiss={onMiss} />;

  return (
    <div className="mx-auto flex max-w-md flex-col items-center px-4 pb-12 pt-10 text-center">
      <h1 className="font-heading text-3xl font-extrabold text-plum-700"><T en="Oops! This page is playing hide and seek">উফ! এই পেজটা লুকোচুরি খেলছে</T></h1>
      <p className="mb-6 mt-2 text-sm text-plum-500">
        <T en="We couldn't find this page (404). While you're here, find Gedu instead.">পেজটা খুঁজে পাওয়া যায়নি (404)। এই ফাঁকে গেদুকে খুঁজে বের করো।</T>
      </p>
      <GeduHideSeek />
<div className="mt-8 flex gap-3">
        <Link
          href="/"
          className="rounded-full bg-coral-500 px-6 py-2.5 text-sm font-extrabold text-white shadow-md shadow-coral-500/30 hover:bg-coral-600"
        >
          <T en="Go Home">হোমে ফিরুন</T>
        </Link>
        <Link
          href="/shop"
          className="rounded-full border border-plum-200 px-6 py-2.5 text-sm font-extrabold text-plum-600 hover:bg-plum-50"
        >
          <T en="Browse Shop">শপে যান</T>
        </Link>
      </div>
    </div>
  );
}
