function ProductGridSkeleton({ count = 10 }) {
  return (
    <div
      role="status"
      aria-label="Loading products"
      className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4"
    >
      {Array.from({ length: count }, (_, index) => (
        <div
          key={index}
          aria-hidden="true"
          className="w-full h-full flex flex-col bg-cards rounded-xl border border-border/70 overflow-hidden animate-pulse"
        >
          <div className="p-2 pb-0">
            <div className="aspect-square w-full rounded-lg bg-skeleton" />
          </div>

          <div className="flex flex-1 flex-col gap-2 p-2.5 sm:p-3">
            <div className="h-3.5 w-4/5 rounded bg-skeleton" />
            <div className="h-3.5 w-3/5 rounded bg-skeleton" />

            <div className="mt-auto pt-1 flex items-center justify-between gap-1.5">
              <div className="h-5 w-16 rounded bg-skeleton" />
              <div className="size-8 rounded-lg bg-skeleton" />
            </div>
          </div>
        </div>
      ))}
      <span className="sr-only">Loading products...</span>
    </div>
  );
}

export default ProductGridSkeleton;
