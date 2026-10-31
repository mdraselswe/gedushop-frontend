import type { Metadata } from "next";
import Link from "@/components/Link";
import GeduBaby from "@/components/GeduBaby";
import ScratchReward from "@/components/play/ScratchReward";
import { HOME_OG_IMAGE } from "@/lib/seo";

const title = "বাচ্চাদের খেলা — রং করা, বাংলা বর্ণ ও মজার গেম";
const description = "গেদুর সাথে খেলুন: ছবি রং করা ও প্রিন্ট, বাংলা বর্ণ শেখা, ছবি মেলানো আর বেলুন ফোটানোর ফ্রি গেম। ফোন বা কম্পিউটারে, কোনো ডাউনলোড ছাড়াই।";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/play/" },
  openGraph: { title, description, type: "website", images: [HOME_OG_IMAGE] },
};

const GAMES = [
  { href: "/play/coloring", name: "ছবি রং করি", about: "রং করুন, চাইলে প্রিন্টও করুন", icon: "🎨", tint: "bg-bubble-100" },
  { href: "/play/letters", name: "বর্ণ শিখি", about: "অ, আ, ক, খ আর তাদের ছবি", icon: "📖", tint: "bg-sun-100" },
  { href: "/play/match", name: "ছবি মেলাই", about: "শব্দের সাথে ছবি মেলান", icon: "🧩", tint: "bg-mint-100" },
  { href: "/play/balloons", name: "বেলুন ফোটাই", about: "ঠিক বর্ণের বেলুনে চাপ দিন", icon: "🎈", tint: "bg-sky-100" },
];

export default function PlayPage() {
  return (
    <div lang="bn" className="mx-auto max-w-4xl space-y-5 px-3 pb-8 pt-4 sm:px-4">
      <div className="page-banner bg-sun-100 p-5 md:p-7">
        <GeduBaby mood="wave" className="page-banner-gedu" />
        <h1 className="font-heading text-3xl font-bold md:text-4xl">গেদুর খেলাঘর</h1>
        <p className="mt-1 text-plum-700">বাবুকে কোলে নিয়ে একসাথে খেলুন। সব খেলা ফ্রি, কিছু ডাউনলোড করতে হবে না।</p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {GAMES.map((game) => (
          <Link key={game.href} href={game.href} className={`wiggle-on-hover flex items-center gap-4 rounded-3xl p-5 ${game.tint}`}>
            <span aria-hidden className="wiggle-target text-5xl">{game.icon}</span>
            <span>
              <span className="block font-heading text-2xl font-bold text-plum-900">{game.name}</span>
              <span className="block text-plum-700">{game.about}</span>
            </span>
          </Link>
        ))}
      </div>

      <ScratchReward />

      <Link href="/gift-finder" className="flex items-center gap-3 rounded-3xl border-2 border-plum-100 bg-white p-5 hover:border-coral-500">
        <span aria-hidden className="text-4xl">🎁</span>
        <span>
          <span className="block font-heading text-xl font-bold text-plum-900">উপহার খুঁজে দিই?</span>
          <span className="block text-plum-700">বয়স আর বাজেট বলুন, মানানসই পণ্য দেখাব।</span>
        </span>
      </Link>
    </div>
  );
}
