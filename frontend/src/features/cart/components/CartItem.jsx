import { Minus, Plus, Trash2 } from "lucide-react";
import { Link } from "react-router";

function CartItem({ item, onUpdateQuantity, onRemove }) {
  const formattedPrice = Number(item.price).toFixed(2);
  const eachTotalProduct = Number(item.price * item.quantity).toFixed(2);

  return (
    <li className="bg-cards rounded-2xl border border-border/70 shadow-xs p-4 sm:p-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-3.5 sm:gap-4 min-w-0 flex-1">
        <Link
          to={`/products/${item.id}`}
          className="size-16 sm:size-18 shrink-0 rounded-xl overflow-hidden bg-page border border-border/50 hover:opacity-85 transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <img
            src={item.image}
            alt={item.name}
            width={72}
            height={72}
            loading="lazy"
            decoding="async"
            draggable="false"
            className="w-full h-full object-cover"
          />
        </Link>

        <div className="min-w-0 flex-1">
          <Link
            to={`/products/${item.id}`}
            className="hover:underline underline-offset-2 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <h2 className="font-display font-bold text-main text-sm sm:text-base leading-snug">
              {item.name}
            </h2>
          </Link>
          <p className="text-help text-xs sm:text-sm mt-0.5 tabular-nums">
            ${formattedPrice} each
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between sm:justify-end gap-3 sm:gap-4 shrink-0">
        <div
          className="flex items-center gap-2 sm:gap-2.5"
          role="group"
          aria-label="Quantity controls"
        >
          <button
            type="button"
            disabled={item.quantity <= 1}
            onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
            aria-label="Decrease quantity"
            className="size-9 rounded-lg border border-border bg-cards text-main inline-flex items-center justify-center hover:border-primary hover:text-primary transition-colors active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <Minus className="size-4" strokeWidth={2} aria-hidden="true" />
          </button>

          <span className="min-w-7 text-center font-display font-bold text-main text-sm sm:text-base tabular-nums">
            {item.quantity}
          </span>

          <button
            type="button"
            aria-label="Increase quantity"
            disabled={item.quantity >= item.stock}
            onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
            className="size-9 rounded-lg border border-border bg-cards text-main inline-flex items-center justify-center hover:border-primary hover:text-primary transition-colors active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <Plus className="size-4" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <p className="min-w-20 sm:min-w-22 text-right font-display font-bold text-main text-base sm:text-lg tabular-nums">
            ${eachTotalProduct}
          </p>
          <button
            type="button"
            onClick={() => onRemove(item.id)}
            aria-label={`Remove ${item.name} from cart`}
            className="p-2 rounded-lg text-help inline-flex items-center justify-center hover:bg-red-50 hover:text-red-800 transition-colors active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <Trash2
              className="size-4 sm:size-4.5"
              strokeWidth={2}
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </li>
  );
}

export default CartItem;
