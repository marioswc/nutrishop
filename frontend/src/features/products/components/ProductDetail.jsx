import { ArrowLeft, Check, Minus, Plus } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { useCart } from "#/features/cart/hooks/useCart.js";
import { useCategories } from "../hooks/useCategories";

function ProductDetail({ product }) {
  const formattedPrice = Number(product.price).toFixed(2);
  const { items, addItem } = useCart();
  const { categories } = useCategories();
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);
  const timeoutRef = useRef(null);

  useEffect(() => {
    return () => clearTimeout(timeoutRef.current);
  }, []);

  const categoryName = categories.find(
    (c) => c.id === product.category_id,
  )?.name;
  const cartItem = items.find((item) => item.id === product.id);
  const quantityInCart = cartItem?.quantity ?? 0;
  const remainingStock = Math.max(0, product.stock - quantityInCart);
  const isOutOfStock = product.stock <= 0;
  const isMaxInCart = !isOutOfStock && remainingStock === 0;
  const isDisabled = isOutOfStock || isMaxInCart;
  const effectiveQuantity = Math.min(quantity, Math.max(1, remainingStock));

  function handleAddToCart() {
    if (isDisabled) return;
    addItem(product, effectiveQuantity);
    setQuantity(1);
    setJustAdded(true);
    clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setJustAdded(false), 1500);
  }

  let buttonLabel = "Add to cart";
  if (isOutOfStock) {
    buttonLabel = "Out of stock";
  } else if (isMaxInCart) {
    buttonLabel = "Max stock in cart";
  } else if (justAdded) {
    buttonLabel = "Added to cart";
  }

  return (
    <div className="w-full">
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-help hover:text-main transition-colors mb-6 rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        <ArrowLeft
          className="size-4 shrink-0"
          strokeWidth={2}
          aria-hidden="true"
        />
        <span>Back to catalog</span>
      </Link>

      <article className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-start">
        <div className="aspect-square w-full overflow-hidden rounded-2xl bg-cards border border-border/70 shadow-xs">
          <img
            src={product.image}
            alt={product.name}
            width={600}
            height={600}
            decoding="async"
            draggable="false"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="flex flex-col gap-4 sm:gap-5">
          <div className="space-y-2">
            <p className="text-sm font-medium text-help">
              {categoryName || "Uncategorized"}
            </p>
            <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-main leading-tight">
              {product.name}
            </h1>
          </div>

          <p className="font-display text-2xl sm:text-3xl font-bold text-main tabular-nums">
            ${formattedPrice}
          </p>

          <p className="text-help text-sm sm:text-base leading-relaxed">
            {product.description}
          </p>

          <p className="text-sm font-semibold text-main">
            {isOutOfStock ? (
              "Currently out of stock"
            ) : (
              <>
                In stock: <span className="tabular-nums">{product.stock}</span>{" "}
                units available
                {quantityInCart > 0 && (
                  <span className="text-help font-normal">
                    {" "}
                    ({quantityInCart} in your cart)
                  </span>
                )}
              </>
            )}
          </p>

          <div className="mt-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            {!isDisabled && (
              <div
                className="inline-flex items-center justify-between sm:justify-center gap-2 rounded-xl border border-border bg-cards p-1 shrink-0"
                role="group"
                aria-label="Quantity selector"
              >
                <button
                  type="button"
                  disabled={effectiveQuantity <= 1}
                  onClick={() =>
                    setQuantity((prev) => Math.max(1, prev - 1))
                  }
                  aria-label="Decrease quantity"
                  className="size-10 rounded-lg text-main inline-flex items-center justify-center hover:bg-page transition-colors active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <Minus className="size-4" strokeWidth={2} aria-hidden="true" />
                </button>
                <span className="min-w-8 text-center font-display font-bold text-main text-base tabular-nums">
                  {effectiveQuantity}
                </span>
                <button
                  type="button"
                  disabled={effectiveQuantity >= remainingStock}
                  onClick={() =>
                    setQuantity((prev) => Math.min(remainingStock, prev + 1))
                  }
                  aria-label="Increase quantity"
                  className="size-10 rounded-lg text-main inline-flex items-center justify-center hover:bg-page transition-colors active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <Plus className="size-4" strokeWidth={2} aria-hidden="true" />
                </button>
              </div>
            )}

            <button
              type="button"
              disabled={isDisabled}
              aria-live="polite"
              aria-label={
                isOutOfStock
                  ? `${product.name} is out of stock`
                  : isMaxInCart
                    ? `Maximum stock of ${product.name} already in cart`
                    : `Add ${effectiveQuantity} ${product.name} to cart`
              }
              onClick={handleAddToCart}
              className={`w-full inline-flex items-center justify-center gap-2 font-display font-semibold text-sm sm:text-base py-3 px-6 rounded-xl transition-all duration-200 active:scale-98 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-40 disabled:cursor-not-allowed disabled:active:scale-100 ${
                justAdded
                  ? "bg-secondary text-main"
                  : "bg-primary text-light hover:bg-primary-hover disabled:hover:bg-primary"
              }`}
            >
              {justAdded && (
                <Check className="size-4.5 shrink-0" strokeWidth={2.5} aria-hidden="true" />
              )}
              <span>{buttonLabel}</span>
            </button>
          </div>
        </div>
      </article>
    </div>
  );
}

export default ProductDetail;
