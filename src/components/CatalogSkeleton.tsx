import ProductGridSkeleton from "@/components/ProductGridSkeleton";

const BONE = "animate-pulse rounded-full bg-plum-100/70";

/** The category and shop layout while the next page arrives: crumbs, banner, toolbar, grid. */
export function CatalogSkeleton() {
  return (
    <div aria-hidden className="space-y-4 px-3 pb-4 pt-3 sm:px-4 sm:pt-4 lg:px-3 lg:pt-3">
      <div className={`${BONE} h-8 w-48`} />
      <div className="h-28 animate-pulse rounded-3xl bg-plum-100/50 md:h-32" />
      <div className="flex justify-between">
        <div className={`${BONE} h-10 w-28`} />
        <div className={`${BONE} h-10 w-40`} />
      </div>
      <ProductGridSkeleton count={10} />
    </div>
  );
}

/** A product page: gallery beside the buy box. */
export function ProductSkeleton() {
  return (
    <div aria-hidden className="space-y-4 px-3 pb-4 pt-3 sm:px-4 sm:pt-4 lg:px-3 lg:pt-3">
      <div className={`${BONE} h-8 w-56`} />
      <div className="grid gap-6 md:grid-cols-2">
        <div className="aspect-square animate-pulse rounded-3xl bg-plum-100/50" />
        <div className="space-y-4">
          <div className={`${BONE} h-8 w-4/5`} />
          <div className={`${BONE} h-5 w-32`} />
          <div className={`${BONE} h-10 w-40`} />
          <div className="h-24 animate-pulse rounded-2xl bg-plum-100/50" />
          <div className={`${BONE} h-12 w-full`} />
          <div className={`${BONE} h-12 w-full`} />
        </div>
      </div>
    </div>
  );
}

/** Every other page: a title and blocks of text. */
export function PageSkeleton() {
  return (
    <div aria-hidden className="mx-auto max-w-4xl space-y-4 px-3 pb-8 pt-4 sm:px-4">
      <div className="h-28 animate-pulse rounded-3xl bg-plum-100/50" />
      {[0, 1, 2].map((i) => (
        <div key={i} className="h-32 animate-pulse rounded-2xl bg-plum-100/40" />
      ))}
    </div>
  );
}
