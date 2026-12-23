import { ShoppingBagIcon } from "lucide-react";

function ProductCard({ product }) {
  const formattedPrice = Number(product.price).toFixed(2);

  return (
    <article className="w-full h-full min-w-0 flex flex-col bg-cards rounded-xl border border-border/70 shadow-sm hover:shadow-md hover:border-border transition-all duration-300 group overflow-hidden">
      <div className="p-2 pb-0">
        <div className="aspect-square w-full overflow-hidden rounded-lg bg-page">
          <img
            src={product.image}
            alt={product.name}
            draggable="false"
            loading="lazy"
            width={600}
            height={600}
            decoding="async"
            className="w-full h-full object-cover group-hover:scale-105 group-hover:-rotate-1 transition-transform duration-300 ease-out"
          />
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-2.5 sm:p-3">
        <h2 className="font-display text-xs sm:text-sm font-semibold leading-snug text-main line-clamp-2">
          {product.name}
        </h2>

        <div className="mt-auto pt-1 flex items-center justify-between gap-1.5">
          <p className="text-main text-base sm:text-lg font-bold font-display tabular-nums">
            ${formattedPrice}
          </p>
          <button
            type="button"
            aria-label={`Add ${product.name} to cart`}
            className="shrink-0 bg-primary text-light p-2 rounded-lg hover:bg-primary-hover transition-all duration-200 active:scale-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <ShoppingBagIcon
              className="size-4 sm:size-4.5"
              strokeWidth={2}
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
