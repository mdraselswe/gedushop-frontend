/** Mirrors ProductCard's geometry so loading content can be replaced in place. */
export default function ProductCardSkeleton() {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-plum-100 bg-white">
      <div className="relative aspect-square overflow-hidden bg-plum-50">
        <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-plum-50 via-white/70 to-plum-50" />
      </div>
      <div className="flex flex-1 flex-col px-3 pt-3 sm:px-3.5">
        <div className="h-4 w-[88%] animate-pulse rounded bg-plum-50" />
        <div className="mt-2 h-4 w-[62%] animate-pulse rounded bg-plum-50" />
        <div className="mt-1.5 h-4 w-20 animate-pulse rounded bg-plum-50" />
        <div className="mt-2 h-6 w-16 animate-pulse rounded bg-plum-50" />
      </div>
      <div className="px-3 pb-3 pt-2.5 sm:px-3.5 sm:pb-3.5">
        <div className="h-10 animate-pulse rounded-xl bg-plum-50" />
      </div>
    </div>
  );
}
