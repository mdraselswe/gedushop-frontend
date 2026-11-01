"use client";

import Link from "@/components/Link";
import { useEffect, useState } from "react";
import { ArrowDownUp, Check, ChevronDown, PackageOpen, SlidersHorizontal, X } from "lucide-react";
import ProductGrid from "@/components/ProductGrid";
import { useInStock } from "@/context/InStockContext";
import { apiFetch, GEDU_API } from "@/lib/api";
import { decodeStoreProduct } from "@/lib/decode";
import { comboSaving, isCombo } from "@/lib/wp";
import type { StoreProduct } from "@/lib/types";
import { useDialogFocus } from "@/lib/useDialogFocus";
import { T, useT } from "@/lib/i18n";
import { useLabel } from "@/lib/labels";

const SORTS = [
  { key: "saving", label: "Biggest saving" },
  { key: "saving_percent", label: "Highest saving %" },
  { key: "popular", label: "Popular" },
  { key: "newest", label: "Newest" },
  { key: "price_asc", label: "Price: Low to High" },
  { key: "price_desc", label: "Price: High to Low" },
  { key: "rating", label: "Customer rating" },
  { key: "title", label: "Name: A–Z" },
] as const;
type SortKey = (typeof SORTS)[number]["key"];

const PRICE_PRESETS = [
  { label: "Under ৳500", min: "", max: "500" },
  { label: "৳500 – ৳1000", min: "500", max: "1000" },
  { label: "৳1000 – ৳2000", min: "1000", max: "2000" },
  { label: "Over ৳2000", min: "2000", max: "" },
];

function productPrice(product: StoreProduct) {
  return Number(product.prices.price) / 10 ** (product.prices.currency_minor_unit ?? 2);
}

function comboSavingPercent(product: StoreProduct) {
  const total = product.extensions?.gedushop?.combo?.components_total ?? 0;
  return total > 0 ? (comboSaving(product) / total) * 100 : 0;
}

/**
 * The combo listing, refetched in the browser.
 *
 * Built from the catalogue snapshot so the page has real content for a crawler
 * and paints without waiting, then replaced by what the shop says now. Two
 * things go wrong otherwise, and both are visible to a shopper: a combo whose
 * price changed advertises the old one until the next build, and a combo
 * published since the last build is missing from the page whose whole job is
 * listing them.
 *
 * The whole catalogue, rather than the combos this build knew about, because
 * asking for the known ones by id could never turn up a new one.
 */
