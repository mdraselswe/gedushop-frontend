import type { Metadata } from "next";
import { HOME_OG_IMAGE } from "@/lib/seo";
import { notFound } from "next/navigation";
import AgeProducts from "@/components/AgeProducts";
import { AGE_GROUPS, ageGroup, agePageCount, productsForAge } from "@/lib/ages";
import { alternatesFor } from "@/lib/localePath";
import { getAllProducts } from "@/lib/wp";

type Props = { params: Promise<{ slug: string; page: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  const products = await getAllProducts();
  return AGE_GROUPS.flatMap(({ slug }) =>
    Array.from({ length: Math.max(0, agePageCount(productsForAge(products, slug).length) - 1) }, (_, index) => ({
      slug,
      page: String(index + 2),
    })),
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, page } = await params;
  const group = ageGroup(slug);
  if (!group) return { title: "Not found" };
  const title = `${group.title} — পেজ ${page}`;
  const description = `${group.title}, পেজ ${page}। বয়স দেখে বেছে নিন, সারা বাংলাদেশে ক্যাশ অন ডেলিভারিতে অর্ডার করুন GeduShop-এ।`;
  return {
    title,
    description,
    alternates: alternatesFor(`/age/${slug}/page/${page}/`),
    openGraph: { title, description, type: "website", images: [HOME_OG_IMAGE] },
  };
}

export default async function PagedAgePage({ params }: Props) {
  const { slug, page: pageParam } = await params;
  const page = Number(pageParam);
  if (!ageGroup(slug) || !Number.isInteger(page) || page < 2) notFound();
  const products = await getAllProducts();
  if (page > agePageCount(productsForAge(products, slug).length)) notFound();
  return <AgeProducts slug={slug} page={page} products={products} />;
}
