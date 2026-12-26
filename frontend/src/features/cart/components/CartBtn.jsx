import { ShoppingBag } from "lucide-react";
import { Link } from "react-router";
import { useCart } from "../hooks/useCart.js";

function CartBtn() {
  const { totalItems } = useCart();

  return (
    <Link
      to="/cart"
      aria-label={`Open cart, ${totalItems} items`}
      className="relative shrink-0 bg-btn-secondary text-main p-2 rounded-md hover:bg-primary hover:text-light transition-all duration-300 ease-linear active:scale-85"
    >
      <ShoppingBag
        className="size-5 block"
        strokeWidth={2}
        aria-hidden="true"
      />
      {totalItems > 0 && (
        <span
          className="absolute -top-1.5 -right-1.5 min-w-5 h-5 px-1 flex items-center justify-center rounded-full bg-primary text-light text-[11px] font-bold
        leading-none tabular-nums"
        >
          {totalItems > 99 ? "99+" : totalItems}
        </span>
      )}
    </Link>
  );
}

export default CartBtn;
