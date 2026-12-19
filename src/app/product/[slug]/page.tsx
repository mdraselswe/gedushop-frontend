import type { Metadata } from "next";
import { alternatesFor } from "@/lib/localePath";
import JsonLd from "@/components/JsonLd";
import { banglaName, productTitle } from "@/lib/ages";
import { categoryLabel } from "@/lib/categoryLabels";
import Link from "@/components/Link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import ProductBuyBox from "@/components/ProductBuyBox";
import ProductGallery from "@/components/ProductGallery";
import ComboContents from "@/components/ComboContents";
import ComboCrossSell from "@/components/ComboCrossSell";
import ProductCard from "@/components/ProductCard";
import ProductReviews from "@/components/ProductReviews";
import RecentlyViewed from "@/components/RecentlyViewed";
import ProductAssurance from "@/components/ProductAssurance";
import Highlights from "@/components/Highlights";
import StickyBuyBar from "@/components/StickyBuyBar";
import Stars from "@/components/Stars";
import GeduPicture from "@/components/GeduPicture";
import { discountPercent } from "@/lib/format";
import {
  getAllProducts,
  getCombosContaining,
  getProductBySlug,
  getRelatedProducts,
  primaryCategory,
} from "@/lib/wp";
import { HOME_OG_IMAGE, SITE_URL } from "@/lib/seo";
import { T } from "@/lib/i18n";

interface Props {
  params: Promise<{ slug: string }>;
}

// Prerender every product page at build time (static export). New products need
// a rebuild to appear — handled by the deploy script.
export async function generateStaticParams() {
  // Unguarded on purpose — see the note in category/[slug]. Swallowing here is
  // worse still: `g:id` in the catalogue feed has to keep matching a real
  // product page, so a build that quietly dropped every product would point
  // Meta's catalogue ads at 404s.
  const products = await getAllProducts();
  if (!products.length) {
    throw new Error(
      "Store API returned no products — refusing to build a storefront with no product pages",
    );
  }
  return products.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "Product not found" };
  const minor = product.prices.currency_minor_unit ?? 2;
  const priceNum = Math.round(Number(product.prices.price) / 10 ** minor);
  const homeCategory = primaryCategory(product);
  const snippet = product.short_description.replace(/<[^>]+>/g, "").trim();
  const description = (
    `${banglaName(product)} অনলাইনে কিনুন ৳${priceNum} টাকায়। ` +
    (snippet ? snippet.slice(0, 80).trim() + " — " : "") +
    `Buy online in Bangladesh from GeduShop. Cash on delivery all over BD.`
  ).slice(0, 180);
  const bangla = banglaName(product);
  const title = productTitle(product);
  const image = product.images[0]?.src;
  const keywords = [
    product.name,
    bangla,
    ...(homeCategory ? [homeCategory.name, `${homeCategory.name} bd`] : []),
    "বাচ্চাদের খেলনা",
    "babuder khelna",
    "baby toys bd",
    "baby items bangladesh",
    "online shopping bd",
    "GeduShop",
  ];
  return {
    title,
    description,
    keywords,
    alternates: alternatesFor(`/product/${product.slug}/`),
    openGraph: {
      title,
      description,
      type: "website",
      images: image ? [{ url: image, alt: product.images[0]?.alt || product.name }] : [HOME_OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image ?? HOME_OG_IMAGE.url],
    },
  };
}

