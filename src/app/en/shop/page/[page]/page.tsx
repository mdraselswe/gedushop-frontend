import type { Metadata } from "next";
import { englishMetadata } from "@/lib/localePath";
import { generateMetadata as bangla } from "@/app/shop/page/[page]/page";

export { default, generateStaticParams, dynamicParams } from "@/app/shop/page/[page]/page";

type Props = { params: Promise<{ page: string }> };

export async function generateMetadata(props: Props): Promise<Metadata> {
  const base = await bangla(props);
  const { page } = await props.params;
  return englishMetadata(base, `/shop/page/${page}/`, `All Baby Products — Page ${page}`, `Page ${page} of all baby products and kids toys at GeduShop, with cash on delivery all over Bangladesh.`);
}
