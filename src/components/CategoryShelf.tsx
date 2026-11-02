import Link from "@/components/Link";
import { T } from "@/lib/i18n";
import { categoryIcon } from "@/lib/categoryIcons";
import { categoryLabel } from "@/lib/categoryLabels";
import type { StoreCategory } from "@/lib/types";

const TILES = ["bg-sky-100", "bg-mint-100", "bg-sun-100", "bg-bubble-100"];

/** Phones have no sidebar, so the biggest categories sit on a swipeable shelf. */
export default function CategoryShelf({ categories }: { categories: StoreCategory[] }) {
  const top = [...categories].sort((a, b) => b.count - a.count).slice(0, 8);

  return (
    <nav aria-labelledby="shelf-label" className="no-scrollbar -mx-3 flex snap-x gap-2 overflow-x-auto px-3 sm:-mx-4 sm:px-4 lg:hidden">
      <span id="shelf-label" className="sr-only"><T en="Popular categories">জনপ্রিয় ক্যাটাগরি</T></span>
      {top.map((c, i) => {
        const Icon = categoryIcon(c.slug);
        return (
          <Link
            key={c.id}
            href={`/category/${c.slug}`}
            className="wiggle-on-hover flex w-[4.75rem] shrink-0 snap-start flex-col items-center gap-1.5 text-center text-xs font-bold leading-tight text-plum-800"
          >
            <span className={`wiggle-target flex size-14 items-center justify-center rounded-2xl ${TILES[i % TILES.length]}`}>
              <Icon className="size-6" strokeWidth={2} />
            </span>
            <T en={c.name}>{categoryLabel(c)}</T>
          </Link>
        );
      })}
    </nav>
  );
}
