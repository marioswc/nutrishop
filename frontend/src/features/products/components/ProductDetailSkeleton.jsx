function ProductDetailSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading product"
      className="w-full animate-pulse"
    >
      <div
        aria-hidden="true"
        className="h-5 w-32 rounded bg-skeleton mb-6"
      />

      <div
        aria-hidden="true"
        className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-start"
      >
        <div className="aspect-square w-full rounded-2xl bg-skeleton border border-border/70" />

        <div className="flex flex-col gap-4 sm:gap-5">
          <div className="space-y-2.5">
            <div className="h-4 w-24 rounded bg-skeleton" />
            <div className="h-8 sm:h-9 w-5/6 rounded-lg bg-skeleton" />
            <div className="h-8 sm:h-9 w-3/5 rounded-lg bg-skeleton" />
          </div>

          <div className="h-8 sm:h-9 w-28 rounded-lg bg-skeleton" />

          <div className="space-y-2">
            <div className="h-4 w-full rounded bg-skeleton" />
            <div className="h-4 w-11/12 rounded bg-skeleton" />
            <div className="h-4 w-2/3 rounded bg-skeleton" />
          </div>

          <div className="h-4 w-44 rounded bg-skeleton" />

          <div className="mt-1 h-12 w-full rounded-xl bg-skeleton" />
        </div>
      </div>

      <span className="sr-only">Loading product...</span>
    </div>
  );
}

export default ProductDetailSkeleton;
