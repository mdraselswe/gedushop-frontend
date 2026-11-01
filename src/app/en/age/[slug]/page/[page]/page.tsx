import type { Metadata } from "next";
import { generateMetadata as bangla } from "@/app/age/[slug]/page/[page]/page";
import { ageGroup } from "@/lib/ages";
import { englishMetadata } from "@/lib/localePath";

export { default, generateStaticParams, dynamicParams } from "@/app/age/[slug]/page/[page]/page";

type Props = { params: Promise<{ slug: string; page: string }> };

export async function generateMetadata(props: Props): Promise<Metadata> {
  const base = await bangla(props);
  const { slug, page } = await props.params;
  const group = ageGroup(slug);
  if (!group) return base;
  return englishMetadata(
    base,
    `/age/${slug}/page/${page}/`,
    `${group.enTitle} — Page ${page}`,
    `Page ${page} of ${group.enTitle.toLowerCase()} at GeduShop. Choose by age and order with cash on delivery anywhere in Bangladesh.`,
  );
}
