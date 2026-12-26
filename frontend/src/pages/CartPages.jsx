import { Trash2 } from "lucide-react";
import CartItem from "#/features/cart/components/CartItem.jsx";
import EmptyCart from "#/features/cart/components/EmptyCart.jsx";
import OrderSummary from "#/features/cart/components/OrderSummary.jsx";
import { useCart } from "#/features/cart/hooks/useCart";

function CartPages() {
  const {
    items,
    totalItems,
    totalPrice,
    updateItemQuantity,
    removeItem,
    clearCart,
  } = useCart();

  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-8 flex-1 flex flex-col">
      {items.length === 0 && <EmptyCart />}
      {items.length > 0 && (
        <>
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-main">
              Shopping Cart ({totalItems} {totalItems === 1 ? "item" : "items"})
            </h1>
            <button
              type="button"
              onClick={() => clearCart()}
              className="shrink-0 inline-flex items-center justify-center gap-1.5 bg-cards border border-border/80 shadow-xs text-help text-xs sm:text-sm font-medium px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl hover:border-red-200 hover:bg-red-50 hover:text-red-800 transition-all duration-200 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <Trash2
                className="size-3.5 sm:size-4 shrink-0"
                strokeWidth={2}
                aria-hidden="true"
              />
              <span>Clear cart</span>
            </button>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_340px] gap-6 items-start">
            <ul
              aria-label="Cart items"
              className="flex flex-col gap-3 sm:gap-4"
            >
              {items.map((item) => (
                <CartItem
                  key={item.id}
                  item={item}
                  onUpdateQuantity={updateItemQuantity}
                  onRemove={removeItem}
                />
              ))}
            </ul>

            <OrderSummary totalPrice={totalPrice} />
          </div>
        </>
      )}
    </section>
  );
}

export default CartPages;
