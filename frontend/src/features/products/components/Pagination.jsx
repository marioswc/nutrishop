import { ChevronLeft, ChevronRight } from "lucide-react";

function Pagination({ pagination, onPageChange }) {
  if (!pagination || pagination.totalPages <= 1) return null;

  return (
    <div className="mt-6 pt-4 border-t border-border/70 flex flex-col sm:flex-row items-center justify-between gap-3">
      <p className="text-sm text-help tabular-nums">
        <span className="font-semibold text-main">{pagination.total}</span>{" "}
        items
      </p>

      <nav aria-label="Pagination" className="flex items-center gap-2">
        <button
          type="button"
          aria-label="Go to previous page"
          onClick={() => onPageChange(pagination.page - 1)}
          disabled={!pagination.hasPrevPage}
          className="inline-flex items-center gap-1 px-3 py-1.5 text-sm font-medium text-main bg-cards rounded-lg border border-border shadow-xs hover:border-primary transition-colors active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:border-border disabled:active:scale-100"
        >
          <ChevronLeft className="size-4" strokeWidth={2} aria-hidden="true" />
          <span>Prev</span>
        </button>

        <span
          aria-current="page"
          className="px-2.5 text-sm text-help tabular-nums"
        >
          Page{" "}
          <span className="font-semibold text-main">{pagination.page}</span> of{" "}
          <span className="font-semibold text-main">
            {pagination.totalPages}
          </span>
        </span>

        <button
          type="button"
          aria-label="Go to next page"
          onClick={() => onPageChange(pagination.page + 1)}
          disabled={!pagination.hasNextPage}
          className="inline-flex items-center gap-1 px-3 py-1.5 text-sm font-medium text-main bg-cards rounded-lg border border-border shadow-xs hover:border-primary transition-colors active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:border-border disabled:active:scale-100"
        >
          <span>Next</span>
          <ChevronRight className="size-4" strokeWidth={2} aria-hidden="true" />
        </button>
      </nav>
    </div>
  );
}

export default Pagination;
