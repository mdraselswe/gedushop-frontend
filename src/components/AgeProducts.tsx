import Breadcrumbs from "@/components/Breadcrumbs";
import GeduPicture from "@/components/GeduPicture";
import Link from "@/components/Link";
import ProductGrid from "@/components/ProductGrid";
import { AGE_GROUPS, AGE_PER_PAGE, ageGroup, productsForAge } from "@/lib/ages";
import { T } from "@/lib/i18n";
import { productCardPayloads } from "@/lib/productCardPayload";
import type { StoreProduct } from "@/lib/types";

const PAGER_LINK = "inline-flex min-h-11 items-center rounded-full px-4 text-sm font-bold text-plum-600 ring-1 ring-plum-200";

/** One page of an age group's products, shared by /age/x/ and /age/x/page/n/. */
export default function AgeProducts({ slug, page, products: all }: { slug: string; page: number; products: StoreProduct[] }) {
  const group = ageGroup(slug)!;
  const products = productsForAge(all, slug);
  const totalPages = Math.max(1, Math.ceil(products.length / AGE_PER_PAGE));
  const hrefFor = (target: number) => (target <= 1 ? `/age/${slug}/` : `/age/${slug}/page/${target}/`);

  return (
    <div className="space-y-4 px-3 pb-6 pt-3 sm:px-4 sm:pt-4 lg:px-3 lg:pt-3">
      <Breadcrumbs items={[{ label: <T en="Home">হোম</T>, href: "/" }, { label: <T en={group.en}>{group.label}</T> }]} />
      <div className="page-banner bg-sun-100 p-5 md:p-7">
        <GeduPicture mood="wave" className="page-banner-gedu" />
        <h1 className="relative font-heading text-2xl font-bold leading-tight md:text-3xl">
          <T en={group.enTitle}>{group.title}</T>
          {page > 1 && <> — <T en={`Page ${page}`}>{`পেজ ${page}`}</T></>}
        </h1>
        <p className="relative mt-1 max-w-[46ch] text-sm text-plum-700">
          <T en="Age groups come from the pack or product details. Check each product page before you order.">বয়সের ভাগ প্যাকেট বা পণ্যের বিবরণ দেখে দেওয়া। অর্ডারের আগে পণ্যের পেজ দেখে নিন।</T>
        </p>
      </div>
      <nav aria-label="Age groups" className="flex flex-wrap gap-2">
        {AGE_GROUPS.map((other) => (
          <Link
            key={other.slug}
            href={`/age/${other.slug}/`}
            aria-current={other.slug === slug ? "page" : undefined}
            className={`inline-flex min-h-11 items-center rounded-full px-4 text-sm font-bold ${other.slug === slug ? "bg-plum-800 text-white" : "bg-plum-50 text-plum-700 hover:bg-plum-100"}`}
          >
            <T en={other.en}>{other.label}</T>
          </Link>
        ))}
      </nav>
      <ProductGrid
        products={productCardPayloads(products.slice((page - 1) * AGE_PER_PAGE, page * AGE_PER_PAGE))}
        respectStockFilter={false}
        priorityCount={page === 1 ? 2 : 0}
      />
      {totalPages > 1 && (
        <nav className="flex items-center justify-center gap-1.5" aria-label="Product pages">
          {page > 1 && <Link href={hrefFor(page - 1)} className={PAGER_LINK}><T en="Prev">আগের</T></Link>}
          <span className="px-3 text-sm font-bold text-plum-500">{page} / {totalPages}</span>
          {page < totalPages && <Link href={hrefFor(page + 1)} className={PAGER_LINK}><T en="Next">পরের</T></Link>}
        </nav>
      )}
      <p className="text-center text-sm">
        <Link href="/shop" className="inline-block py-2 font-bold text-coral-700 underline underline-offset-2"><T en="See all products">সব পণ্য দেখুন</T></Link>
      </p>
    </div>
  );
}
