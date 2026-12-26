import { RotateCw, TriangleAlert } from "lucide-react";
import { Link } from "react-router";

function ProductError({
  icon: Icon = TriangleAlert,
  title = "Something went wrong",
  showBack = false,
  onRetry,
  message = "An unexpected error occurred. Please try again later.",
  children,
}) {
  return (
    <div
      role="alert"
      className="flex-1 flex flex-col items-center justify-center text-center gap-4 py-8 px-4"
    >
      <div
        aria-hidden="true"
        className="size-20 sm:size-24 rounded-full bg-btn-secondary flex items-center justify-center"
      >
        <Icon className="size-9 sm:size-10 text-main" strokeWidth={1.75} />
      </div>

      <div className="space-y-1.5 max-w-md">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-main">
          {title}
        </h1>
        <p className="text-help text-sm sm:text-base first-letter:uppercase">
          {message}
        </p>
      </div>

      {showBack && (
        <Link
          to="/"
          className="mt-1 inline-flex items-center justify-center bg-primary text-light font-display font-semibold text-sm sm:text-base px-6 py-2.5 rounded-xl hover:bg-primary-hover transition-all duration-200 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          Back to home
        </Link>
      )}

      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-1 inline-flex items-center justify-center gap-2 bg-secondary text-main font-display font-bold text-sm sm:text-base px-6 py-2.5 rounded-xl
        hover:brightness-95 transition-all duration-200 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <RotateCw
            className="size-4 shrink-0"
            strokeWidth={2.25}
            aria-hidden="true"
          />
          <span>Try again</span>
        </button>
      )}

      {children}
    </div>
  );
}

export default ProductError;
