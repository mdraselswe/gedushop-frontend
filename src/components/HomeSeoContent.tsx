import Link from "@/components/Link";
import JsonLd from "@/components/JsonLd";
import { HelpCircle, PackageCheck, Sparkles, ShieldCheck, Truck } from "lucide-react";
import { T } from "@/lib/i18n";

const categories = [
  { href: "/category/toys/", label: "বাচ্চাদের খেলনা", en: "Kids toys", desc: "পুতুল, গাড়ি আর ছোট বাবুদের খেলনা (babuder khelna)", enDesc: "Dolls, cars and activity toys" },
  { href: "/category/education/", label: "শিক্ষামূলক খেলনা", en: "Educational toys", desc: "কথা বলা বই, পাজল আর লেখার প্যাড", enDesc: "Talking books, puzzles and writing pads" },
  { href: "/category/baby-clothing/", label: "বাচ্চাদের জামাকাপড়", en: "Baby clothing", desc: "আরামদায়ক সুতি পোশাক আর বেবি ড্রেস", enDesc: "Comfortable cotton clothes and baby dresses" },
  { href: "/category/feeding-nursing/", label: "বাবুকে খাওয়ানোর জিনিস", en: "Feeding essentials", desc: "ফিডিং বোতল আর সিলিকন বাটি", enDesc: "Feeding bottles and silicone bowls" },
  { href: "/category/school-stationery-supplies/", label: "স্কুল ও স্টেশনারি", en: "School supplies", desc: "কার্টুনের স্টেশনারি সেট, কলম আর স্কুলের জিনিস", enDesc: "Cartoon stationery sets, pens and school kits" },
  { href: "/category/combo-offers/", label: "কম্বো অফার", en: "Combo offers", desc: "কয়েকটি পণ্য একসাথে, দামও কম", enDesc: "Several products together at a lower price" },
];

const faqs = [
  {
    q: "GeduShop থেকে কীভাবে অর্ডার করব?",
    a: "পছন্দের পণ্যে \"এখনই কিনুন\" বা \"কার্টে রাখুন\" চাপুন। এরপর নাম, ঠিকানা আর মোবাইল নম্বর দিয়ে অর্ডার করুন। আগে টাকা দিতে হবে না।",
    qEn: "How do I order from GeduShop?",
    aEn: "Choose a product and tap Buy Now or Add to Cart. Then enter your name, address and phone number to place the order. No advance payment needed.",
  },
  {
    q: "সারা বাংলাদেশে ক্যাশ অন ডেলিভারি আছে?",
    a: "হ্যাঁ, আছে। পণ্য হাতে পেয়ে দেখে তারপর দাম দেবেন। ঢাকায় ডেলিভারি চার্জ ৳80, ঢাকার বাইরে ৳120।",
    qEn: "Is cash on delivery available all over Bangladesh?",
    aEn: "Yes. See the product when it arrives, then pay. Delivery costs ৳80 inside Dhaka and ৳120 outside.",
  },
  {
    q: "খেলনাগুলো বাবুর জন্য নিরাপদ তো?",
    a: "আমরা বাচ্চাদের কথা মাথায় রেখে পণ্য বাছাই করি, আর পাঠানোর আগে দেখে নিই। পণ্যের পেজে উপাদান আর বয়স লেখা থাকে। ভাঙা বা ভুল পণ্য এলে ৩ দিনের মধ্যে জানালে আমরা সমাধান করে দিই।",
    qEn: "Are the toys safe for my baby?",
    aEn: "We choose products with children in mind and check them before dispatch. Each product page lists materials and age. If an item arrives broken or wrong, tell us within 3 days and we will sort it out.",
  },
  {
    q: "অর্ডার পেতে কত দিন লাগে?",
    a: "কনফার্ম হওয়ার পর ঢাকায় সাধারণত ১-২ কর্মদিবস, ঢাকার বাইরে ৩-৫ কর্মদিবস লাগে।",
    qEn: "How long does delivery take?",
    aEn: "After confirmation, usually 1–2 working days inside Dhaka and 3–5 working days outside.",
  },
];

const FEATURES = [
  { Icon: ShieldCheck, title: "দেখে শুনে পাঠাই", en: "Checked before dispatch", text: "বাচ্চাদের কথা ভেবে বাছাই করা পণ্য, পাঠানোর আগে দেখে নিই।", enText: "Chosen with children in mind and checked before we send them." },
  { Icon: Truck, title: "ক্যাশ অন ডেলিভারি", en: "Cash on delivery", text: "সারা দেশে পণ্য হাতে পেয়ে তারপর দাম দিন।", enText: "Pay when it reaches you, anywhere in the country." },
  { Icon: PackageCheck, title: "সহজ রিটার্ন", en: "Easy returns", text: "ভুল বা ভাঙা পণ্য এলে ৩ দিনের মধ্যে জানান।", enText: "Tell us within 3 days if an item arrives wrong or broken." },
];

