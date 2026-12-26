import { TriangleAlert } from "lucide-react";

function ProductError() {
  return (
    <div
      role="alert"
      className="flex-1 flex flex-col items-center justify-center text-center gap-4 py-8"
    >
      <div
        aria-hidden="true"
        className="size-20 sm:size-24 rounded-full bg-btn-secondary flex items-center justify-center"
      >
        <TriangleAlert
          className="size-9 sm:size-10 text-main"
          strokeWidth={1.75}
        />
      </div>

      <div className="space-y-1.5 max-w-md">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-main">
          We couldn&apos;t load the products
        </h1>
        <p className="text-help text-sm sm:text-base">
          Please check your internet connection and try again.
        </p>
      </div>
    </div>
  );
}

export default ProductError;
