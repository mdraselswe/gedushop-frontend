"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import ProductBrowser from "@/components/ProductBrowser";
import ShopSeoContent from "@/components/ShopSeoContent";
import type { StoreCategory, StoreProduct } from "@/lib/types";
import GeduPicture from "@/components/GeduPicture";
import { useT } from "@/lib/i18n";

interface Props {
  initialProducts: StoreProduct[];
  initialTotal: number;
  categories: StoreCategory[];
}

function ShopContent({
  initialProducts,
  initialTotal,
  categories,
  search,
  sale = false,
  sortParam,
  hasAdvanced = false,
}: Props & { search?: string; sale?: boolean; sortParam?: string | null; hasAdvanced?: boolean }) {
  const t = useT();
  const defaultSort =
    sortParam === "date" ||
    sortParam === "price_asc" ||
    sortParam === "price_desc" ||
    sortParam === "rating" ||
    sortParam === "discount" ||
    sortParam === "saving" ||
    sortParam === "title"
      ? sortParam
      : sortParam === "price"
        ? "price_asc"
        : search
          ? "relevance"
          : "popularity";
  const filtered = Boolean(search || sale || sortParam || hasAdvanced);
  const title = search
    ? t(`“${search}” খুঁজে পাওয়া পণ্য`, `Results for “${search}”`)
    : sale
      ? t("ফ্ল্যাশ সেল", "Flash Sales")
      : sortParam === "date"
        ? t("নতুন পণ্য", "New Arrivals")
        : t("বেবি পণ্য ও বাচ্চাদের খেলনা", "Shop Baby Products & Kids Toys");

  return (
    <div className="space-y-4 px-3 sm:px-4 lg:px-3 pt-3 sm:pt-4 lg:pt-3">
      <div className="page-banner bg-sky-100 px-5 py-5 sm:px-7 sm:py-6">
        <GeduPicture mood="happy" className="page-banner-gedu" />
        <h1 className="relative mt-1 font-heading text-2xl font-bold md:text-3xl">{title}</h1>
        <p className="relative mt-1 text-sm text-plum-700">{t("সারা বাংলাদেশে ক্যাশ অন ডেলিভারি", "Cash on delivery all over Bangladesh")}</p>
      </div>
      <ProductBrowser
        key={`${search ?? ""}|${sale ? "1" : ""}|${sortParam ?? ""}`}
        search={search}
        defaultSort={defaultSort}
        defaultOnSale={sale}
        categories={categories}
        initialProducts={filtered ? undefined : initialProducts}
        initialTotal={filtered ? undefined : initialTotal}
        paginationBase="/shop"
      />
      {!filtered && <ShopSeoContent categories={categories} />}
    </div>
  );
}

function ShopRoute({ initialProducts, initialTotal, categories }: Props) {
  const params = useSearchParams();
  return (
    <ShopContent
      initialProducts={initialProducts}
      initialTotal={initialTotal}
      categories={categories}
      search={params.get("search") ?? undefined}
      sale={params.get("sale") === "1"}
      sortParam={params.get("sort")}
      hasAdvanced={["stock", "free_delivery", "rating", "age", "min_price", "max_price", "category"].some((key) => params.has(key))}
    />
  );
}

export default function ShopClient(props: Props) {
  // The static exporter suspends useSearchParams. This complete fallback is the
  // exported HTML, so crawlers and no-JS visitors receive the real first page.
  return (
    <Suspense fallback={<ShopContent {...props} />}>
      <ShopRoute {...props} />
    </Suspense>
  );
}
