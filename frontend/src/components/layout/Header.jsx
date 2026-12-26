import { Link } from "react-router";
import logoNutrishop from "#/assets/logo-nutrishop.svg";
import CartBtn from "#/features/cart/components/CartBtn.jsx";
import SearchBar from "#/features/products/components/SearchBar.jsx";

function Header({ search, onSearch }) {
  return (
    <header className="sticky top-0 z-40 bg-header text-main py-4 border-b border-border">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3 px-4 sm:px-6">
        <Link
          to="/"
          onClick={() => onSearch("")}
          className="shrink-0 flex items-center gap-1.5 hover:opacity-75 transition-all duration-300 ease-linear active:scale-95"
        >
          <img src={logoNutrishop} alt="" className="h-7 lg:h-8 w-auto" />
          <span className="font-display text-lg lg:text-xl font-bold tracking-tight">
            NutriShop
          </span>
        </Link>
        <div className="flex flex-1 items-center justify-end gap-2 min-w-0">
          <SearchBar value={search} onChange={onSearch} />
          <CartBtn />
        </div>
      </div>
    </header>
  );
}

export default Header;
