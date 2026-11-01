import type { Metadata } from "next";
import { generateMetadata as bangla } from "@/app/guide/[slug]/page";
import { guideBySlug } from "@/lib/guides";
import { englishMetadata } from "@/lib/localePath";

export { default, generateStaticParams, dynamicParams } from "@/app/guide/[slug]/page";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata(props: Props): Promise<Metadata> {
  const base = await bangla(props);
  const guide = guideBySlug((await props.params).slug);
  return guide ? englishMetadata(base, `/guide/${guide.slug}/`, guide.enTitle, guide.enDescription) : base;
}