export default function HomeSeoContent() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };

  const faqSchemaEn = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.qEn,
      acceptedAnswer: { "@type": "Answer", text: faq.aEn },
    })),
  };

  return (
    <section className="section-offscreen space-y-6 [--offscreen-height:2000px]">
      <JsonLd data={faqSchema} en={faqSchemaEn} />

      <div className="fancy-surface relative overflow-hidden rounded-[1.75rem] p-5 sm:p-7 md:p-8">
        <span
          aria-hidden
          className="absolute -right-12 -top-16 size-48 rounded-full bg-coral-100/40 blur-3xl pointer-events-none"
        />

        <div className="max-w-4xl">
          <span className="section-kicker">
            <Sparkles className="size-3" /> <T en="Baby shop in Bangladesh">বাংলাদেশের বেবি শপ</T>
          </span>
          <h2 className="mt-2 font-heading text-xl font-bold text-plum-800 md:text-2xl lg:text-3xl">
            <T en="Toys, clothes and everyday things for your baby, all at GeduShop">
              বাচ্চাদের খেলনা, পোশাক আর দরকারি সবকিছু এক জায়গায়
            </T>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-plum-600 sm:text-base">
            <T en={<><strong>GeduShop</strong> is an online baby shop for parents in Bangladesh. You will find kids toys, soft clothes for newborns and toddlers, feeding items and learning toys here, with cash on delivery nationwide.</>}>
              <strong>GeduShop (গেদুশপ)</strong> বাংলাদেশের মা-বাবাদের জন্য একটি অনলাইন বেবি শপ। এখানে পাবেন
              বাচ্চাদের খেলনা, নবজাতক ও ছোট বাবুদের আরামদায়ক জামাকাপড়, খাওয়ানোর জিনিস আর শেখার খেলনা।
              সারা দেশে ক্যাশ অন ডেলিভারিতে অর্ডার করতে পারবেন।
            </T>
          </p>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {FEATURES.map(({ Icon, title, en, text, enText }) => (
            <div key={title} className="flex items-start gap-3 rounded-2xl border border-plum-100/70 bg-white/80 p-4">
              <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-coral-50 text-coral-500">
                <Icon className="size-5" />
              </div>
              <div>
                <h3 className="font-heading text-sm font-semibold text-plum-800"><T en={en}>{title}</T></h3>
                <p className="mt-0.5 text-xs text-plum-500"><T en={enText}>{text}</T></p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6">
          <h3 className="font-heading text-sm font-semibold text-plum-400">
            <T en="Popular collections">জনপ্রিয় ক্যাটাগরি</T>
          </h3>
          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((c) => (
              <Link
                key={c.href}
                href={c.href}
                className="group rounded-xl border border-plum-100/70 bg-white/70 p-3.5 transition-all duration-200 hover:border-coral-200 hover:bg-white hover:shadow-[var(--shadow-soft)]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-heading text-sm font-semibold text-plum-800 group-hover:text-coral-600 transition-colors">
                    <T en={c.en}>{c.label}</T>
                  </span>
                  <span className="text-xs text-coral-400 transition-transform group-hover:translate-x-0.5">→</span>
                </div>
                <p className="mt-1 text-xs text-plum-500"><T en={c.enDesc}>{c.desc}</T></p>
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-6 border-t border-plum-100/60 pt-5 text-xs leading-relaxed text-plum-500 space-y-2">
          <p>
            <T en={<><strong>Toys and learning items:</strong> The right toy helps a little one grow. GeduShop has talking books, magic water drawing books, puzzles for different ages and creative toys at fair prices.</>}>
              <strong>খেলনা আর শেখার জিনিস:</strong> ঠিক খেলনাটি ছোট বাবুর বেড়ে ওঠায় অনেক কাজে দেয়। GeduShop-এ পাবেন
              কথা বলা বই, ম্যাজিক ওয়াটার ড্রয়িং বুক, নানা বয়সের পাজল আর সৃজনশীল খেলনা। সাশ্রয়ী দামে <em>babuder khelna</em> বা baby toys খুঁজলে দেখে নিন।
            </T>
          </p>
          <p>
            <T en={<><strong>Baby clothes:</strong> Soft skin needs soft, comfortable cotton. Our collection has clothes for newborns and for boys and girls of different ages.</>}>
              <strong>বেবি ড্রেস ও জামাকাপড়:</strong> বাবুর নরম ত্বকে নরম সুতি কাপড়ই আরাম দেয়। নবজাতক থেকে শুরু করে নানা বয়সের ছেলে ও মেয়ে বাবুদের পোশাক পাবেন।
            </T>
          </p>
        </div>

        <p className="mt-4 text-xs text-plum-400">
          <T en="For more about orders and products, see our ">অর্ডার বা পণ্য নিয়ে আরও জানতে দেখুন{" "}</T>
          <Link href="/delivery/" className="font-bold text-coral-600 hover:underline">
            <T en="delivery information">ডেলিভারির তথ্য</T>
          </Link>
          ,{" "}
          <Link href="/return-policy/" className="font-bold text-coral-600 hover:underline">
            <T en="return policy">রিটার্নের নিয়ম</T>
          </Link>{" "}
          <T en="or">অথবা</T>{" "}
          <Link href="/contact/" className="font-bold text-coral-600 hover:underline">
            <T en="contact us">আমাদের সাথে কথা বলুন</T>
          </Link>
          <T en=".">।</T>
        </p>
      </div>

      <div className="fancy-surface rounded-[1.75rem] p-5 sm:p-7">
        <div className="flex items-center gap-2 text-plum-800">
          <HelpCircle className="size-5 text-coral-500" />
          <h2 className="font-heading text-lg font-bold md:text-xl">
            <T en="Common questions">সাধারণ প্রশ্ন ও উত্তর</T>
          </h2>
        </div>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {faqs.map((faq) => (
            <div
              key={faq.q}
              className="rounded-xl border border-plum-100/70 bg-white/70 p-4 transition-colors hover:bg-white"
            >
              <h3 className="font-heading text-sm font-semibold text-plum-800">
                <T en={faq.qEn}>{faq.q}</T>
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-plum-600">
                <T en={faq.aEn}>{faq.a}</T>
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
