import Link from "@/components/Link";
import HeroScene from "./HeroScene";

export default function Hero() {
  return (
    <section className="grid items-end overflow-hidden rounded-blob bg-sky-100 md:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
      <div className="px-5 pt-6 sm:px-8 md:self-center md:py-10 lg:pl-10">
        {/* Heights reserved for the two lines each wraps to, so the font swap moves nothing. */}
        <h1 lang="bn" className="min-h-[2.3em] max-w-[17ch] font-heading text-[2rem] font-bold leading-[1.15] text-plum-900 sm:text-5xl">
          বাচ্চাদের খেলনা, পোশাক আর যত্নের সবকিছু
        </h1>
        <p lang="bn" className="mt-3 min-h-[3.25em] max-w-[38ch] text-base leading-relaxed text-plum-700 sm:text-lg">
          সারা বাংলাদেশে ক্যাশ অন ডেলিভারি। হাতে পেয়ে তারপর দাম দিন।
        </p>
        <div lang="bn" className="mt-5 flex flex-wrap gap-3">
          <Link href="/shop" className="toy-press rounded-full bg-coral-500 px-6 py-3 font-bold text-white hover:bg-coral-600">
            কেনাকাটা শুরু করুন
          </Link>
          <Link href="/combos" className="toy-press rounded-full bg-white px-6 py-3 font-bold text-plum-800 [--lip:var(--color-sky-300)]">
            কম্বো অফার দেখুন
          </Link>
        </div>
      </div>
      <HeroScene />
    </section>
  );
}
