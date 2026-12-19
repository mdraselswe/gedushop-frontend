import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import GeduPicture from "@/components/GeduPicture";
import Link from "@/components/Link";
import { GUIDES, GUIDE_AUTHOR, guideDateLabel } from "@/lib/guides";
import { T } from "@/lib/i18n";
import { alternatesFor } from "@/lib/localePath";

export const metadata: Metadata = {
  title: "বাচ্চার কেনাকাটা ও যত্নের গাইড",
  description: "বয়স অনুযায়ী খেলনা, নবজাতকের দরকারি জিনিস, জন্মদিনের গিফট আর বাচ্চার পোশাক বাছাই নিয়ে বাবা-মায়ের জন্য সহজ গাইড।",
  alternates: alternatesFor("/guide/"),
};

export default function GuidesPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-4 px-4 pb-10 pt-4">
      <Breadcrumbs items={[{ label: <T en="Home">হোম</T>, href: "/" }, { label: <T en="Guides">গাইড</T> }]} />
      <section className="page-banner bg-sky-100 p-6 md:p-8">
        <GeduPicture mood="wow" className="page-banner-gedu" />
        <h1 className="relative font-heading text-3xl font-bold md:text-4xl"><T en="Guides for parents">বাবা-মায়ের জন্য গাইড</T></h1>
        <p className="relative mt-2 max-w-[48ch] text-sm text-plum-700">
          <T en="Plain advice on choosing toys, clothes and gifts for your child.">বাচ্চার খেলনা, পোশাক আর উপহার বাছাইয়ের সহজ পরামর্শ।</T>
        </p>
      </section>
      <ul className="grid gap-3 sm:grid-cols-2">
        {GUIDES.map((guide) => (
          <li key={guide.slug}>
            <Link href={`/guide/${guide.slug}/`} className="fancy-surface group flex h-full flex-col rounded-2xl p-5">
              <h2 className="font-heading text-lg font-bold text-plum-800 group-hover:text-coral-600"><T en={guide.enTitle}>{guide.title}</T></h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-plum-600"><T en={guide.enDescription}>{guide.description}</T></p>
              <p className="mt-2 text-xs font-semibold text-plum-400">
                <T en={`${GUIDE_AUTHOR.en} · ${guideDateLabel(guide.published).en}`}>{`${GUIDE_AUTHOR.bn} · ${guideDateLabel(guide.published).bn}`}</T>
              </p>
              <span className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-coral-600">
                <T en="Read the guide">গাইডটি পড়ুন</T> <ArrowRight className="size-4" strokeWidth={2.5} />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
