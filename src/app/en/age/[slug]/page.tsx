import type { Metadata } from "next";
import { generateMetadata as bangla } from "@/app/age/[slug]/page";
import { ageGroup } from "@/lib/ages";
import { englishMetadata } from "@/lib/localePath";

export { default, generateStaticParams, dynamicParams } from "@/app/age/[slug]/page";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata(props: Props): Promise<Metadata> {
  const base = await bangla(props);
  const group = ageGroup((await props.params).slug);
  if (!group) return base;
  return englishMetadata(
    base,
    `/age/${group.slug}/`,
    group.enTitle,
    `${group.enTitle} at GeduShop. Choose by age and order with cash on delivery anywhere in Bangladesh.`,
  );
}
