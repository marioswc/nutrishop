import { Lock, MoveLeft } from "lucide-react";
import { Link } from "react-router";

function OrderSummary({ totalPrice }) {
  const formattedTotal = Number(totalPrice).toFixed(2);
  return (
    <aside
      aria-label="Order summary"
      className="w-full lg:sticky lg:top-24 bg-cards rounded-2xl border border-border/70 shadow-xs p-5 sm:p-6 flex flex-col gap-4"
    >
      <h2 className="font-display text-xl font-bold text-main">
        Order summary
      </h2>

      <dl className="flex flex-col gap-3 text-sm">
        <div className="flex items-center justify-between gap-2">
          <dt className="text-help">Subtotal</dt>
          <dd className="font-display font-bold text-main text-base tabular-nums">
            ${formattedTotal}
          </dd>
        </div>
        <div className="flex items-center justify-between gap-2">
          <dt className="text-help">Shipping</dt>
          <dd className="font-display font-bold text-main text-sm">
            At checkout
          </dd>
        </div>
      </dl>

      <hr className="border-t-2 border-main/80" />

      <div className="flex items-center justify-between gap-2">
        <span className="font-display font-bold text-main text-base">
          Total
        </span>
        <span className="font-display font-bold text-main text-2xl tabular-nums">
          ${formattedTotal}
        </span>
      </div>

      <Link
        to="/"
        className="w-full inline-flex items-center justify-center gap-2 bg-primary text-light font-display font-semibold py-2.5 px-4 rounded-xl hover:bg-primary-hover transition-all duration-200 active:scale-98 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        <Lock className="size-4 shrink-0" strokeWidth={2} aria-hidden="true" />
        <span>Checkout</span>
      </Link>

      <Link
        to="/"
        className="w-full inline-flex items-center justify-center gap-1.5 text-sm text-main/80 hover:text-primary transition-colors py-1.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        <MoveLeft
          className="size-4 shrink-0"
          strokeWidth={2}
          aria-hidden="true"
        />
        <span>Continue shopping</span>
      </Link>
    </aside>
  );
}

export default OrderSummary;
