import Link from "@/components/Link";
import { ArrowLeft } from "lucide-react";

/** Shared frame for a game: a way back to the hub, a title and a one-line how-to. */
export default function GamePage({ title, hint, children }: { title: string; hint: string; children: React.ReactNode }) {
  return (
    <div lang="bn" className="mx-auto max-w-3xl space-y-4 px-3 pb-8 pt-4 sm:px-4">
      <Link href="/play" className="no-print inline-flex items-center gap-1.5 text-sm font-bold text-plum-700 hover:text-coral-600">
        <ArrowLeft className="size-4" strokeWidth={2.5} /> সব খেলা
      </Link>
      <div>
        <h1 className="font-heading text-3xl font-bold text-plum-900">{title}</h1>
        <p className="no-print mt-1 text-plum-700">{hint}</p>
      </div>
      {children}
    </div>
  );
}
