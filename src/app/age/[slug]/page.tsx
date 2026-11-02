import type { Metadata } from "next";
import { HOME_OG_IMAGE } from "@/lib/seo";
import { notFound } from "next/navigation";
import AgeProducts from "@/components/AgeProducts";
import { AGE_GROUPS, ageGroup, productsForAge } from "@/lib/ages";
import { alternatesFor } from "@/lib/localePath";
import { getAllProducts } from "@/lib/wp";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return AGE_GROUPS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const group = ageGroup(slug);
  if (!group) return { title: "Not found" };
  const description = `${group.title} কিনুন GeduShop-এ। বয়স দেখে বেছে নিন, সারা বাংলাদেশে ক্যাশ অন ডেলিভারিতে অর্ডার করুন।`;
  const empty = productsForAge(await getAllProducts(), slug).length === 0;
  return {
    title: group.title,
    description,
    alternates: alternatesFor(`/age/${slug}/`),
    openGraph: { title: group.title, description, type: "website", images: [HOME_OG_IMAGE] },
    // Nothing to offer until products carry age groups, so it stays out of the index till then.
    ...(empty ? { robots: { index: false, follow: true } } : {}),
  };
}

export default async function AgePage({ params }: Props) {
  const { slug } = await params;
  if (!ageGroup(slug)) notFound();
  return <AgeProducts slug={slug} page={1} products={await getAllProducts()} />;
}
