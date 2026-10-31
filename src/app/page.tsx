import type { Metadata } from "next";
import Link from "@/components/Link";
import { ArrowRight } from "lucide-react";
import CategoryShelf from "@/components/CategoryShelf";
import GeduBaby from "@/components/GeduBaby";
import Hero from "@/components/Hero";
import ProductBrowser from "@/components/ProductBrowser";
import RecentlyViewed from "@/components/RecentlyViewed";
import TrustBar from "@/components/TrustBar";
import HomeSeoContent from "@/components/HomeSeoContent";
import { getCategories, getProductsPaged } from "@/lib/wp";
import { productCardPayloads } from "@/lib/productCardPayload";

export const metadata: Metadata = {
  title: "বাচ্চাদের খেলনা, বেবি ড্রেস ও Baby Toys, Kids Items in Bangladesh",
  description:
    "বাংলাদেশে বাচ্চাদের সেরা খেলনা (Baby Toys), পোশাক (Baby Clothing) ও প্রয়োজনীয় কিডস আইটেম কিনুন GeduShop থেকে। সাশ্রয়ী দাম ও সারা দেশে ক্যাশ অন ডেলিভারি।",
  keywords: [
    "বাচ্চাদের খেলনা",
    "babuder khelna",
    "baby toys",
    "kids toys bd",
    "baby cloth",
    "baby dress bd",
    "বাচ্চাদের জামাকাপড়",
    "baby shop bd",
    "educational toys bd",
    "gedushop",
    "গেদুশপ",
  ],
  alternates: { canonical: "/" },
};

async function PopularProducts() {
  // Do not publish an empty homepage when WordPress is temporarily down.
  // The build fetch already retries; if it still fails, keeping the current
  // production deployment is safer than replacing it with "No products".
  const { products, total } = await getProductsPaged({ perPage: 12, orderby: "popularity" });

  return <ProductBrowser initialProducts={productCardPayloads(products)} initialTotal={total} defaultSort="popularity" priorityCount={0} perPage={12} gridOnly />;
}

export default async function HomePage() {
  const categories = await getCategories();

  return (
    <div className="space-y-5 px-3 pb-4 pt-5 sm:space-y-6 sm:px-4 lg:px-3">
      <Hero />
      <CategoryShelf categories={categories} />
      <TrustBar />
      <section className="space-y-4">
        <div className="flex items-center gap-2 pt-2">
          <GeduBaby mood="happy" className="size-14 shrink-0 sm:size-16" />
          <div lang="bn" className="min-w-0 flex-1">
            <h2 className="font-heading text-2xl font-bold leading-tight text-plum-900 md:text-3xl">এখন সবচেয়ে জনপ্রিয়</h2>
            <p className="text-sm text-plum-600">এই সপ্তাহে মা-বাবাদের পছন্দ</p>
          </div>
          <Link href="/shop" lang="bn" className="flex shrink-0 items-center gap-1 text-sm font-bold text-coral-600 hover:underline">
            সব দেখুন <ArrowRight className="size-4" strokeWidth={2.5} />
          </Link>
        </div>
        <PopularProducts />
        <div className="flex justify-center pt-2">
          <Link href="/shop" lang="bn" className="toy-press rounded-full bg-plum-600 px-6 py-3 font-bold text-white [--lip:var(--color-plum-800)] hover:bg-plum-500">
            সব পণ্য দেখুন
          </Link>
        </div>
      </section>
      <section lang="bn" className="grid gap-3 sm:grid-cols-2">
        <Link href="/play" className="wiggle-on-hover flex items-center gap-3 rounded-3xl bg-bubble-100 p-4">
          <GeduBaby mood="wave" className="wiggle-target size-16 shrink-0" />
          <span>
            <span className="block font-heading text-xl font-bold text-plum-900">গেদুর খেলাঘর</span>
            <span className="block text-sm text-plum-700">রং করা, বর্ণ শেখা আর মজার গেম</span>
          </span>
        </Link>
        <Link href="/gift-finder" className="wiggle-on-hover flex items-center gap-3 rounded-3xl bg-sun-100 p-4">
          <GeduBaby mood="wow" className="wiggle-target size-16 shrink-0" />
          <span>
            <span className="block font-heading text-xl font-bold text-plum-900">উপহার খুঁজে দিই?</span>
            <span className="block text-sm text-plum-700">বয়স আর বাজেট বলুন, পণ্য দেখাব</span>
          </span>
        </Link>
      </section>
      <HomeSeoContent />
      <RecentlyViewed />
    </div>
  );
}
