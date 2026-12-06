import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCartStore } from "../features/cart/cartStore";
import { useOrderStore } from "../features/orders/orderStore";
import { formatCurrency } from "../lib/formatCurrency";
import type { Order } from "../types/order";

export default function CheckoutScreen() {
  const navigate = useNavigate();

  const items = useCartStore((state) => state.items);
  const clearCart = useCartStore((state) => state.clearCart);
  const addOrder = useOrderStore((state) => state.addOrder);

  const subtotal = items.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0,
  );

  // Demo rule: the raw sample-price threshold is presented as illustrative NGN.
  const shipping = subtotal >= 100 ? 0 : 5;
  const total = subtotal + shipping;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (items.length === 0) return;

    // The browser validates required fields before this handler runs.
    // Customer details are intentionally not saved to localStorage.
    const orderId =
      typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : `LM-${Date.now()}`;

    const order: Order = {
      id: orderId,
      createdAt: new Date().toISOString(),
      items,
      subtotal,
      shipping,
      total,
    };

    addOrder(order);
    clearCart();
    navigate(`/checkout/success/${order.id}`);
  }

  if (items.length === 0) {
    return (
      <section className="rounded-lg bg-white p-8 text-center">
        <h1 className="text-xl font-bold">Your cart is empty</h1>
        <Link to="/" className="mt-4 inline-block font-semibold text-orange-800 underline">
          Return to shopping
        </Link>
      </section>
    );
  }

  const inputClass =
    "mt-1 w-full rounded border border-stone-300 px-3 py-3 text-sm outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100";

  return (
    <section>
      <h1 className="text-2xl font-bold sm:text-3xl">Checkout</h1>
      <p className="mt-2 text-sm text-stone-600">
        Enter delivery details to place a demo order.
      </p>

      <form
        onSubmit={handleSubmit}
        className="mt-5 grid items-start gap-5 lg:grid-cols-[1fr_340px]"
      >
        <div className="space-y-5">
          <fieldset className="rounded-lg border border-stone-200 bg-white p-5 sm:p-7">
            <legend className="px-2 text-lg font-bold">Delivery details</legend>

            <div className="mt-2 grid gap-4 sm:grid-cols-2">
              <label className="sm:col-span-2">
                Full name
                <input
                  name="fullName"
                  autoComplete="name"
                  required
                  className={inputClass}
                />
              </label>

              <label className="sm:col-span-2">
                Email address
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  required
                  className={inputClass}
                />
              </label>

              <label className="sm:col-span-2">
                Street address
                <input
                  name="address"
                  autoComplete="street-address"
                  required
                  className={inputClass}
                />
              </label>

              <label>
                City
                <input
                  name="city"
                  autoComplete="address-level2"
                  required
                  className={inputClass}
                />
              </label>

              <label>
                Postal code
                <input
                  name="postalCode"
                  autoComplete="postal-code"
                  required
                  className={inputClass}
                />
              </label>

              <label className="sm:col-span-2">
                Country
                <input
                  name="country"
                  autoComplete="country-name"
                  required
                  className={inputClass}
                />
              </label>
            </div>
          </fieldset>

          <p className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-xs leading-5 text-amber-900">
            Demo only: this form does not process payments or save your contact
            or delivery details. Do not enter real sensitive information.
          </p>
        </div>

        <aside className="rounded-lg border border-stone-200 bg-white p-5">
          <h2 className="font-bold">Order summary</h2>
          <ul className="mt-4 space-y-3 border-b border-stone-200 pb-4 text-sm">
            {items.map(({ product, quantity }) => (
              <li key={product.id} className="flex justify-between gap-3">
                <span className="text-stone-600">
                  {product.title} × {quantity}
                </span>
                <strong>{formatCurrency(product.price * quantity)}</strong>
              </li>
            ))}
          </ul>

          <div className="mt-4 space-y-2 text-sm">
            <p className="flex justify-between">
              <span>Subtotal</span>
              <span>{formatCurrency(subtotal)}</span>
            </p>
            <p className="flex justify-between">
              <span>Shipping</span>
              <span>{shipping === 0 ? "Free" : formatCurrency(shipping)}</span>
            </p>
            <p className="flex justify-between border-t border-stone-200 pt-3 text-base font-bold">
              <span>Total</span>
              <span>{formatCurrency(total)}</span>
            </p>
          </div>

          <button
            type="submit"
            className="mt-5 min-h-12 w-full rounded bg-orange-500 px-4 py-3 font-bold text-white hover:bg-orange-600"
          >
            Place demo order
          </button>

          <Link to="/cart" className="mt-4 block text-center text-xs font-semibold text-stone-600 underline">
            Return to cart
          </Link>
        </aside>
      </form>
    </section>
  );
}