import type { MetadataRoute } from "next";
import { AGE_GROUPS, agePageCount, productsForAge } from "@/lib/ages";
import { GUIDES } from "@/lib/guides";
import { localizePath } from "@/lib/localePath";
import { getAllProducts, getCategories } from "@/lib/wp";

const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://gedushop.com";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Unguarded: a swallowed failure here publishes a sitemap listing only the
  // static pages, telling search engines every product and category URL is
  // gone. That is silent — nothing in the build output would say so — and it
  // is the worst outcome of the three. Better to fail the deploy.
  const [products, categories] = await Promise.all([
    getAllProducts(),
    getCategories(),
  ]);

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE}/`, changeFrequency: "daily", priority: 1 },
    { url: `${SITE}/shop/`, changeFrequency: "daily", priority: 0.9 },
    { url: `${SITE}/combos/`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE}/play/`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE}/play/coloring/`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE}/play/letters/`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE}/play/abc/`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE}/play/numbers/`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE}/play/match/`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE}/play/balloons/`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE}/play/dress-up/`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE}/play/stickers/`, changeFrequency: "monthly", priority: 0.3 },
    { url: `${SITE}/play/peekaboo/`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE}/play/animals/`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE}/play/funny-face/`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE}/play/trace/`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE}/play/bedtime/`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE}/play/birthday-card/`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE}/gift-finder/`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE}/guide/`, changeFrequency: "weekly", priority: 0.6 },
    ...GUIDES.map(({ slug }) => ({ url: `${SITE}/guide/${slug}/`, changeFrequency: "monthly" as const, priority: 0.6 })),
    { url: `${SITE}/about/`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE}/contact/`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE}/faq/`, changeFrequency: "monthly", priority: 0.4 },
    { url: `${SITE}/delivery/`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${SITE}/return-policy/`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${SITE}/privacy/`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${SITE}/terms/`, changeFrequency: "yearly", priority: 0.2 },
  ];

  const indexableCategories = categories.filter((c) => c.slug !== "uncategorized");

  const categoryRoutes: MetadataRoute.Sitemap = indexableCategories.map((c) => ({
    url: `${SITE}/category/${c.slug}/`,
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  const paginatedCategoryRoutes: MetadataRoute.Sitemap = indexableCategories.flatMap((c) =>
    Array.from({ length: Math.max(0, Math.ceil(c.count / 24) - 1) }, (_, index) => ({
      url: `${SITE}/category/${c.slug}/page/${index + 2}/`,
      changeFrequency: "weekly" as const,
      priority: 0.5,
    })),
  );

  const paginatedShopRoutes: MetadataRoute.Sitemap = Array.from(
    { length: Math.max(0, Math.ceil(products.length / 24) - 1) },
    (_, index) => ({
      url: `${SITE}/shop/page/${index + 2}/`,
      changeFrequency: "daily" as const,
      priority: 0.6,
    }),
  );

  const productRoutes: MetadataRoute.Sitemap = products.map((p) => ({
    url: `${SITE}/product/${p.slug}/`,
    changeFrequency: "weekly",
    priority: 0.8,
    images: p.images?.[0]?.src ? [p.images[0].src] : undefined,
  }));

  const ageRoutes: MetadataRoute.Sitemap = AGE_GROUPS.filter(({ slug }) => productsForAge(products, slug).length > 0).map(({ slug }) => ({
    url: `${SITE}/age/${slug}/`,
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  const paginatedAgeRoutes: MetadataRoute.Sitemap = AGE_GROUPS.flatMap(({ slug }) =>
    Array.from({ length: agePageCount(productsForAge(products, slug).length) - 1 }, (_, index) => ({
      url: `${SITE}/age/${slug}/page/${index + 2}/`,
      changeFrequency: "weekly" as const,
      priority: 0.5,
    })),
  );

  const all: MetadataRoute.Sitemap = [...staticRoutes, ...ageRoutes, ...paginatedAgeRoutes, ...paginatedShopRoutes, ...categoryRoutes, ...paginatedCategoryRoutes, ...productRoutes];
  // Each page exists in both languages, and each URL names the other as its alternate.
  return all.flatMap((entry) => {
    const path = entry.url.slice(SITE.length);
    const en = SITE + localizePath(path, "en");
    const alternates = { languages: { bn: entry.url, en, "x-default": entry.url } };
    return [
      { ...entry, alternates },
      { ...entry, url: en, alternates, priority: entry.priority === undefined ? undefined : Math.max(0.1, entry.priority - 0.1) },
    ];
  });
}
