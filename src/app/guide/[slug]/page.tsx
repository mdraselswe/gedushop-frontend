import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import GeduPicture from "@/components/GeduPicture";
import JsonLd from "@/components/JsonLd";
import Link from "@/components/Link";
import { categoryHeading } from "@/lib/categoryLabels";
import { GUIDES, GUIDE_AUTHOR, guideBySlug, guideDateLabel } from "@/lib/guides";
import { T } from "@/lib/i18n";
import { alternatesFor } from "@/lib/localePath";
import { HOME_OG_IMAGE, HOME_OG_IMAGE_URL, SITE_URL } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const guide = guideBySlug((await params).slug);
  if (!guide) return { title: "Guide not found" };
  return {
    title: guide.title,
    description: guide.description,
    alternates: alternatesFor(`/guide/${guide.slug}/`),
    openGraph: { title: guide.title, description: guide.description, type: "article", images: [HOME_OG_IMAGE] },
  };
}

export default async function GuidePage({ params }: Props) {
  const guide = guideBySlug((await params).slug);
  if (!guide) notFound();

  const url = `${SITE_URL}/guide/${guide.slug}/`;
  const organization = { "@type": "Organization", name: "GeduShop", url: `${SITE_URL}/` };
  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.description,
    inLanguage: "bn",
    datePublished: guide.published,
    dateModified: guide.published,
    image: HOME_OG_IMAGE_URL,
    mainEntityOfPage: url,
    author: organization,
    publisher: organization,
  };
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Guides", item: `${SITE_URL}/guide/` },
      { "@type": "ListItem", position: 3, name: guide.title, item: url },
    ],
  };

  return (
    <article className="mx-auto max-w-3xl space-y-4 px-4 pb-10 pt-4">
      <JsonLd data={article} en={{ ...article, headline: guide.enTitle, description: guide.enDescription, inLanguage: "en" }} />
      <JsonLd data={breadcrumb} />
      <Breadcrumbs
        items={[
          { label: <T en="Home">হোম</T>, href: "/" },
          { label: <T en="Guides">গাইড</T>, href: "/guide/" },
          { label: <T en={guide.enTitle}>{guide.title}</T> },
        ]}
      />
      <header className="page-banner bg-sun-100 p-6 md:p-8">
        <GeduPicture mood="happy" className="page-banner-gedu" />
        <h1 className="relative max-w-[24ch] font-heading text-2xl font-bold md:text-3xl"><T en={guide.enTitle}>{guide.title}</T></h1>
        <p className="relative mt-2 max-w-[52ch] text-sm text-plum-700"><T en={guide.enDescription}>{guide.description}</T></p>
        <p className="relative mt-3 text-xs font-semibold text-plum-500">
          <T en={`By ${GUIDE_AUTHOR.en} · Published ${guideDateLabel(guide.published).en}`}>{`${GUIDE_AUTHOR.bn} · প্রকাশিত ${guideDateLabel(guide.published).bn}`}</T>
        </p>
      </header>
      <div className="fancy-surface-strong space-y-6 rounded-[2rem] p-6 md:p-8">
        {guide.sections.map((section) => (
          <section key={section.enHeading}>
            <h2 className="font-heading text-xl font-bold text-plum-800"><T en={section.enHeading}>{section.heading}</T></h2>
            {section.text.map((paragraph, i) => (
              <p key={paragraph} className="mt-2 leading-relaxed text-plum-600"><T en={section.en[i]}>{paragraph}</T></p>
            ))}
            {section.items && (
              <ul className="mt-2 list-disc space-y-1 pl-5 leading-relaxed text-plum-600">
                {section.items.map((item, i) => <li key={item}><T en={section.enItems?.[i] ?? item}>{item}</T></li>)}
              </ul>
            )}
          </section>
        ))}
      </div>
      <section className="fancy-surface rounded-2xl p-5">
        <h2 className="font-heading text-lg font-bold text-plum-800"><T en="Shop for this">এগুলো কিনতে দেখুন</T></h2>
        <ul className="mt-3 flex flex-wrap gap-2">
          {guide.categories.map((slug) => {
            const heading = categoryHeading(slug);
            return (
              <li key={slug}>
                <Link href={`/category/${slug}/`} className="inline-flex min-h-11 items-center rounded-full bg-coral-50 px-4 text-sm font-bold text-coral-700 hover:bg-coral-100">
                  <T en={heading?.en ?? slug}>{heading?.bn ?? slug}</T>
                </Link>
              </li>
            );
          })}
          {guide.links?.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="inline-flex min-h-11 items-center rounded-full bg-sun-100 px-4 text-sm font-bold text-plum-700 hover:bg-sun-200">
                <T en={link.en}>{link.bn}</T>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
