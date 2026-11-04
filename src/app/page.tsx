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

const GAMES = ["🎨", "📖", "🔢", "🎈", "🧩", "🌙"];

/** The free games, high on the page: on a phone this is where most people first learn they exist. */
function PlayBanner() {
  return (
    <Link
      href="/play"
      className="wiggle-on-hover relative flex items-center gap-3 overflow-hidden rounded-3xl bg-gradient-to-br from-sun-100 via-bubble-100 to-sky-100 p-4 ring-2 ring-white sm:gap-5 sm:p-6"
    >
      <GeduPicture mood="wave" className="wiggle-target size-20 shrink-0 sm:size-28" />
      <span className="min-w-0 flex-1">
        <span className="inline-block rounded-full bg-coral-500 px-2.5 py-0.5 text-xs font-bold text-white"><T en="Free">ফ্রি</T></span>
        <span className="mt-1 block font-heading text-xl font-bold leading-tight text-plum-900 sm:text-3xl">
          <T en="Gedu's play area: games that teach">গেদুর খেলাঘর: খেলতে খেলতে শেখা</T>
        </span>
        <span className="mt-0.5 block text-sm text-plum-700 sm:text-base">
          <T en="12+ games for little ones, no app needed">বাবুর জন্য ১২টার বেশি খেলা, কোনো অ্যাপ লাগে না</T>
        </span>
        <span aria-hidden className="mt-2 flex flex-wrap items-center gap-1.5 text-lg sm:text-xl">
          {GAMES.map((g, i) => (
            // Four fit beside the button on a phone; the rest join on wider screens.
            <span key={g} className={`${i > 3 ? "hidden sm:flex" : "flex"} size-8 items-center justify-center rounded-xl bg-white/80 sm:size-9`}>{g}</span>
          ))}
          <span className="ml-1 rounded-full bg-plum-800 px-3 py-1 text-sm font-bold text-white">
            <T en="Play now">এখনই খেলুন</T>
          </span>
        </span>
      </span>
    </Link>
  );
}

export default async function HomePage() {
  const categories = await getCategories();

  return (
    <div className="space-y-5 px-3 pb-4 pt-5 sm:space-y-6 sm:px-4 lg:px-3">
      <Hero />
      <CategoryShelf categories={categories} />
      <PlayBanner />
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
      <section>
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
