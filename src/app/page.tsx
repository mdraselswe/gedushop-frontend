import type { Metadata } from "next";
import { alternatesFor } from "@/lib/localePath";
import Link from "@/components/Link";
import { ArrowRight } from "lucide-react";
import CategoryShelf from "@/components/CategoryShelf";
import GeduPicture from "@/components/GeduPicture";
import Hero from "@/components/Hero";
import ProductBrowser from "@/components/ProductBrowser";
import RecentlyViewed from "@/components/RecentlyViewed";
import TrustBar from "@/components/TrustBar";
import HomeSeoContent from "@/components/HomeSeoContent";
import { getCategories, getProductsPaged } from "@/lib/wp";
import { productCardPayloads } from "@/lib/productCardPayload";
import { T } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "বাচ্চাদের খেলনা, বেবি ড্রেস ও Baby Toys, Kids Items in Bangladesh | GeduShop",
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
  alternates: alternatesFor("/"),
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
          <GeduPicture mood="happy" className="size-14 shrink-0 sm:size-16" />
          <div className="min-w-0 flex-1">
            <h2 className="font-heading text-2xl font-bold leading-tight text-plum-900 md:text-3xl"><T en="Most popular right now">এখন সবচেয়ে জনপ্রিয়</T></h2>
            <p className="text-sm text-plum-600"><T en="What parents are choosing this week">এই সপ্তাহে মা-বাবারা যা কিনছেন</T></p>
          </div>
          <Link href="/shop" className="flex shrink-0 items-center gap-1 text-sm font-bold text-coral-600 hover:underline">
            <T en="See all">সব দেখুন</T> <ArrowRight className="size-4" strokeWidth={2.5} />
          </Link>
        </div>
        <PopularProducts />
        <div className="flex justify-center pt-2">
          <Link href="/shop" className="toy-press rounded-full bg-plum-600 px-6 py-3 font-bold text-white hover:bg-plum-500">
            <T en="See all products">সব পণ্য দেখুন</T>
</Link>
        </div>
      </section>
      <section className="grid gap-3 sm:grid-cols-2">
        <Link href="/play" className="wiggle-on-hover flex items-center gap-3 rounded-3xl bg-bubble-100 p-4">
          <GeduPicture mood="wave" className="wiggle-target size-16 shrink-0" />
          <span>
            <span className="block font-heading text-xl font-bold text-plum-900"><T en="Gedu's play area">গেদুর খেলাঘর</T></span>
            <span className="block text-sm text-plum-700"><T en="Colouring, letters and fun games">রং করা, বর্ণ শেখা আর মজার গেম</T></span>
          </span>
        </Link>
        <Link href="/gift-finder" className="wiggle-on-hover flex items-center gap-3 rounded-3xl bg-sun-100 p-4">
          <GeduPicture mood="wow" className="wiggle-target size-16 shrink-0" />
          <span>
            <span className="block font-heading text-xl font-bold text-plum-900"><T en="Need a gift?">উপহার খুঁজে দিই?</T></span>
            <span className="block text-sm text-plum-700"><T en="Tell us the age and budget, we'll suggest">বয়স আর বাজেট বলুন, পণ্য দেখিয়ে দেব</T></span>
          </span>
        </Link>
      </section>
      <HomeSeoContent />
      <RecentlyViewed />
    </div>
  );
}
