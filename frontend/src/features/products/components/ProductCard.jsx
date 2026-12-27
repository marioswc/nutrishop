import { Check, ShoppingBagIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { useCart } from "#/features/cart/hooks/useCart.js";

function ProductCard({ product }) {
  const formattedPrice = Number(product.price).toFixed(2);
  const { items, addItem } = useCart();
  const [justAdded, setJustAdded] = useState(false);
  const timeoutRef = useRef(null);

  useEffect(() => {
    return () => clearTimeout(timeoutRef.current);
  }, []);

  const cartItem = items.find((item) => item.id === product.id);
  const isOutOfStock = product.stock <= 0;
  const isMaxInCart = (cartItem?.quantity ?? 0) >= product.stock;
  const isDisabled = isOutOfStock || isMaxInCart;

  function handleAddToCart() {
    addItem(product);
    setJustAdded(true);
    clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setJustAdded(false), 1200);
  }

  return (
    <article className="w-full h-full min-w-0 flex flex-col bg-cards rounded-xl border border-border/70 shadow-sm hover:shadow-md hover:border-border transition-all duration-300 group overflow-hidden">
      <Link to={`/products/${product.id}`}>
        <div className="p-2 pb-0 border-b border-border/70">
          <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-cards">
            <img
              src={product.image}
              alt={product.name}
              draggable="false"
              loading="lazy"
              width={600}
              height={600}
              decoding="async"
              className={`w-full h-full object-cover group-hover:scale-105 group-hover:-rotate-1 transition-transform duration-300 ease-out ${
                isOutOfStock ? "opacity-60 grayscale" : ""
              }`}
            />
            {isOutOfStock && (
              <span className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-primary text-light text-[11px] font-semibold">
                Out of stock
              </span>
            )}
          </div>
        </div>
      </Link>
      <div className="flex flex-1 flex-col gap-2 p-2.5 sm:p-3">
        <Link to={`/products/${product.id}`}>
          <h2 className="font-display text-xs sm:text-sm font-semibold text-main text-pretty">
            {product.name}
          </h2>
          <p className="text-help text-xs line-clamp-2">
            {product.category_name || "Uncategorized"}
          </p>
        </Link>
        <div className="mt-auto pt-1 flex items-center justify-between gap-1.5">
          <p className="text-main text-base sm:text-lg font-bold font-display tabular-nums">
            ${formattedPrice}
          </p>
          <button
            type="button"
            disabled={isDisabled}
            aria-label={
              isOutOfStock
                ? `${product.name} is out of stock`
                : isMaxInCart
                  ? `Maximum stock of ${product.name} already in cart`
                  : justAdded
                    ? `${product.name} added to cart`
                    : `Add ${product.name} to cart`
            }
            onClick={handleAddToCart}
            className={`shrink-0 p-2 rounded-lg transition-all duration-200 active:scale-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-50 disabled:cursor-not-allowed ${
              justAdded
                ? "bg-secondary text-main"
                : "bg-primary text-light hover:bg-primary-hover"
            }`}
          >
            {justAdded ? (
              <Check
                className="size-4 sm:size-4.5"
                strokeWidth={2.5}
                aria-hidden="true"
              />
            ) : (
              <ShoppingBagIcon
                className="size-4 sm:size-4.5"
                strokeWidth={2}
                aria-hidden="true"
              />
            )}
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
