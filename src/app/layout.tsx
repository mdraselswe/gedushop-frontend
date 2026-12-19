import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { WishlistProvider } from "@/context/WishlistContext";
import { ToastProvider } from "@/context/ToastContext";
import { InStockProvider } from "@/context/InStockContext";
import { StoreSettingsProvider } from "@/context/StoreSettingsContext";
import AnnouncementBar from "@/components/AnnouncementBar";
import RoutePopup from "@/components/RoutePopup";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import MessengerButton from "@/components/MessengerButton";
import SiteJsonLd from "@/components/SiteJsonLd";
import Analytics from "@/components/Analytics";
import MetaPixel from "@/components/MetaPixel";
import CookieConsent from "@/components/CookieConsent";
import BottomNav from "@/components/BottomNav";
import CartDockButton from "@/components/CartDockButton";
import CartDrawerLoader from "@/components/CartDrawerLoader";
import PageShell from "@/components/PageShell";
import Sidebar from "@/components/Sidebar";
import { LangProvider } from "@/lib/i18n";
import RouteTransition from "@/components/RouteTransition";
import { getAnnouncement, getCategories } from "@/lib/wp";
import { HOME_OG_IMAGE, HOME_OG_IMAGE_URL, SITE_URL } from "@/lib/seo";

// Noto Sans Bengali is the most legible Bangla face at small sizes; Nunito is a
// friendly, equally clear Latin. Each file covers one script, so the browser
// fetches only what a page shows. Both trimmed to the weights the site uses (see
// src/fonts), and variable: every weight shares one file.
// "block" with a preload: text waits a moment for the real face rather than painting
// in a system font and jumping, and no fallback face ever stays on screen.
const NotoSansBengali = localFont({
  src: "../fonts/noto-sans-bengali-400-700.woff2",
  weight: "400 700",
  variable: "--font-bangla",
  preload: true,
  display: "block",
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+0951-0952,U+0964-0965,U+0980-09FE,U+1CD0-1CF9,U+200C-200D,U+20B9,U+25CC,U+A8F1" }],
});
const Nunito = localFont({
  src: "../fonts/nunito-400-800.woff2",
  weight: "400 800",
  variable: "--font-latin",
  preload: true,
  display: "block",
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD" }],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "GeduShop — বাচ্চাদের খেলনা, বেবি ড্রেস ও Baby Toys in Bangladesh",
    template: "%s | GeduShop",
  },
  description:
    "GeduShop (গেদুশপ) — বাংলাদেশে বাচ্চাদের খেলনা (Baby Toys), বেবি ড্রেস (Baby Clothes) এবং শিশুর প্রয়োজনীয় সব প্রোডাক্টের বিশ্বস্ত অনলাইন শপ। সারা বাংলাদেশে ক্যাশ অন ডেলিভারি।",
  keywords: [
    "বাচ্চাদের খেলনা",
    "babuder khelna",
    "baby toys",
    "kids toys bd",
    "baby cloth",
    "baby dress bd",
    "বাচ্চাদের জামাকাপড়",
    "baby shop bangladesh",
    "educational toys",
    "গেদুশপ",
    "gedushop",
    "newborn baby items",
    "baby products online bd",
  ],
  verification: {
    google: "Fp6pGFx8e9THBB-oayAFFv1VaNbZMpT0qWSY_JQ8Nxk",
    // ChatGPT Business Hub website-ownership verification (20 Dec 2026)
    other: {
      "business-profile-verification": [
        "8yzH10--muu8P8Pp7mwn2S9lj1EnOXS0IzuWFCfwEb8",
        "t2LdmzQWgbQfjGmz3pFSezJZXBGjy20EgJF0aA02fjE",
      ],
    },
  },
  openGraph: {
    type: "website",
    siteName: "GeduShop",
    title: "GeduShop — বাচ্চাদের খেলনা, বেবি ড্রেস ও Baby Toys in Bangladesh",
    description: "বাচ্চাদের খেলনা, পোশাক ও শিশুর প্রয়োজনীয় সামগ্রী। সারা বাংলাদেশে ক্যাশ অন ডেলিভারি।",
    images: [HOME_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "GeduShop — বাচ্চাদের খেলনা, বেবি ড্রেস ও Baby Toys in Bangladesh",
    description: "বাচ্চাদের খেলনা, পোশাক ও শিশুর প্রয়োজনীয় সামগ্রী। সারা বাংলাদেশে ক্যাশ অন ডেলিভারি।",
    images: [HOME_OG_IMAGE_URL],
  },
  appleWebApp: {
    capable: true,
    title: "GeduShop",
    statusBarStyle: "default",
  },
  // Favicons come from the file-convention: src/app/{favicon.ico,icon.png,apple-icon.png}
};

export const viewport: Viewport = {
  themeColor: "#4f4274",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Unguarded: this feeds the nav on every page, so swallowing a failure ships
  // the whole site with an empty menu and no warning.
  const categories = await getCategories();
  const announcement = await getAnnouncement();

  return (
    <html lang="bn" suppressHydrationWarning className={`${Nunito.variable} ${NotoSansBengali.variable} h-full antialiased`}>
      <head>
        {/* Product images live here, and the first card's image is the page's LCP. */}
        <link rel="preconnect" href="https://wp.gedushop.com" />
      </head>
      {/* suppressHydrationWarning: browser extensions (ColorZilla etc.) inject
          attributes into <body> before React hydrates — harmless, not our markup */}
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        {/* Shown only on browsers too old to render the site's CSS (see .browser-warning) */}
        <div className="browser-warning">
          ⚠️ Your browser is outdated and this site may look broken. Please use an updated
          browser like <strong>Chrome</strong>. — আপনার ব্রাউজারটি পুরনো, সাইটটি ঠিকমতো দেখতে{" "}
          <strong>Chrome</strong> ব্যবহার করুন।
        </div>
        <SiteJsonLd />
        <Analytics />
        <MetaPixel />
        <LangProvider>
        <ToastProvider>
        <StoreSettingsProvider>
        <WishlistProvider>
        <InStockProvider>
        <CartProvider>
          <PageShell>
            <AnnouncementBar initial={announcement} />
            <RoutePopup />
            <Header />
            <div className="mx-auto flex w-full max-w-[120rem] flex-1">
              <Sidebar categories={categories} />
              {/* At least a screen tall, so a short page filling in never drags the footer up and down. */}
              <main className="min-h-svh min-w-0 flex-1 overflow-x-clip pb-8"><RouteTransition>{children}</RouteTransition></main>
            </div>
            <Footer categories={categories} />
          </PageShell>
          <CartDockButton />
          <CartDrawerLoader />
          <BottomNav categories={categories} />
          <ScrollToTop />
          <MessengerButton />
          <CookieConsent />
        </CartProvider>
        </InStockProvider>
        </WishlistProvider>
        </StoreSettingsProvider>
        </ToastProvider>
        </LangProvider>
      </body>
    </html>
  );
}