export default function CombosGrid({ initial }: { initial: StoreProduct[] }) {
  const label = useLabel();
  const t = useT();
  const [combos, setCombos] = useState(initial);
  const { inStockOnly, setInStockOnly } = useInStock();
  const [sort, setSort] = useState<SortKey>("saving");
  const [onSale, setOnSale] = useState(false);
  const [freeShipping, setFreeShipping] = useState(false);
  const [minRating, setMinRating] = useState("");
  const [age, setAge] = useState("");
  const [ageOptions, setAgeOptions] = useState<Record<string, string>>({});
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [filterOpen, setFilterOpen] = useState(false);
  const [sortOpen, setSortOpen] = useState(false);
  const filterDialogRef = useDialogFocus<HTMLDivElement>(filterOpen);
  const [urlReady, setUrlReady] = useState(false);
  const comboCategoryId = initial.flatMap((product) => product.categories).find((category) => category.slug === "combo-offers")?.id;

  useEffect(() => {
    let live = true;
    const params = new URLSearchParams({ per_page: "100", orderby: "popularity", order: "desc" });
    if (comboCategoryId) params.set("category", String(comboCategoryId));
    void apiFetch(`${GEDU_API}/product-search?${params}`, undefined, 2)
      .then((r) => (r.ok ? (r.json() as Promise<StoreProduct[]>) : null))
      .then((all) => {
        if (live && all) setCombos(all.map(decodeStoreProduct).filter(isCombo));
      })
      .catch(() => {
        // Leave the build's list standing — slightly old beats empty.
      });
    return () => {
      live = false;
    };
  }, [comboCategoryId]);

  useEffect(() => {
    apiFetch(`${GEDU_API}/product-filter-options`, undefined, 2)
      .then((response) => (response.ok ? response.json() : null))
      .then((data: { ages?: Record<string, string> } | null) => setAgeOptions(data?.ages ?? {}))
      .catch(() => {});
  }, []);

  useEffect(() => {
    const readUrl = () => {
      const params = new URLSearchParams(window.location.search);
      const requestedSort = params.get("sort");
      setSort(requestedSort && SORTS.some((option) => option.key === requestedSort) ? requestedSort as SortKey : "saving");
      setOnSale(params.get("sale") === "1");
      setFreeShipping(params.get("free_delivery") === "1");
      setMinRating(params.get("rating") ?? "");
      setAge(params.get("age") ?? "");
      setMinPrice(params.get("min_price") ?? "");
      setMaxPrice(params.get("max_price") ?? "");
      if (params.get("stock") === "1") setInStockOnly(true);
      setUrlReady(true);
    };
    readUrl();
    window.addEventListener("popstate", readUrl);
    return () => window.removeEventListener("popstate", readUrl);
  }, [setInStockOnly]);

  useEffect(() => {
    if (!urlReady) return;
    const params = new URLSearchParams(window.location.search);
    const setOptional = (key: string, value: string) => value ? params.set(key, value) : params.delete(key);
    setOptional("sale", onSale ? "1" : "");
    setOptional("stock", inStockOnly ? "1" : "");
    setOptional("free_delivery", freeShipping ? "1" : "");
    setOptional("rating", minRating);
    setOptional("age", age);
    setOptional("min_price", minPrice);
    setOptional("max_price", maxPrice);
    setOptional("sort", sort === "saving" ? "" : sort);
    const query = params.toString();
    const nextUrl = `${window.location.pathname}${query ? `?${query}` : ""}${window.location.hash}`;
    const currentUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    if (nextUrl !== currentUrl) window.history.replaceState(null, "", nextUrl);
  }, [age, freeShipping, inStockOnly, maxPrice, minPrice, minRating, onSale, sort, urlReady]);

  const filtered = combos.filter((product) => {
    const price = productPrice(product);
    if (inStockOnly && (!product.is_in_stock || !product.is_purchasable)) return false;
    if (onSale && !product.on_sale) return false;
    if (freeShipping && !product.extensions?.gedushop?.free_shipping) return false;
    if (minRating && Number(product.average_rating) < Number(minRating)) return false;
    if (age) {
      const matchesAge = product.attributes?.some((attribute) =>
        attribute.terms.some((term) => term.slug === age),
      );
      if (!matchesAge) return false;
    }
    if (minPrice && price < Number(minPrice)) return false;
    if (maxPrice && price > Number(maxPrice)) return false;
    return true;
  });

  const sorted = [...filtered].sort((a, b) => {
    if (sort === "price_asc") return productPrice(a) - productPrice(b);
    if (sort === "price_desc") return productPrice(b) - productPrice(a);
    if (sort === "rating") return Number(b.average_rating) - Number(a.average_rating);
    if (sort === "saving_percent") return comboSavingPercent(b) - comboSavingPercent(a);
    if (sort === "popular") {
      const aSales = a.extensions?.gedushop?.catalog_metrics?.total_sales ?? a.review_count;
      const bSales = b.extensions?.gedushop?.catalog_metrics?.total_sales ?? b.review_count;
      return bSales - aSales || Number(b.average_rating) - Number(a.average_rating);
    }
    if (sort === "newest") {
      const aCreated = a.extensions?.gedushop?.catalog_metrics?.created ?? a.id;
      const bCreated = b.extensions?.gedushop?.catalog_metrics?.created ?? b.id;
      return bCreated - aCreated;
    }
    if (sort === "title") return a.name.localeCompare(b.name);
    return comboSaving(b) - comboSaving(a);
  });

  const activeCount =
    (onSale ? 1 : 0) +
    (freeShipping ? 1 : 0) +
    (inStockOnly ? 1 : 0) +
    (minRating ? 1 : 0) +
    (age ? 1 : 0) +
    (minPrice || maxPrice ? 1 : 0);

  const clearAll = () => {
    setOnSale(false);
    setFreeShipping(false);
    setInStockOnly(false);
    setMinRating("");
    setAge("");
    setMinPrice("");
    setMaxPrice("");
  };

  const sortLabel = SORTS.find((option) => option.key === sort)!.label;

  if (combos.length === 0) {
    return (
      <div className="rounded-3xl bg-white p-8 text-center shadow-[var(--shadow-soft)] ring-1 ring-plum-100/50">
        <p className="font-semibold text-plum-700">{t("এই মুহূর্তে কোনো কম্বো অফার নেই।", "No combo offers running right now.")}</p>
        <Link
          href="/shop"
          className="mt-3 inline-block rounded-full bg-plum-600 px-5 py-2.5 text-sm font-extrabold text-white transition-colors hover:bg-plum-700"
        >
          <T en="Browse the shop">শপে যান</T>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2 sm:fancy-surface sm:rounded-xl sm:p-2">
        <button
          type="button"
          onClick={() => setFilterOpen(true)}
          className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-plum-700 shadow-sm ring-1 ring-plum-100 transition-[box-shadow,color,border-color] duration-200 hover:shadow-[var(--shadow-soft)] hover:ring-coral-300 hover:text-plum-900"
        >
          <SlidersHorizontal className="size-4" strokeWidth={2.25} />
          <T en="Filters">ফিল্টার</T>
          {activeCount > 0 && (
            <span className="flex size-5 items-center justify-center rounded-full bg-coral-500 text-xs font-extrabold text-white">
              {activeCount}
            </span>
          )}
        </button>

        <div className="flex items-center gap-2">
          <span className="hidden text-xs font-bold text-plum-400 sm:inline"><T en={`${sorted.length} combos`}>{`${sorted.length}টি কম্বো`}</T></span>
          <div className="relative">
            <button
              type="button"
              onClick={() => setSortOpen((open) => !open)}
              className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-plum-700 shadow-sm ring-1 ring-plum-100 transition-[box-shadow,color,border-color] duration-200 hover:shadow-[var(--shadow-soft)] hover:ring-coral-300 hover:text-plum-900"
            >
              <ArrowDownUp className="size-4" strokeWidth={2.25} />
              <span className="hidden sm:inline">{t("সাজান:", "Sort:")}</span> {label(sortLabel)}
              <ChevronDown className={`size-4 transition-transform ${sortOpen ? "rotate-180" : ""}`} strokeWidth={2.5} />
            </button>
            {sortOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setSortOpen(false)} />
                <div className="absolute right-0 z-50 mt-2 w-56 overflow-hidden rounded-2xl bg-white py-1 shadow-[var(--shadow-lift)] ring-1 ring-plum-100">
                  {SORTS.map((option) => (
                    <button
                      key={option.key}
                      type="button"
                      onClick={() => {
                        setSort(option.key);
                        setSortOpen(false);
                      }}
                      className={`flex w-full items-center justify-between px-4 py-2.5 text-left text-sm font-semibold transition-colors hover:bg-plum-50 ${
                        sort === option.key ? "text-coral-600" : "text-plum-700"
                      }`}
                    >
                      {label(option.label)}
{sort === option.key && <Check className="size-4" strokeWidth={3} />}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {activeCount > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          {(minPrice || maxPrice) && (
            <Chip
              label={`৳${minPrice || "0"} – ${maxPrice ? `৳${maxPrice}` : "∞"}`}
              onRemove={() => {
                setMinPrice("");
                setMaxPrice("");
              }}
            />
          )}
          {inStockOnly && <Chip label={t("স্টকে আছে", "In stock")} onRemove={() => setInStockOnly(false)} />}
          {onSale && <Chip label={t("বাড়তি ছাড়", "Extra discount")} onRemove={() => setOnSale(false)} />}
          {freeShipping && <Chip label={t("ফ্রি ডেলিভারি", "Free delivery")} onRemove={() => setFreeShipping(false)} />}
          {minRating && <Chip label={t(`${minRating}★ বা তার বেশি`, `${minRating}★ & above`)} onRemove={() => setMinRating("")} />}
          {age && ageOptions[age] && <Chip label={t(`বয়স: ${ageOptions[age]}`, `Age: ${ageOptions[age]}`)} onRemove={() => setAge("")} />}
          <button type="button" onClick={clearAll} className="text-xs font-bold text-plum-400 underline hover:text-coral-500">
            <T en="Clear all">সব মুছুন</T>
          </button>
        </div>
      )}

      {sorted.length > 0 ? (
        <ProductGrid products={sorted} respectStockFilter={false} />
      ) : (
        <div className="flex flex-col items-center gap-2 rounded-3xl bg-white p-12 text-center shadow-[var(--shadow-soft)] ring-1 ring-plum-100/50">
          <PackageOpen className="size-10 text-plum-200" strokeWidth={1.5} />
          <p className="text-sm font-semibold text-plum-500">{t("এই ফিল্টারে কোনো কম্বো মিলল না।", "No combo offers match these filters.")}</p>
          <button type="button" onClick={clearAll} className="mt-2 rounded-full bg-plum-600 px-5 py-2.5 text-sm font-extrabold text-white transition-colors hover:bg-plum-700">
            <T en="Clear filters">ফিল্টার মুছুন</T>
          </button>
        </div>
      )}

      {filterOpen && (
        <div ref={filterDialogRef} tabIndex={-1} className="fixed inset-0 z-[70]" role="dialog" aria-modal="true" aria-label={t("কম্বো ফিল্টার", "Combo filters")}>
          <div className="absolute inset-0 bg-plum-900/40 backdrop-blur-sm" onClick={() => setFilterOpen(false)} />
          <div className="absolute inset-x-0 bottom-0 max-h-[85dvh] overflow-y-auto rounded-t-3xl bg-white pb-[env(safe-area-inset-bottom)] shadow-2xl sm:inset-y-0 sm:right-0 sm:left-auto sm:max-h-none sm:w-[24rem] sm:rounded-none">
            <div className="sticky top-0 flex items-center justify-between border-b border-plum-100 bg-white px-5 py-4">
              <h2 className="font-heading text-lg font-bold text-plum-800"><T en="Filters">ফিল্টার</T></h2>
              <button type="button" onClick={() => setFilterOpen(false)} aria-label={t("বন্ধ করুন", "Close")} className="rounded-full p-1.5 text-plum-500 hover:bg-plum-50">
                <X className="size-5" strokeWidth={2.5} />
              </button>
            </div>

            <div className="space-y-6 px-5 py-5">
              <Section title={t("দাম", "Price")}>
                <div className="flex flex-wrap gap-2">
                  {PRICE_PRESETS.map((preset) => (
                    <PillToggle
                      key={label(preset.label)}
active={minPrice === preset.min && maxPrice === preset.max}
                      onClick={() => {
                        setMinPrice(preset.min);
                        setMaxPrice(preset.max);
                      }}
                    >
                      {label(preset.label)}
</PillToggle>
                  ))}
                </div>
                <div className="mt-3 flex items-center gap-2">
                  <input type="number" inputMode="numeric" min={0} placeholder={t("সর্বনিম্ন ৳", "Min ৳")} value={minPrice} onChange={(event) => setMinPrice(event.target.value)} className="w-full rounded-xl border border-plum-100 px-3 py-2 text-sm font-semibold text-plum-700 outline-none" />
                  <span className="text-plum-400">–</span>
                  <input type="number" inputMode="numeric" min={0} placeholder={t("সর্বোচ্চ ৳", "Max ৳")} value={maxPrice} onChange={(event) => setMaxPrice(event.target.value)} className="w-full rounded-xl border border-plum-100 px-3 py-2 text-sm font-semibold text-plum-700 outline-none" />
                </div>
              </Section>

              <Section title={t("ক্রেতাদের রেটিং", "Customer rating")}>
                <div className="flex flex-wrap gap-2">
                  {["4", "3"].map((rating) => (
                    <PillToggle key={rating} active={minRating === rating} onClick={() => setMinRating(minRating === rating ? "" : rating)}>
                      {rating}★ & above
                    </PillToggle>
                  ))}
                </div>
              </Section>

              {Object.keys(ageOptions).length > 0 && (
                <Section title={t("বয়স", "Recommended age")}>
                  <div className="flex flex-wrap gap-2">
                    {Object.entries(ageOptions).map(([key, label]) => (
                      <PillToggle key={key} active={age === key} onClick={() => setAge(age === key ? "" : key)}>
                        {label}
                      </PillToggle>
                    ))}
                  </div>
                </Section>
              )}

              <Section title={t("স্টক ও অফার", "Availability & offers")}>
                <div className="flex flex-col gap-2">
                  <CheckRow label={t("শুধু স্টকে থাকা পণ্য", "In stock only")} checked={inStockOnly} onChange={setInStockOnly} />
                  <CheckRow label={t("বাড়তি ছাড়", "Extra price discount")} checked={onSale} onChange={setOnSale} />
                  <CheckRow label={t("ফ্রি ডেলিভারি আছে", "Free delivery included")} checked={freeShipping} onChange={setFreeShipping} />
                </div>
              </Section>
            </div>

            <div className="sticky bottom-0 flex gap-3 border-t border-plum-100 bg-white px-5 py-4">
              <button type="button" onClick={clearAll} className="flex-1 rounded-full py-3 text-sm font-extrabold text-plum-600 ring-1 ring-plum-200 hover:bg-plum-50">
                <T en="Clear all">সব মুছুন</T>
              </button>
              <button type="button" onClick={() => setFilterOpen(false)} className="flex-1 rounded-full bg-coral-500 py-3 text-sm font-extrabold text-white shadow-[var(--shadow-coral)] hover:bg-coral-600">
                Show {sorted.length} results
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Chip({ label, onRemove }: { label: string; onRemove: () => void }) {
  const t = useT();
  return (
    <span className="flex items-center gap-1.5 rounded-full bg-coral-50 px-3 py-1.5 text-xs font-bold text-coral-600">
      {label}
      <button type="button" onClick={onRemove} aria-label={t(`${label} সরান`, `Remove ${label}`)} className="rounded-full hover:bg-coral-100">
        <X className="size-3.5" strokeWidth={2.5} />
      </button>
    </span>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="mb-2.5 text-xs font-extrabold text-plum-400">{title}</h3>
      {children}
    </div>
  );
}

function PillToggle({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
        active ? "bg-coral-500 text-white" : "bg-plum-50 text-plum-600 hover:bg-plum-100"
      }`}
    >
      {children}
    </button>
  );
}

function CheckRow({ label, checked, onChange }: { label: string; checked: boolean; onChange: (value: boolean) => void }) {
  return (
    <button type="button" onClick={() => onChange(!checked)} className="flex items-center gap-2.5 py-1 text-left">
      <span className={`flex size-5 items-center justify-center rounded-md transition-colors ${checked ? "bg-coral-500" : "ring-1 ring-plum-300"}`}>
        {checked && <Check className="size-3.5 text-white" strokeWidth={3} />}
      </span>
      <span className="text-sm font-semibold text-plum-700">{label}</span>
    </button>
  );
}
