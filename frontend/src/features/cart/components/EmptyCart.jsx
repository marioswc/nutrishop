import { ShoppingCart } from "lucide-react";
import { Link } from "react-router";

function EmptyCart() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center text-center gap-4 py-8">
      <div
        aria-hidden="true"
        className="size-20 sm:size-24 rounded-full bg-btn-secondary flex items-center justify-center"
      >
        <ShoppingCart
          className="size-9 sm:size-10 text-primary"
          strokeWidth={1.75}
        />
      </div>

      <div className="space-y-1.5">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-main">
          Your cart is empty
        </h1>
        <p className="text-help text-sm sm:text-base">
          Products you add will show up here.
        </p>
      </div>

      <Link
        to="/"
        className="mt-1 inline-flex items-center justify-center bg-primary text-light font-display font-semibold text-sm sm:text-base px-6 py-2.5 rounded-xl hover:bg-primary-hover transition-all duration-200 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        Shop products
      </Link>
    </div>
  );
}

export default EmptyCart;
