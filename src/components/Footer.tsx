import Image from "next/image";
import { Suspense } from "react";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import type { StoreCategory } from "@/lib/types";
import { categoryLabel } from "@/lib/categoryLabels";
import { ADDRESS_BN, ADDRESS_EN, EMAIL, FACEBOOK_URL, INSTAGRAM_URL, PHONE, PHONE_DISPLAY, WHATSAPP } from "@/lib/contact";
import CookieSettingsButton from "./CookieSettingsButton";
import GeduPicture from "./GeduPicture";
import FooterTopLink, { FooterNavigationReset } from "./FooterTopLink";
import { T } from "@/lib/i18n";

// lucide dropped brand icons — inline the marks, as on the contact page.
function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.25} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.25} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

const STARS = [
  ["6%", "14%", 3], ["18%", "62%", 2], ["31%", "9%", 3], ["44%", "48%", 2], ["57%", "12%", 4],
  ["68%", "70%", 2], ["79%", "18%", 3], ["91%", "44%", 2], ["96%", "80%", 3],
] as const;

export default function Footer({ categories }: { categories: StoreCategory[] }) {
  const topCategories = categories.slice(0, 6);

  return (
    <footer className="site-chrome section-offscreen relative mt-14 text-white">
      <div className="relative overflow-hidden bg-plum-900 pb-28 md:pb-10">
      <Suspense fallback={null}>
        <FooterNavigationReset />
      </Suspense>
      {STARS.map(([left, top, size]) => (
        <span
          key={`${left}-${top}`}
          aria-hidden
          className="pointer-events-none absolute rounded-full bg-sun-100"
          style={{ left, top, width: size, height: size }}
        />
      ))}
      <div className="mx-auto grid max-w-[120rem] gap-8 px-4 py-10 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        {/* Brand */}
        <div className="sm:col-span-2 lg:col-span-1">
          <div className="flex items-end gap-4">
          <FooterTopLink href="/" aria-label="GeduShop home" className="inline-flex rounded-2xl bg-white px-3 py-2">
            <Image src="/logo-light.webp" alt="GeduShop" width={277} height={200} className="h-10 w-auto" />
          </FooterTopLink>
          {/* Sitting on the moon: the page ends at night. */}
          <span aria-hidden className="relative block size-24 rounded-full bg-sun-300 shadow-[0_0_40px_rgba(255,217,102,0.35)]">
            <GeduPicture mood="happy" className="absolute -top-3 left-2 size-20" />
          </span>
          </div>
          <p className="mt-4 max-w-[32ch] text-sm leading-relaxed text-white/80">
            <T en="Baby items, toys and kids essentials, safe and fairly priced. Cash on delivery all over Bangladesh.">বাচ্চাদের খেলনা, পোশাক আর দরকারি সবকিছু, ন্যায্য দামে। সারা বাংলাদেশে ক্যাশ অন ডেলিভারি।</T>
          </p>
        </div>

        {/* Shop */}
        <div>
          <h3 className="font-heading text-base font-semibold text-sun-300"><T en="Shop">শপ</T></h3>
          <ul className="mt-3 space-y-2 text-sm text-white/80">
            <li><FooterTopLink href="/shop" className="transition-colors hover:text-sun-300"><T en="All products">সব পণ্য</T></FooterTopLink></li>
            <li><FooterTopLink href="/shop?sale=1" className="transition-colors hover:text-sun-300"><T en="Flash sales">ফ্ল্যাশ সেল</T></FooterTopLink></li>
            <li><FooterTopLink href="/shop?sort=date" className="transition-colors hover:text-sun-300"><T en="New arrivals">নতুন পণ্য</T></FooterTopLink></li>
            <li><FooterTopLink href="/my-orders" className="transition-colors hover:text-sun-300"><T en="My orders">আমার অর্ডার</T></FooterTopLink></li>
            <li><FooterTopLink href="/track" className="transition-colors hover:text-sun-300"><T en="Track order">অর্ডার ট্র্যাক করুন</T></FooterTopLink></li>
            <li><FooterTopLink href="/play" className="transition-colors hover:text-sun-300"><T en="Play">খেলাঘর</T></FooterTopLink></li>
            <li><FooterTopLink href="/gift-finder" className="transition-colors hover:text-sun-300"><T en="Gift finder">উপহার খুঁজুন</T></FooterTopLink></li>
            <li><FooterTopLink href="/guide" className="transition-colors hover:text-sun-300"><T en="Guides for parents">বাবা-মায়ের গাইড</T></FooterTopLink></li>
            <li><FooterTopLink href="/faq" className="transition-colors hover:text-sun-300"><T en="FAQ &amp; help">সাধারণ প্রশ্ন ও সাহায্য</T></FooterTopLink></li>
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h3 className="font-heading text-base font-semibold text-sun-300"><T en="Categories">ক্যাটাগরি</T></h3>
          <ul className="mt-3 space-y-2 text-sm text-white/80">
            {topCategories.map((c) => (
              <li key={c.id}>
                <FooterTopLink href={`/category/${c.slug}`} className="transition-colors hover:text-sun-300">
                  <T en={c.name}>{categoryLabel(c)}</T>
                </FooterTopLink>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact + company */}
        <div>
          <h3 className="font-heading text-base font-semibold text-sun-300"><T en="Get in touch"><T en="Contact">যোগাযোগ</T></T></h3>
          <ul className="mt-3 space-y-2 text-sm text-white/80">
            <li>
              <a href={`tel:${PHONE}`} className="flex items-center gap-2 hover:text-sun-300">
                <Phone className="size-4 text-sun-300" strokeWidth={2.25} /> {PHONE_DISPLAY}
              </a>
            </li>
            <li>
              <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-sun-300">
                <MessageCircle className="size-4 text-sun-300" strokeWidth={2.25} /> WhatsApp
              </a>
            </li>
            <li>
              <a href={`mailto:${EMAIL}`} className="flex items-center gap-2 hover:text-sun-300">
                <Mail className="size-4 text-sun-300" strokeWidth={2.25} /> {EMAIL}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="size-4 shrink-0 text-sun-300" strokeWidth={2.25} /> <T en={ADDRESS_EN}>{ADDRESS_BN}</T>
            </li>
            <li>
              <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-sun-300">
                <FacebookIcon className="size-4 text-sun-300" /> Facebook
              </a>
            </li>
            <li>
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-sun-300">
                <InstagramIcon className="size-4 text-sun-300" /> Instagram
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[120rem] flex-col items-center justify-between gap-3 px-4 pt-5 pb-[calc(8rem+env(safe-area-inset-bottom))] text-xs text-white/70 sm:flex-row md:pb-5 md:pr-24 lg:pl-8">
          <p>© {new Date().getFullYear()} GeduShop<T en=". All rights reserved.">। সর্বস্বত্ব সংরক্ষিত।</T></p>
          <nav className="flex flex-wrap items-center gap-x-4 gap-y-2 [&_button]:hover:text-sun-300">
            <FooterTopLink href="/privacy" className="hover:text-sun-300"><T en="Privacy">প্রাইভেসি</T></FooterTopLink>
            <FooterTopLink href="/terms" className="hover:text-sun-300"><T en="Terms">শর্তাবলি</T></FooterTopLink>
            <FooterTopLink href="/return-policy" className="hover:text-sun-300"><T en="Returns">রিটার্ন</T></FooterTopLink>
            <FooterTopLink href="/delivery" className="hover:text-sun-300"><T en="Delivery">ডেলিভারি</T></FooterTopLink>
            <CookieSettingsButton />
            <FooterTopLink href="/about" className="hover:text-sun-300"><T en="About">আমাদের কথা</T></FooterTopLink>
            <FooterTopLink href="/contact" className="hover:text-sun-300"><T en="Contact">যোগাযোগ</T></FooterTopLink>
          </nav>
        </div>
      </div>
      </div>
    </footer>
  );
}
