import type { Metadata } from "next";
import { alternatesFor } from "@/lib/localePath";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { ADDRESS_BN, ADDRESS_EN, EMAIL, FACEBOOK_URL, INSTAGRAM_URL, PHONE, PHONE_DISPLAY, WHATSAPP } from "@/lib/contact";
import GeduPicture from "@/components/GeduPicture";
import { T } from "@/lib/i18n";

// lucide dropped brand icons — inline the Facebook mark.
function Facebook({ className, strokeWidth }: { className?: string; strokeWidth?: number }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth ?? 2} strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function Instagram({ className, strokeWidth }: { className?: string; strokeWidth?: number }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth ?? 2} strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

export const metadata: Metadata = {
  title: "Contact — যোগাযোগ",
  description: "GeduShop-এর সাথে কথা বলুন: কল, হোয়াটসঅ্যাপ, ইমেইল বা ফেসবুকে মেসেজ। Call, WhatsApp, email or Facebook.",
  alternates: alternatesFor("/contact/"),
};


const CHANNELS = [
  {
    Icon: Phone,
    label: <T en="Call us">কল করুন</T>,
    value: PHONE_DISPLAY,
    href: `tel:${PHONE}`,
    note: <T en="Tap to call">চাপ দিলেই কল হবে</T>,
  },
  {
    Icon: MessageCircle,
    label: "WhatsApp",
    value: PHONE_DISPLAY,
    href: `https://wa.me/${WHATSAPP}`,
    note: <T en="Chat with us">হোয়াটসঅ্যাপে কথা বলুন</T>,
  },
  {
    Icon: Mail,
    label: <T en="Email">ইমেইল</T>,
    value: EMAIL,
    href: `mailto:${EMAIL}`,
    note: <T en="Email support">ইমেইলে লিখুন</T>,
  },
  {
    Icon: Facebook,
    label: "Facebook",
    value: "facebook.com/gedushop",
    href: FACEBOOK_URL,
    note: <T en="Message our page">পেজে মেসেজ দিন</T>,
  },
  {
    Icon: Instagram,
    label: "Instagram",
    value: "instagram.com/gedushop",
    href: INSTAGRAM_URL,
    note: <T en="See new products">নতুন পণ্য দেখুন</T>,
  },
];

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 pt-4">
      <section className="page-banner bg-sky-100 p-6 sm:p-8">
        <GeduPicture mood="wave" className="page-banner-gedu" />
        <h1 className="relative mt-1 font-heading text-3xl font-bold md:text-4xl"><T en="Contact Us">যোগাযোগ করুন</T></h1>
        <p className="relative mt-2 max-w-xl text-sm leading-relaxed text-plum-700"><T en="Questions about an order or product? Reach us any of these ways — we&apos;re happy to help.">অর্ডার বা পণ্য নিয়ে কিছু জানার থাকলে যেকোনো উপায়ে আমাদের জানান।</T></p>
      </section>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {CHANNELS.map(({ Icon, label, value, href, note }) => {
          const external = href.startsWith("http");
          return (
            <a
              key={href}
              href={href}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              className="fancy-surface flex items-center gap-3 rounded-2xl p-4 transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-coral-200 hover:shadow-[var(--shadow-lift)]"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-coral-50 text-coral-500">
                <Icon className="size-5" strokeWidth={2.25} />
              </span>
              <span className="min-w-0">
                <span className="block text-xs font-bold text-plum-400">{label}</span>
                <span className="block truncate font-extrabold text-plum-700">{value}</span>
                <span className="block text-xs font-semibold text-plum-400">{note}</span>
              </span>
            </a>
          );
        })}
      </div>

      <div className="fancy-surface mt-3 flex items-center gap-3 rounded-2xl p-4">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-plum-50 text-plum-600">
          <MapPin className="size-5" strokeWidth={2.25} />
        </span>
        <span>
          <span className="block font-extrabold text-plum-700"><T en={ADDRESS_EN}>{ADDRESS_BN}</T></span>
          <span className="block text-sm font-semibold text-plum-400">
            <T en="Online shop — we deliver all over Bangladesh, cash on delivery.">অনলাইন দোকান — সারা বাংলাদেশে ডেলিভারি দিই, হাতে পেয়ে দাম দিন।</T>
          </span>
        </span>
      </div>

      <div className="mt-3 rounded-2xl bg-plum-50/60 p-4 text-sm leading-relaxed text-plum-600 ring-1 ring-plum-100/60">
        <p className="font-extrabold text-plum-800"><T en="For faster order support">দ্রুত সাহায্য পেতে</T></p>
        <p className="mt-1"><T en="Send your order number, the phone used at checkout and a short description. For a return claim, include the evidence listed in the Return &amp; Refund Policy. Please do not send passwords, PINs or one-time codes.">অর্ডার নম্বর, অর্ডারের সময় দেওয়া মোবাইল নম্বর আর সমস্যাটা ছোট করে লিখে পাঠান। রিটার্ন চাইলে রিটার্ন পলিসিতে লেখা প্রমাণগুলোও দিন। পাসওয়ার্ড, পিন বা ওটিপি কখনো পাঠাবেন না।</T></p>
      </div>
    </div>
  );
}
