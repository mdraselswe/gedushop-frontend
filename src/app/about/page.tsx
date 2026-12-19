import type { Metadata } from "next";
import { alternatesFor } from "@/lib/localePath";
import Image from "next/image";
import Link from "@/components/Link";
import { BadgeCheck, Banknote, HeartHandshake, Truck } from "lucide-react";
import Reveal from "@/components/Reveal";
import GeduPicture from "@/components/GeduPicture";
import { T } from "@/lib/i18n";
import { ADDRESS_BN, ADDRESS_EN } from "@/lib/contact";

export const metadata: Metadata = {
  title: "About Us — আমাদের কথা",
  description: "GeduShop বাচ্চাদের জিনিসের একটি বাংলাদেশি অনলাইন দোকান। ন্যায্য দাম আর সারা দেশে ক্যাশ অন ডেলিভারি। GeduShop — a Bangladeshi baby & kids store.",
  alternates: alternatesFor("/about/"),
};

const VALUES = [
  { Icon: BadgeCheck, title: <T en="Quality checked">দেখে শুনে পাঠাই</T>, text: <T en="We inspect stock and packing before dispatch and clearly show the product information available to us.">পাঠানোর আগে পণ্য আর প্যাকিং দেখে নিই। পণ্য সম্পর্কে আমরা যা জানি, তা পরিষ্কার করে লিখে দিই।</T>, key: "quality" },
  { Icon: Banknote, title: <T en="Flexible payment">হাতে পেয়ে দাম দিন</T>, text: <T en="Cash on Delivery is available, and bKash may be offered when enabled at checkout.">ক্যাশ অন ডেলিভারি আছে। চালু থাকলে অর্ডারের সময় বিকাশেও দিতে পারবেন।</T>, key: "pay" },
  { Icon: Truck, title: <T en="Nationwide delivery">সারা দেশে ডেলিভারি</T>, text: <T en="We deliver to every district in Bangladesh — city or village.">শহর হোক বা গ্রাম, বাংলাদেশের সব জেলায় পণ্য পৌঁছে দিই।</T>, key: "delivery" },
  { Icon: HeartHandshake, title: <T en="Fair prices">ন্যায্য দাম</T>, text: <T en="Honest pricing on baby items and toys, with no hidden charges.">যে দাম দেখছেন সেটাই দাম। বাড়তি কোনো লুকানো চার্জ নেই।</T>, key: "price" },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 pb-8 pt-4">
      {/* Hero */}
      <section className="page-banner bg-sun-100 p-7 md:p-10">
        <GeduPicture mood="happy" className="page-banner-gedu" />
        <div className="relative z-10 flex flex-col items-start gap-4 md:flex-row md:items-center md:gap-6">
          <span className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-white p-2 shadow-sm md:size-20">
            <Image src="/logo-light.webp" alt="GeduShop" width={277} height={200} className="h-[52px] w-auto" />
          </span>
          <div>
            <h1 className="font-heading text-3xl font-bold md:text-4xl"><T en="About GeduShop">GeduShop-এর কথা</T></h1>
            <p className="mt-2 max-w-[46ch] text-sm leading-relaxed opacity-95 md:text-base">
              <T en="A Bangladeshi online shop for baby items, toys and kids essentials — safe, fun and fairly priced.">বাচ্চাদের খেলনা, পোশাক আর দরকারি জিনিসের বাংলাদেশি অনলাইন দোকান।</T>
            </p>
          </div>
        </div>
      </section>

      {/* Story */}
      <Reveal className="mt-6" as="section">
        <div className="fancy-surface rounded-2xl p-6 text-sm leading-relaxed text-plum-600 md:p-8 md:text-base">
          <p>
            <T en="GeduShop is a Bangladesh-based online shop focused on practical baby items, toys and kids essentials. We select products using the information available from suppliers, inspect stock and packing, and aim to present materials, sizes and suitable ages clearly so parents can make an informed choice.">GeduShop বাচ্চাদের কাজে লাগে এমন জিনিস, খেলনা আর দৈনন্দিন দরকারি পণ্য নিয়ে কাজ করে। সাপ্লায়ারের দেওয়া তথ্য দেখে পণ্য বাছাই করি, পণ্য আর প্যাকিং নিজেরা দেখে নিই। উপাদান, মাপ আর কোন বয়সের জন্য মানানসই, তা পরিষ্কার করে লিখে রাখি, যাতে আপনি বুঝেশুনে কিনতে পারেন।</T>
          </p>
          <p className="mt-4">
            <T en="Order from anywhere in Bangladesh without creating an account. Product prices, available payment choices and delivery charges are shown before you place the order, and our support channels remain open for questions before and after purchase.">অ্যাকাউন্ট ছাড়াই বাংলাদেশের যেকোনো জায়গা থেকে অর্ডার করতে পারবেন। অর্ডার করার আগেই পণ্যের দাম, ডেলিভারি চার্জ আর দাম দেওয়ার উপায় দেখতে পাবেন। কেনার আগে বা পরে কিছু জানার থাকলে আমাদের জিজ্ঞেস করুন।</T>
          </p>
          <p className="mt-4">
            <T en={`We are based in ${ADDRESS_EN}, and deliver to every district in Bangladesh.`}>{`আমাদের ঠিকানা ${ADDRESS_BN}। বাংলাদেশের সব জেলায় ডেলিভারি দিই।`}</T>
          </p>
        </div>
      </Reveal>

      {/* Values */}
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {VALUES.map(({ Icon, title, text, key }, i) => (
          <Reveal key={key} index={i}>
            <div className="fancy-surface flex h-full gap-4 rounded-2xl p-5 transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-coral-200 hover:shadow-[var(--shadow-lift)]">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-coral-50 text-coral-500">
                <Icon className="size-5" strokeWidth={2.25} />
              </span>
              <div>
                <h3 className="font-heading text-base font-semibold text-plum-800">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-plum-500">{text}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      {/* CTA */}
      <div className="mt-8 flex flex-col items-center gap-3 rounded-3xl bg-plum-50/60 p-8 text-center ring-1 ring-plum-100/50">
        <h2 className="font-heading text-xl font-bold text-plum-800">
          <T en="Ready to shop for your little one?">আপনার সোনামণির জন্য কিছু দেখবেন?</T>
        </h2>
        <Link
          href="/shop"
          className="rounded-full bg-coral-500 px-8 py-3 text-sm font-extrabold text-white shadow-[var(--shadow-coral)] transition-all hover:bg-coral-600 active:scale-[0.98]"
        >
          <T en="Browse Products">পণ্য দেখুন</T>
        </Link>
      </div>
    </div>
  );
}
