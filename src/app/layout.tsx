import type { Metadata, Viewport } from "next";
import { Baloo_Da_2, Hind_Siliguri } from "next/font/google";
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
import { getCategories } from "@/lib/wp";
import { HOME_OG_IMAGE, HOME_OG_IMAGE_URL, SITE_URL } from "@/lib/seo";

// Both families draw Bangla and Latin from one design, so a line mixing বাংলা and
// English reads as one voice. Not preloaded: unicode-range fetches only the
// glyph sets a page uses, and text paints in the fallback rather than waiting.
const heading = Baloo_Da_2({
  variable: "--font-heading-face",
  subsets: ["latin", "bengali"],
  weight: ["500", "600", "700"],
  preload: false,
  display: "swap",
});

const body = Hind_Siliguri({
  variable: "--font-body-face",
  subsets: ["latin", "bengali"],
  weight: ["400", "500", "700"],
  preload: false,
  display: "swap",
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
  verification: { google: "Fp6pGFx8e9THBB-oayAFFv1VaNbZMpT0qWSY_JQ8Nxk" },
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

  return (
    <html lang="en" className={`${heading.variable} ${body.variable} h-full antialiased`}>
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
        <ToastProvider>
        <StoreSettingsProvider>
        <WishlistProvider>
        <InStockProvider>
        <CartProvider>
          <PageShell>
            <AnnouncementBar />
            <RoutePopup />
            <Header />
            <div className="mx-auto flex w-full max-w-[120rem] flex-1">
              <Sidebar categories={categories} />
              <main className="min-w-0 flex-1 overflow-x-clip pb-8">{children}</main>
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
      </body>
    </html>
  );
}
