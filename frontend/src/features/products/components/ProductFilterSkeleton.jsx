function ProductFilterSkeleton({ count = 6 }) {
  return (
    <div
      role="status"
      aria-label="Loading categories"
      className="my-2 grid auto-rows-fr grid-cols-2 gap-2.5 md:grid-cols-3 lg:grid-cols-6"
    >
      {Array.from({ length: count }, (_, index) => (
        <div
          key={index}
          aria-hidden="true"
          className="h-9 rounded-lg bg-skeleton animate-pulse"
        />
      ))}
      <span className="sr-only">Loading categories...</span>
    </div>
  );
}

export default ProductFilterSkeleton;
