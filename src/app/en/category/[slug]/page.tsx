import type { Metadata } from "next";
import { englishMetadata } from "@/lib/localePath";
import { categoryHeading } from "@/lib/categoryLabels";
import { getCategoryBySlug } from "@/lib/wp";
import { generateMetadata as bangla } from "@/app/category/[slug]/page";

export { default, generateStaticParams, dynamicParams } from "@/app/category/[slug]/page";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata(props: Props): Promise<Metadata> {
  const base = await bangla(props);
  const category = await getCategoryBySlug((await props.params).slug);
  if (!category) return base;
  const n = categoryHeading(category.slug)?.en ?? category.name;
  return englishMetadata(
    base,
    `/category/${category.slug}/`,
    `${n} in Bangladesh — Buy ${n} Online`,
    `Buy ${n.toLowerCase()} online in Bangladesh at GeduShop. ${category.count}+ checked products with cash on delivery nationwide.`,
  );
}
