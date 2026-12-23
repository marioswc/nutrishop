import { Search, ShoppingBag } from "lucide-react";
import logoNutrishop from "#/assets/logo-nutrishop.svg";

function Header() {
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
              className="w-full min-w-0 bg-transparent text-main placeholder:text-help py-1.5 focus:outline-none"
            />
          </div>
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
