import type { Metadata } from "next";
import { englishMetadata } from "@/lib/localePath";
import { getProductBySlug } from "@/lib/wp";
import { generateMetadata as bangla } from "@/app/product/[slug]/page";

export { default, generateStaticParams, dynamicParams } from "@/app/product/[slug]/page";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata(props: Props): Promise<Metadata> {
  const base = await bangla(props);
  const product = await getProductBySlug((await props.params).slug);
  if (!product) return base;
  const minor = product.prices.currency_minor_unit ?? 2;
  const price = Math.round(Number(product.prices.price) / 10 ** minor);
  return englishMetadata(
    base,
    `/product/${product.slug}/`,
    `${product.name} — Price in Bangladesh`,
    `Buy ${product.name} online in Bangladesh for ৳${price} from GeduShop. Cash on delivery all over the country.`.slice(0, 180),
  );
}
