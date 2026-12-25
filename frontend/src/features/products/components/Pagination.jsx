function Pagination({ pagination, onPageChange }) {
  if (!pagination || pagination?.totalPages <= 1) return null;
  return (
    <div className="flex items-center justify-end mt-5">
      <nav aria-label="Pagination" className="flex items-center gap-2 p-1">
        <button
          type="button"
          aria-label={`Go to previous page`}
          onClick={() => onPageChange(pagination.page - 1)}
          disabled={pagination.hasPrevPage === false}
          className="text-help text-sm p-1 bg-cards rounded-md border border-border/70 shadow-xs hover:border-border transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <span className="px-2 py-1.5">Prev</span>
        </button>
        <span className="text-main font-medium text-sm p-1">
          {pagination.page}
        </span>
        <button
          type="button"
          aria-label={`Go to next page`}
          onClick={() => onPageChange(pagination.page + 1)}
          disabled={pagination.hasNextPage === false}
          className="text-help text-sm p-1 bg-cards rounded-md border border-border/70 shadow-xs hover:border-border transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <span className="px-2 py-1.5">Next</span>
        </button>
      </nav>
    </div>
  );
}

export default Pagination;