const SITE = SITE_URL;

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  // The one place a swallowed failure is right: related products are a
  // suggestion strip. Losing them costs a little browsing, while failing the
  // build would cost the whole deploy. Everything structural — which pages
  // exist, the nav, the sitemap — is deliberately unguarded instead.
  const homeCategory = primaryCategory(product);
  const related = await getRelatedProducts(homeCategory?.id, product.id).catch(() => []);
  const discount = discountPercent(product.prices);

  // Two sides of the same feature. A combo shows what is in the box; an
  // ordinary product shows the sets it belongs to — which is the one that
  // actually sells combos, since nobody arrives looking for a combo.
  const combo = product.extensions?.gedushop?.combo;
  // Same reasoning as `related` above: a missing cross-sell costs a little
  // basket size, a failed build costs the whole deploy.
  const inCombos = combo ? [] : await getCombosContaining(product.id).catch(() => []);

  const minor = product.prices.currency_minor_unit ?? 2;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: product.images.map((i) => i.src),
    description: product.short_description.replace(/<[^>]+>/g, "").slice(0, 300),
    // The code printed on the page and used as the feed id — one identifier
    // everywhere a shopper, a crawler or a merchant program looks.
    sku: `GS-${product.id}`,
    // No brand: GeduShop resells these products and WooCommerce holds no
    // verified manufacturer brand. Claiming GeduShop as the brand on every
    // product is the kind of false data merchant programs disapprove for;
    // add real brands per product when they are captured in WooCommerce.
    offers: {
      "@type": "Offer",
      url: `${SITE}/product/${product.slug}/`,
      priceCurrency: product.prices.currency_code || "BDT",
      price: (Number(product.prices.price) / 10 ** minor).toFixed(2),
      priceValidUntil: "2027-12-31",
      itemCondition: "https://schema.org/NewCondition",
      availability: product.is_in_stock
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      seller: {
        "@type": "Organization",
        name: "GeduShop",
      },
      hasMerchantReturnPolicy: {
        "@type": "MerchantReturnPolicy",
        merchantReturnLink: `${SITE}/return-policy/`,
      },
      // No shippingDetails: the real charges (৳80 Dhaka / ৳120 outside /
      // free ≥৳1,500) cannot be expressed truthfully as one schema.org rate
      // without a Dhaka region distinction the vocabulary does not have.
      // A flat ৳80 claim understates delivery for most of the country; the
      // visible delivery box and /delivery/ page carry the real numbers.
    },
    ...(product.review_count > 0 && Number(product.average_rating) > 0
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: Number(product.average_rating).toFixed(1),
            reviewCount: product.review_count,
          },
        }
      : {}),
  };

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE },
      { "@type": "ListItem", position: 2, name: "Shop", item: `${SITE}/shop/` },
      ...(homeCategory
        ? [{ "@type": "ListItem", position: 3, name: homeCategory.name, item: `${SITE}/category/${homeCategory.slug}/` }]
        : []),
      { "@type": "ListItem", position: homeCategory ? 4 : 3, name: product.name, item: `${SITE}/product/${product.slug}/` },
    ],
  };

  return (
    <div className="mx-auto max-w-6xl px-3 sm:px-4 lg:px-3 pt-3 sm:pt-4 lg:pt-3">
      <JsonLd data={{ ...jsonLd, name: banglaName(product), alternateName: product.name }} en={jsonLd} />
      <JsonLd data={breadcrumbLd} />
      <Breadcrumbs
        items={[
          { label: <T en="Home">হোম</T>, href: "/" },
          { label: <T en="Shop">শপ</T>, href: "/shop" },
          ...(homeCategory
            ? [{ label: <T en={homeCategory.name}>{categoryLabel(homeCategory)}</T>, href: `/category/${homeCategory.slug}` }]
            : []),
          { label: <T en={product.name}>{banglaName(product)}</T> },
        ]}
      />
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-7">
        <ProductGallery
          images={product.images}
          name={product.name}
          discount={discount}
          slug={product.slug}
          video={product.extensions?.gedushop?.video}
          product={product}
        />

        <div className="fancy-surface-strong flex min-w-0 flex-col rounded-2xl p-5 md:p-7">
          <h1 className="font-heading text-2xl font-semibold leading-tight text-plum-800 md:text-3xl">
            <T en={product.name}>{banglaName(product)}</T>
          </h1>

          <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1.5">
            {product.review_count > 0 ? (
              <a href="#reviews" className="flex items-center gap-1.5">
                <Stars value={Number(product.average_rating) || 0} className="size-4" />
                <span className="text-sm font-bold text-plum-500">
                  {Number(product.average_rating).toFixed(1)} ({product.review_count})
                </span>
              </a>
            ) : (
              <a href="#reviews" className="text-sm font-bold text-plum-400 hover:text-coral-500">
                <T en="Be the first to review">প্রথম রিভিউটি আপনিই লিখুন</T>
              </a>
            )}
            {homeCategory && (
              <>
                <span className="text-plum-200">·</span>
                <Link
                  href={`/category/${homeCategory.slug}`}
                  className="text-sm font-bold text-plum-400 hover:text-coral-500"
                >
                  <T en={homeCategory.name}>{categoryLabel(homeCategory)}</T>
                </Link>
              </>
            )}
            <span className="text-plum-200">·</span>
            <span className="text-xs font-semibold text-plum-400"><T en="SKU">কোড</T> GS-{product.id}</span>
          </div>

          <ProductBuyBox product={product} />

          {inCombos.length > 0 && (
            <ComboCrossSell combos={inCombos} currency={product.prices} />
          )}

          <ProductAssurance product={product} />

          <Highlights html={product.short_description} />
        </div>
      </div>

      {combo && <ComboContents product={product} banglaNames={Object.fromEntries((await getAllProducts()).filter((p) => combo.items.some((item) => item.id === p.id)).map((p) => [p.id, banglaName(p)]))} />}

      {product.description && (
        <section className="fancy-surface mt-8 rounded-[2rem] p-6 md:p-8">
          <h2 className="font-heading text-lg font-bold text-plum-800"><T en="Details">বিস্তারিত</T></h2>
          <div
            className="product-details mt-3 overflow-x-auto text-sm leading-relaxed text-plum-600 [&_a]:font-bold [&_a]:text-coral-500 [&_h1]:mt-4 [&_h1]:font-heading [&_h1]:text-base [&_h1]:font-semibold [&_h1]:text-plum-800 [&_h2]:mt-4 [&_h2]:font-heading [&_h2]:text-base [&_h2]:font-semibold [&_h2]:text-plum-800 [&_h3]:mt-4 [&_h3]:font-heading [&_h3]:font-semibold [&_h3]:text-plum-800 [&_img]:hidden [&_li]:my-1 [&_p]:my-3 [&_pre]:my-3 [&_pre]:overflow-x-auto [&_pre]:whitespace-pre-wrap [&_pre]:break-words [&_pre]:rounded-xl [&_pre]:bg-plum-50 [&_pre]:p-3 [&_pre]:font-body [&_pre]:text-sm [&_strong]:text-plum-800 [&_table]:my-3 [&_table]:w-full [&_table]:table-fixed [&_table]:border-collapse [&_td]:border [&_td]:border-plum-100 [&_td]:px-3 [&_td]:py-2 [&_td]:align-top [&_td]:break-words [&_th]:border [&_th]:border-plum-100 [&_th]:bg-plum-50 [&_th]:px-3 [&_th]:py-2 [&_th]:text-left [&_th]:font-bold [&_th]:text-plum-800 [&_th]:break-words [&_ul]:my-3 [&_ul]:list-disc [&_ul]:pl-5"
            dangerouslySetInnerHTML={{ __html: product.description }}
          />
        </section>
      )}

      <div id="reviews" className="scroll-mt-20">
        <p className="mb-3 rounded-2xl bg-sun-50 px-4 py-3 text-sm leading-relaxed text-plum-600">
          <T en="Bought this from GeduShop? After delivery, share how it worked for your child — the size, quality and whether your little one liked it. Honest reviews help other parents choose well.">
            GeduShop থেকে কিনেছেন? ডেলিভারি পাওয়ার পর জানান পণ্যটি কেমন লেগেছে — মাপ, মান আর বাবুর পছন্দ হয়েছে কি না। আপনার সৎ রিভিউ অন্য বাবা-মাকে সঠিক সিদ্ধান্ত নিতে সাহায্য করে।
          </T>
        </p>
        <ProductReviews
          productId={product.id}
          averageRating={Number(product.average_rating) || 0}
          reviewCount={product.review_count || 0}
        />
      </div>

      {related.length > 0 && (
        <section className="mt-8">
          <div className="mb-3 flex items-center gap-2">
            <GeduPicture mood="wow" className="size-12 shrink-0" />
            <h2 className="font-heading text-2xl font-bold text-plum-900"><T en="You may also like">আরও যা পছন্দ হতে পারে</T></h2>
          </div>
          <div className="grid grid-cols-2 gap-2.5 sm:gap-4 sm:grid-cols-3 md:gap-4 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      <RecentlyViewed excludeSlug={product.slug} />

      <StickyBuyBar product={product} />
    </div>
  );
}
