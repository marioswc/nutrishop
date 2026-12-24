import { ShoppingBag } from "lucide-react";
import logoNutrishop from "#/assets/logo-nutrishop.svg";
import SearchBar from "../../features/products/components/SearchBar";

function Header({ search, onSearch }) {
  return (
    <header className="sticky top-0 z-40 bg-header text-main py-4 border-b border-border">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3 px-4 sm:px-6">
        <a
          href="/"
          className="shrink-0 flex items-center gap-1.5 hover:opacity-75 transition-all duration-300 ease-linear active:scale-95"
        >
          <img src={logoNutrishop} alt="" className="h-7 lg:h-8 w-auto" />
          <span className="font-display text-lg lg:text-xl font-bold tracking-tight">
            NutriShop
          </span>
        </a>
        <div className="flex flex-1 items-center justify-end gap-2 min-w-0">
          <SearchBar value={search} onChange={onSearch} />
          <button
            type="button"
            aria-label="Open cart"
            className="shrink-0 bg-btn-secondary text-main p-2 rounded-md hover:bg-primary hover:text-light transition-all duration-300 ease-linear active:scale-85"
          >
            <ShoppingBag
              className="size-5 block"
              strokeWidth={2}
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
