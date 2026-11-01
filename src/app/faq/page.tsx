import type { Metadata } from "next";
import { alternatesFor } from "@/lib/localePath";
import JsonLd from "@/components/JsonLd";
import Link from "@/components/Link";
import { ArrowRight, CircleHelp, PackageCheck, RotateCcw, Truck } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import { DeliveryFaqAnswer } from "@/components/DeliverySettingsCopy";
import FaqItem from "@/components/FaqItem";
import GeduPicture from "@/components/GeduPicture";
import { T } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "FAQ — সাধারণ প্রশ্ন ও উত্তর",
  description:
    "GeduShop-এর ডেলিভারি, ক্যাশ অন ডেলিভারি, রিটার্ন, অর্ডার ট্র্যাকিং আর দাম দেওয়া নিয়ে সাধারণ প্রশ্নের উত্তর। Answers about delivery, cash on delivery, returns and order tracking.",
  alternates: alternatesFor("/faq/"),
};

const FAQS = [
  {
    q: "কীভাবে অর্ডার করব?",
    a: "পছন্দের পণ্য কার্টে রেখে অর্ডার করুন। অ্যাকাউন্ট লাগবে না, শুধু নাম, মোবাইল নম্বর আর ঠিকানা দিলেই হবে। অর্ডার পেলে আমরা জানিয়ে দেব।",
    qEn: "How do I place an order?",
    aEn: "Browse products, add them to your cart, and checkout. No account needed — just your name, phone and delivery address. You'll get a confirmation once we receive the order.",
  },
  {
    q: "ক্যাশ অন ডেলিভারি আছে?",
    a: "হ্যাঁ, সারা বাংলাদেশে আছে। পণ্য হাতে পেয়ে তারপর দাম দেবেন। বিকাশ চালু থাকলে অর্ডারের সময় সেটিও দেখতে পাবেন, সাথে নম্বর আর নিয়ম লেখা থাকবে।",
    qEn: "Do you offer Cash on Delivery (COD)?",
    aEn: "Yes. Cash on Delivery is available across Bangladesh. When bKash is enabled, it may also appear as a separate checkout option with the payment number and instructions.",
  },
  {
    q: "ডেলিভারি চার্জ কত?",
    a: "ঢাকা আর ঢাকার বাইরে চার্জ আলাদা। এখনকার চার্জ আর কত টাকার অর্ডারে ডেলিভারি ফ্রি, তা নিচে দেখুন।",
    qEn: "What are the delivery charges?",
    aEn: "Delivery charges vary between Dhaka and the rest of Bangladesh. The current charges and free-delivery minimum are shown below.",
    dynamicDelivery: true,
  },
  {
    q: "পণ্য পেতে কত দিন লাগে?",
    a: "কনফার্ম হওয়ার পর ঢাকায় সাধারণত ১-২ কর্মদিবস, ঢাকার বাইরে ৩-৫ কর্মদিবস। ছুটি, আবহাওয়া, কুরিয়ার বা ফোনে না পাওয়া গেলে একটু বেশি সময় লাগতে পারে।",
    qEn: "How long does delivery take?",
    aEn: "Inside Dhaka usually 1–2 working days and outside Dhaka 3–5 working days after confirmation. Courier coverage, holidays, weather or an unreachable phone can add time.",
  },
  {
    q: "অর্ডার এখন কোথায় আছে, কীভাবে দেখব?",
    a: "\"অর্ডার ট্র্যাক করুন\" পেজে যান। এই ডিভাইস থেকে অর্ডার করে থাকলে সরাসরি দেখতে পাবেন। অন্য ডিভাইস হলে অর্ডার নম্বর আর অর্ডারের সময় দেওয়া মোবাইল নম্বর দিন।",
    qEn: "How can I track my order?",
    aEn: "Open Track Order. Orders saved on your current device can open securely without putting your phone number in the link; for an older or different device, enter the order number and phone used at checkout.",
  },
  {
    q: "পণ্য ফেরত বা বদল করা যাবে?",
    a: "পণ্য কম এলে, ভাঙা বা নষ্ট হলে, কিংবা ভুল পণ্য এলে ৩ দিনের মধ্যে জানান। পণ্যটি ব্যবহার না করে প্যাকেটসহ রেখে দিন, আর রিটার্ন পলিসিতে লেখা মতো পার্সেল খোলার পুরো ভিডিও দিন।",
    qEn: "Can I return or exchange a product?",
    aEn: "If a product arrives missing, damaged, defective or wrong, contact us within 3 days. Keep it unused with its packaging and provide the complete unboxing evidence described in our Return & Refund Policy.",
  },
  {
    q: "অর্ডার বাতিল বা বদল করা যাবে?",
    a: "যত তাড়াতাড়ি পারেন আমাদের জানান। পার্সেল পাঠানোর আগে সাধারণত বাতিল বা বদল করা যায়, কুরিয়ারে চলে গেলে হয়তো আর সম্ভব হবে না।",
    qEn: "Can I cancel or change an order?",
    aEn: "Contact us as soon as possible. We can usually cancel or update details before dispatch, but a parcel already handed to the courier may no longer be changeable.",
  },
  {
    q: "বিকাশে দিলে কীভাবে কনফার্ম হয়?",
    a: "অর্ডারের সময় বিকাশ দেখালে তবেই সেটি বেছে নিন। দেখানো নম্বরে ঠিক দেখানো টাকা পাঠিয়ে Transaction ID লিখুন। পাঠানোর আগে আমরা টাকা মিলিয়ে দেখি। পিন বা ওটিপি কাউকে দেবেন না।",
    qEn: "How is a bKash payment confirmed?",
    aEn: "Choose bKash only when it appears at checkout, send the exact displayed amount to the displayed number, and enter the transaction ID. We verify the payment before dispatch; never share a PIN or one-time code.",
  },
  {
    q: "অর্ডার করার পর কী হয়?",
    a: "আপনি একটি অর্ডার নম্বর পাবেন, আর আমরা কল করে অর্ডার ও ঠিকানা মিলিয়ে নেব। এরপর পার্সেল প্যাক হয়ে কুরিয়ারে যাবে। \"অর্ডার ট্র্যাক করুন\" পেজে অবস্থা দেখতে পাবেন।",
    qEn: "What happens after I place an order?",
    aEn: "You receive an order number and our team calls to confirm the order and address. After confirmation, the parcel is packed, handed to the courier and its status can be checked from Track Order.",
  },
  {
    q: "ফেরত পাঠানোর খরচ কে দেবে?",
    a: "ভুল, কম, ভাঙা বা নষ্ট পণ্য যাচাই হলে, আর সমস্যাটা আমাদের বা ডেলিভারির কারণে হলে, যুক্তিসঙ্গত খরচ GeduShop দেবে বা ব্যবস্থা করবে। কিছু পাঠানোর আগে আমাদের সাথে কথা বলে নিন।",
    qEn: "Who pays return delivery?",
    aEn: "For a verified wrong, missing, damaged or defective item caused by us or delivery, GeduShop arranges or covers the reasonable return or replacement delivery cost. Contact us for approval and instructions first.",
  },
  {
    q: "অ্যাকাউন্ট লাগবে? আমার তথ্য কীভাবে ব্যবহার হয়?",
    a: "অ্যাকাউন্ট লাগবে না। আপনার তথ্য অর্ডার কনফার্ম, ডেলিভারি আর সাহায্যের জন্য ব্যবহার করি। অ্যানালিটিক্স বা বিজ্ঞাপনের জন্য শুধু আপনি কুকিতে সম্মতি দিলে। বিস্তারিত প্রাইভেসি পলিসিতে আছে।",
    qEn: "Do I need an account, and how is my data used?",
    aEn: "No account is required. We use your order details for confirmation, delivery and support, and optional analytics or advertising only according to your cookie choice. See the Privacy Policy for details.",
  },
  {
    q: "পণ্য আসল আর বাচ্চার জন্য নিরাপদ তো?",
    a: "আমরা প্রতিটি পণ্য দেখে শুনে পাঠাই। পণ্যের পেজে উপাদান আর কোন বয়সের জন্য মানানসই তা লেখা থাকে, দেখে নিয়ে বেছে নিন।",
    qEn: "Are the products genuine and safe for kids?",
    aEn: "All our baby items and toys are quality-checked. Product details list the materials and suitable age range so you can choose safely.",
  },
  {
    q: "আপনাদের সাথে কীভাবে যোগাযোগ করব?",
    a: "হোয়াটসঅ্যাপে মেসেজ দিন বা কল করুন, সবচেয়ে দ্রুত উত্তর পাবেন। নম্বর \"যোগাযোগ\" পেজে আছে। অর্ডারের আগে বা পরে, যেকোনো সময় জিজ্ঞেস করুন।",
    qEn: "How do I contact GeduShop?",
    aEn: "Message us on WhatsApp or call for the fastest response — details are on the Contact page. We're happy to help before and after your order.",
  },
];

