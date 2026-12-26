import { ArrowLeft } from "lucide-react";
import { Link } from "react-router";
import { useCart } from "#/features/cart/hooks/useCart.js";
import { useCategories } from "../hooks/useCategories";

function ProductDetail({ product }) {
  const formattedPrice = Number(product.price).toFixed(2);
  const { items, addItem } = useCart();
  const { categories } = useCategories();

  const categoryName = categories.find(
    (c) => c.id === product.category_id,
  )?.name;
  const cartItem = items.find((item) => item.id === product.id);
  const isOutOfStock =
    product.stock <= 0 || (cartItem?.quantity ?? 0) >= product.stock;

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
            In stock: <span className="tabular-nums">{product.stock}</span>{" "}
            units available
          </p>

          <button
            type="button"
            disabled={isOutOfStock}
            aria-label={
              product.stock <= 0
                ? `${product.name} is out of stock`
                : `Add ${product.name} to cart`
            }
            onClick={() => addItem(product)}
            className="mt-1 w-full bg-primary text-light font-display font-semibold text-sm sm:text-base py-3 px-6 rounded-xl hover:bg-primary-hover transition-all duration-200 active:scale-98 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-primary disabled:active:scale-100"
          >
            Add to cart
          </button>
        </div>
      </article>
    </div>
  );
}

export default ProductDetail;
