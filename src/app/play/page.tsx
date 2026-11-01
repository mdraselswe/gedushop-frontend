import type { Metadata } from "next";
import { alternatesFor } from "@/lib/localePath";
import Link from "@/components/Link";
import GeduPicture from "@/components/GeduPicture";
import ScratchReward from "@/components/play/ScratchReward";
import { HOME_OG_IMAGE } from "@/lib/seo";
import { T } from "@/lib/i18n";

const title = "বাচ্চাদের খেলা — রং করা, বাংলা বর্ণ ও মজার গেম";
const description = "গেদুর সাথে খেলুন: ছবি রং করা ও প্রিন্ট, বাংলা বর্ণ শেখা, ছবি মেলানো আর বেলুন ফোটানোর ফ্রি গেম। ফোন বা কম্পিউটারে, কোনো ডাউনলোড ছাড়াই।";

export const metadata: Metadata = {
  title,
  description,
  alternates: alternatesFor("/play/"),
  openGraph: { title, description, type: "website", images: [HOME_OG_IMAGE] },
};

const GAMES = [
  { href: "/play/coloring", name: <T en="Colouring">ছবি রং করি</T>, about: <T en="Colour on screen, or print it">রং করুন, চাইলে প্রিন্টও করুন</T>, icon: "🎨", tint: "bg-bubble-100" },
  { href: "/play/letters", name: <T en="Bangla letters">বাংলা বর্ণ শিখি</T>, about: <T en="অ, আ, ক, খ with pictures">অ, আ, ক, খ আর তাদের ছবি</T>, icon: "📖", tint: "bg-sun-100" },
{ href: "/play/abc", name: <T en="English letters">ইংরেজি বর্ণ শিখি</T>, about: <T en="A to Z with pictures and sound">ছবি আর শব্দ শুনে A থেকে Z</T>, icon: "🔤", tint: "bg-sun-100" },
{ href: "/play/numbers", name: <T en="Numbers">সংখ্যা শিখি</T>, about: <T en="Count 1 to 20 in Bangla and English">বাংলা আর ইংরেজিতে ১ থেকে ২০ গোনা</T>, icon: "🔢", tint: "bg-sun-100" },
  { href: "/play/match", name: <T en="Match pictures">ছবি মেলাই</T>, about: <T en="Match each word to its picture">শব্দের সাথে ছবি মেলান</T>, icon: "🧩", tint: "bg-mint-100" },
  { href: "/play/balloons", name: <T en="Pop balloons">বেলুন ফোটাই</T>, about: <T en="Tap the balloon with the right letter">ঠিক বর্ণের বেলুনে চাপ দিন</T>, icon: "🎈", tint: "bg-sky-100" },
];

export default function PlayPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-5 px-3 pb-8 pt-4 sm:px-4">
      <div className="page-banner bg-sun-100 p-5 md:p-7">
        <GeduPicture mood="wave" className="page-banner-gedu" />
        <h1 className="font-heading text-3xl font-bold md:text-4xl"><T en="Gedu's play area">গেদুর খেলাঘর</T></h1>
        <p className="mt-1 text-plum-700"><T en="Sit with your little one and play together. Every game is free, with nothing to download.">বাবুকে কোলে নিয়ে একসাথে খেলুন। সব খেলা ফ্রি, কিছু ডাউনলোড করতে হবে না।</T></p>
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
          <span className="block font-heading text-xl font-bold text-plum-900"><T en="Need a gift?">উপহার খুঁজে দিই?</T></span>
          <span className="block text-plum-700"><T en="Tell us the age and budget and we'll suggest something.">বয়স আর বাজেট বলুন, মানানসই পণ্য দেখিয়ে দেব।</T></span>
        </span>
      </Link>
    </div>
  );
}