export default function FaqPage() {
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const faqLdEn = {
    ...faqLd,
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.qEn,
      acceptedAnswer: { "@type": "Answer", text: f.aEn },
    })),
  };

  return (
    <div className="mx-auto max-w-4xl px-4 pb-12 pt-4">
      <JsonLd data={faqLd} en={faqLdEn} />
      <Breadcrumbs items={[{ label: <T en="Home">হোম</T>, href: "/" }, { label: <T en="FAQ">সাধারণ প্রশ্ন</T> }]} />

      <section className="page-banner bg-sun-100 px-5 py-7 sm:px-8 sm:py-9">
        <GeduPicture mood="wow" className="page-banner-gedu" />

        <div className="flex items-start gap-4">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-white ring-1 ring-plum-100 sm:size-14">
            <CircleHelp className="size-6 sm:size-7" strokeWidth={2} />
          </span>
          <div>
            <h1 className="font-heading text-2xl font-bold sm:text-3xl md:text-4xl">
              <T en="Questions? We have answers.">কিছু জানার আছে? উত্তর এখানে।</T>
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-plum-700 sm:text-base">
              <T en="Quick, clear information about ordering, payment, delivery, tracking and returns.">অর্ডার, দাম দেওয়া, ডেলিভারি, ট্র্যাকিং আর রিটার্ন নিয়ে যা জানা দরকার।</T>
            </p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-3 gap-2 sm:max-w-xl sm:gap-3">
          {[
            { label: <T en="Ordering">অর্ডার</T>, id: "order", icon: PackageCheck },
            { label: <T en="Delivery">ডেলিভারি</T>, id: "delivery", icon: Truck },
            { label: <T en="Returns">রিটার্ন</T>, id: "returns", icon: RotateCcw },
          ].map(({ label, id, icon: Icon }) => (
            <div key={id} className="flex flex-col items-center justify-center gap-1.5 rounded-2xl bg-white px-2 py-3 text-center ring-1 ring-plum-100 backdrop-blur-sm sm:flex-row sm:gap-2">
              <Icon className="size-4.5" strokeWidth={2.25} />
              <span className="text-xs font-extrabold sm:text-sm">{label}</span>
            </div>
          ))}
        </div>
      </section>

      <div className="mt-6 space-y-3">
        {FAQS.map((f, index) => (
          <FaqItem
            key={f.q}
            number={String(index + 1).padStart(2, "0")}
            question={<T en={f.qEn}>{f.q}</T>}
            defaultOpen={index === 0}
          >
            {"dynamicDelivery" in f && f.dynamicDelivery ? <DeliveryFaqAnswer /> : <p><T en={f.aEn}>{f.a}</T></p>}
          </FaqItem>
        ))}
      </div>

      <section className="fancy-surface mt-7 flex flex-col gap-4 rounded-2xl p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div>
          <h2 className="font-heading text-lg font-semibold text-plum-800"><T en="Still need a little help?">আর কিছু জানার আছে?</T></h2>
          <p className="mt-1 text-sm text-plum-500"><T en="Our team is happy to help before or after your order.">অর্ডারের আগে বা পরে, যেকোনো সময় আমাদের জিজ্ঞেস করুন।</T></p>
        </div>
        <Link
          href="/contact"
          className="inline-flex w-fit items-center gap-2 rounded-full bg-coral-500 px-5 py-3 text-sm font-extrabold text-white shadow-[var(--shadow-coral)] transition-transform hover:-translate-y-0.5 hover:bg-coral-600"
        >
          <T en="Contact us">যোগাযোগ করুন</T> <ArrowRight className="size-4" strokeWidth={2.5} />
        </Link>
      </section>
    </div>
  );
}
