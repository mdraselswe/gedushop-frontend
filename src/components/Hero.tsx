import Link from "@/components/Link";
import HeroScene from "./HeroScene";
import { T } from "@/lib/i18n";

export default function Hero() {
  return (
    <section className="grid items-end overflow-hidden rounded-blob bg-sky-100 md:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
      <div className="px-5 pt-6 sm:px-8 md:self-center md:py-10 lg:pl-10">
        {/* Heights reserved for the lines each wraps to, so the font swap moves nothing. */}
        <h1 className="min-h-[2.5em] max-w-[17ch] font-heading text-[2rem] font-bold leading-[1.25] sm:min-h-[3.75em] text-plum-900 sm:text-5xl">
          <T en="Toys, clothes and everything for your baby">বাচ্চাদের খেলনা, পোশাক আর যত্নের সবকিছু</T>
        </h1>
        <p className="mt-3 min-h-[3.25em] max-w-[38ch] text-base leading-relaxed text-plum-700 sm:text-lg">
          <T en="Cash on delivery all over Bangladesh. Pay only when it reaches you.">সারা বাংলাদেশে ক্যাশ অন ডেলিভারি। হাতে পেয়ে তারপর দাম দিন।</T>
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link href="/shop" className="toy-press rounded-full bg-coral-500 px-6 py-3 font-bold text-white hover:bg-coral-600">
            <T en="Start shopping">কেনাকাটা শুরু করুন</T>
          </Link>
          <Link href="/combos" className="toy-press rounded-full bg-white px-6 py-3 font-bold text-plum-800">
            <T en="See combo offers">কম্বো অফার দেখুন</T>
          </Link>
        </div>
      </div>
      <HeroScene />
    </section>
  );
}
