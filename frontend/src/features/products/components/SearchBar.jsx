import { Search, X } from "lucide-react";

function SearchBar({ value, onChange }) {
  return (
    <div className="w-full max-w-50 sm:max-w-xs min-w-0 flex items-center gap-1.5 border border-border px-2.5 rounded-lg bg-transparent text-sm focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20 transition-colors">
      <Search
        className="size-3.5 shrink-0 text-help"
        strokeWidth={2}
        aria-hidden="true"
      />
      <input
        type="search"
        aria-label="Search product"
        placeholder="Search product"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full min-w-0 bg-transparent text-main placeholder:text-help py-1.5 focus:outline-none [&::-webkit-search-cancel-button]:appearance-none"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="Clear search"
          className="shrink-0 p-0.5 rounded-md text-help hover:text-main hover:bg-btn-secondary/60 transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary"
        >
          <X className="size-3.5" strokeWidth={2.25} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

export default SearchBar;
