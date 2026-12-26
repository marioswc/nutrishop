import { Search } from "lucide-react";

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
        className="w-full min-w-0 bg-transparent text-main placeholder:text-help py-1.5 focus:outline-none"
      />
    </div>
  );
}

export default SearchBar;
