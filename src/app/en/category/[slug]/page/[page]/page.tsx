import type { Metadata } from "next";
import { englishMetadata } from "@/lib/localePath";
import { getCategoryBySlug } from "@/lib/wp";
import { generateMetadata as bangla } from "@/app/category/[slug]/page/[page]/page";

export { default, generateStaticParams, dynamicParams } from "@/app/category/[slug]/page/[page]/page";

type Props = { params: Promise<{ slug: string; page: string }> };

export async function generateMetadata(props: Props): Promise<Metadata> {
  const base = await bangla(props);
  const { slug, page } = await props.params;
  const category = await getCategoryBySlug(slug);
  if (!category) return base;
  return englishMetadata(
    base,
    `/category/${slug}/page/${page}/`,
    `${category.name} in Bangladesh — Page ${page}`,
    `Page ${page} of ${category.name.toLowerCase()} from GeduShop, with cash on delivery all over Bangladesh.`,
  );
}
