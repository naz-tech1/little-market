import type { FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useCartStore } from "../features/cart/cartStore";
import { useOrderStore } from "../features/orders/orderStore";
import { formatCurrency } from "../lib/formatCurrency";
import type { Order } from "../types/order";

const SHIPPING_COUNTRIES = [
  "Nigeria",
  "Ghana",
  "Kenya",
  "South Africa",
  "Uganda",
  "Tanzania",
  "Rwanda",
  "Senegal",
  "United Kingdom",
  "United States",
] as const;

export default function CheckoutScreen() {
  const navigate = useNavigate();
  const location = useLocation();

  const cartItems = useCartStore((state) => state.items);
  const removeItem = useCartStore((state) => state.removeItem);
  const addOrder = useOrderStore((state) => state.addOrder);

  type CheckoutLocationState = {
    checkoutItems?: typeof cartItems;
  };

  const routeState = location.state as CheckoutLocationState | null;
  const items = routeState?.checkoutItems ?? [];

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

    // Remove only the products included in this order.
    // Unselected products remain in the cart.
    for (const item of items) {
      removeItem(item.product.id);
    }

    navigate(`/checkout/success/${order.id}`, { replace: true });
  }

  if (items.length === 0) {
    return (
      <section className="rounded-lg bg-white p-6 text-center sm:p-8">
        <h1 className="text-xl font-bold sm:text-2xl">
          No products selected
        </h1>
        <p className="mt-2 text-sm text-stone-600">
          Select one or more products in your cart before checking out.
        </p>
        <Link
          to="/cart"
          className="mt-4 inline-block font-semibold text-orange-800 underline"
        >
          Return to your cart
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
        className="mt-5 grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_340px]"
      >
        <div className="min-w-0 space-y-5">
          <fieldset className="rounded-lg border border-stone-200 bg-white p-4 sm:p-7">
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
                <select
                  name="country"
                  autoComplete="country-name"
                  required
                  defaultValue=""
                  className={inputClass}
                >
                  <option value="" disabled>
                    Select your country
                  </option>
                  {SHIPPING_COUNTRIES.map((country) => (
                    <option key={country} value={country}>
                      {country}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </fieldset>

          <p className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-xs leading-5 text-amber-900">
            Demo only: this form does not process payments or save your contact
            or delivery details. Do not enter real sensitive information.
          </p>
        </div>

        <aside className="min-w-0 rounded-lg border border-stone-200 bg-white p-4 sm:p-5">
          <h2 className="font-bold">Selected products</h2>

          <ul className="mt-4 space-y-3 border-b border-stone-200 pb-4 text-sm">
            {items.map(({ product, quantity }) => (
              <li
                key={product.id}
                className="flex flex-col justify-between gap-1 min-[400px]:flex-row min-[400px]:gap-3"
              >
                <span className="break-words text-stone-600">
                  {product.title} × {quantity}
                </span>
                <strong className="shrink-0">
                  {formatCurrency(product.price * quantity)}
                </strong>
              </li>
            ))}
          </ul>

          <div className="mt-4 space-y-2 text-sm">
            <p className="flex justify-between gap-3">
              <span>Subtotal</span>
              <span>{formatCurrency(subtotal)}</span>
            </p>
            <p className="flex justify-between gap-3">
              <span>Shipping</span>
              <span>{shipping === 0 ? "Free" : formatCurrency(shipping)}</span>
            </p>
            <p className="flex justify-between gap-3 border-t border-stone-200 pt-3 text-base font-bold">
              <span>Total</span>
              <span>{formatCurrency(total)}</span>
            </p>
          </div>

          <button
            type="submit"
            className="mt-5 min-h-12 w-full rounded bg-orange-500 px-4 py-3 font-bold text-white hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2"
          >
            Place demo order
          </button>

          <Link
            to="/cart"
            className="mt-4 block text-center text-xs font-semibold text-stone-600 underline"
          >
            Return to cart
          </Link>
        </aside>
      </form>
    </section>
  );
}