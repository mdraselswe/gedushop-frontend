import Link from "@/components/Link";
import { ArrowLeft } from "lucide-react";
import GeduPicture from "@/components/GeduPicture";
import { T } from "@/lib/i18n";

export default function LegalPage({ title, children }: { title: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-3xl px-4 pb-10 pt-4">
      <section className="page-banner bg-plum-100 p-6 md:p-8">
        <GeduPicture mood="happy" className="page-banner-gedu" />
        <Link href="/" className="relative inline-flex items-center gap-1.5 text-sm font-bold text-plum-700 hover:text-plum-900">
          <ArrowLeft className="size-4" strokeWidth={2.5} /> <T en="Home">হোম</T>
</Link>
        <h1 className="relative mt-1 font-heading text-3xl font-bold md:text-4xl">{title}</h1>
      </section>
      <div className="fancy-surface-strong mt-4 space-y-5 rounded-[2rem] p-6 text-sm leading-relaxed text-plum-600 md:p-8 md:text-[15px] [&_h2]:font-heading [&_h2]:text-lg [&_h2]:font-semibold [&_h2]:text-plum-800 [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5">
        {children}
      </div>
    </div>
  );
}
