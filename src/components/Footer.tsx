import Image from "next/image";
import { Suspense } from "react";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import type { StoreCategory } from "@/lib/types";
import { PHONE, PHONE_DISPLAY, WHATSAPP } from "@/lib/contact";
import CookieSettingsButton from "./CookieSettingsButton";
import GeduBaby from "./GeduBaby";
import FooterTopLink, { FooterNavigationReset } from "./FooterTopLink";

const EMAIL = "gedu.shop@gmail.com";

const STARS = [
  ["6%", "14%", 3], ["18%", "62%", 2], ["31%", "9%", 3], ["44%", "48%", 2], ["57%", "12%", 4],
  ["68%", "70%", 2], ["79%", "18%", 3], ["91%", "44%", 2], ["96%", "80%", 3],
] as const;

export default function Footer({ categories }: { categories: StoreCategory[] }) {
  const topCategories = categories.slice(0, 6);

  return (
    <footer className="site-chrome section-offscreen relative mt-14 text-white">
      <div aria-hidden className="scallop-up [--scallop:var(--color-plum-900)]" />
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
          {/* Asleep on the moon: the page ends at bedtime. */}
          <span aria-hidden className="relative block size-24 rounded-full bg-sun-300 shadow-[0_0_40px_rgba(255,217,102,0.35)]">
            <GeduBaby mood="sleep" className="absolute -top-3 left-2 size-20" />
          </span>
          </div>
          <p className="mt-4 max-w-[32ch] text-sm leading-relaxed text-white/80">
            Baby items, toys and kids essentials — safe, fun and fairly priced. Cash on delivery all over
            Bangladesh.
          </p>
        </div>

        {/* Shop */}
        <div>
          <h3 className="font-heading text-base font-semibold text-sun-300">Shop</h3>
          <ul className="mt-3 space-y-2 text-sm text-white/80">
            <li><FooterTopLink href="/shop" className="transition-colors hover:text-sun-300">All products</FooterTopLink></li>
            <li><FooterTopLink href="/shop?sale=1" className="transition-colors hover:text-sun-300">Flash sales</FooterTopLink></li>
            <li><FooterTopLink href="/shop?sort=date" className="transition-colors hover:text-sun-300">New arrivals</FooterTopLink></li>
            <li><FooterTopLink href="/my-orders" className="transition-colors hover:text-sun-300">My orders</FooterTopLink></li>
            <li><FooterTopLink href="/track" className="transition-colors hover:text-sun-300">Track order</FooterTopLink></li>
            <li><FooterTopLink href="/play" className="transition-colors hover:text-sun-300">খেলাঘর</FooterTopLink></li>
            <li><FooterTopLink href="/gift-finder" className="transition-colors hover:text-sun-300">উপহার খুঁজুন</FooterTopLink></li>
            <li><FooterTopLink href="/faq" className="transition-colors hover:text-sun-300">FAQ &amp; Help</FooterTopLink></li>
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h3 className="font-heading text-base font-semibold text-sun-300">Categories</h3>
          <ul className="mt-3 space-y-2 text-sm text-white/80">
            {topCategories.map((c) => (
              <li key={c.id}>
                <FooterTopLink href={`/category/${c.slug}`} className="transition-colors hover:text-sun-300">
                  {c.name}
                </FooterTopLink>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact + company */}
        <div>
          <h3 className="font-heading text-base font-semibold text-sun-300">Get in touch</h3>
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
              <MapPin className="size-4 text-sun-300" strokeWidth={2.25} /> Bangladesh — nationwide
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[120rem] flex-col items-center justify-between gap-3 px-4 pt-5 pb-[calc(8rem+env(safe-area-inset-bottom))] text-xs text-white/70 sm:flex-row md:pb-5 md:pr-24 lg:pl-8">
          <p>© {new Date().getFullYear()} GeduShop. All rights reserved.</p>
          <nav className="flex flex-wrap items-center gap-x-4 gap-y-2 [&_button]:hover:text-sun-300">
            <FooterTopLink href="/privacy" className="hover:text-sun-300">Privacy</FooterTopLink>
            <FooterTopLink href="/terms" className="hover:text-sun-300">Terms</FooterTopLink>
            <FooterTopLink href="/return-policy" className="hover:text-sun-300">Returns</FooterTopLink>
            <FooterTopLink href="/delivery" className="hover:text-sun-300">Delivery</FooterTopLink>
            <CookieSettingsButton />
            <FooterTopLink href="/about" className="hover:text-sun-300">About</FooterTopLink>
            <FooterTopLink href="/contact" className="hover:text-sun-300">Contact</FooterTopLink>
          </nav>
        </div>
      </div>
      </div>
    </footer>
  );
}
