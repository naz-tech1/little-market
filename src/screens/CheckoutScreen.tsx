import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCartStore } from "../features/cart/cartStore";
import { useOrderStore } from "../features/orders/orderStore";
import { formatCurrency } from "../lib/formatCurrency";
import type { CustomerDetails, Order } from "../types/order";

export default function CheckoutScreen() {
  const navigate = useNavigate();
  const items = useCartStore((state) => state.items);
  const clearCart = useCartStore((state) => state.clearCart);
  const addOrder = useOrderStore((state) => state.addOrder);

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );
  const shipping = subtotal >= 100 ? 0 : 5;
  const total = subtotal + shipping;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (items.length === 0) return;

    const formData = new FormData(event.currentTarget);
    const customer: CustomerDetails = {
      fullName: String(formData.get("fullName") ?? ""),
      email: String(formData.get("email") ?? ""),
      address: String(formData.get("address") ?? ""),
      city: String(formData.get("city") ?? ""),
      postalCode: String(formData.get("postalCode") ?? ""),
      country: String(formData.get("country") ?? ""),
    };

    const order: Order = {
      id: `LM-${Date.now()}`,
      createdAt: new Date().toISOString(),
      customer,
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
      <section className="rounded-2xl bg-white p-8 text-center">
        <h1 className="text-2xl font-bold">There are no items to check out</h1>
        <Link to="/" className="mt-4 inline-block font-semibold text-green-900 underline">
          Return to shop
        </Link>
      </section>
    );
  }

  const fieldClass =
    "mt-1 w-full rounded-xl border border-stone-300 bg-white px-3 py-2.5 outline-none focus:border-green-700 focus:ring-2 focus:ring-green-100";

  return (
    <section>
      <h1 className="text-3xl font-bold">Checkout</h1>
      <p className="mt-2 text-stone-600">
        Enter your contact and delivery details to review this demo order.
      </p>

      <form
        onSubmit={handleSubmit}
        className="mt-6 grid items-start gap-6 lg:grid-cols-[1fr_360px]"
      >
        <div className="space-y-6">
          <fieldset className="rounded-2xl border border-stone-200 bg-white p-5 sm:p-7">
            <legend className="px-2 text-xl font-bold">Contact and delivery</legend>
            <div className="mt-2 grid gap-4 sm:grid-cols-2">
              <label className="sm:col-span-2">
                Full name
                <input className={fieldClass} name="fullName" autoComplete="name" required />
              </label>
              <label className="sm:col-span-2">
                Email
                <input className={fieldClass} type="email" name="email" autoComplete="email" required />
              </label>
              <label className="sm:col-span-2">
                Street address
                <input className={fieldClass} name="address" autoComplete="street-address" required />
              </label>
              <label>
                City
                <input className={fieldClass} name="city" autoComplete="address-level2" required />
              </label>
              <label>
                Postal code
                <input className={fieldClass} name="postalCode" autoComplete="postal-code" required />
              </label>
              <label className="sm:col-span-2">
                Country
                <input className={fieldClass} name="country" autoComplete="country-name" required />
              </label>
            </div>
          </fieldset>

          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
            Demo checkout only: this form does not process a payment or send
            personal details to a server.
          </div>

          <Link to="/cart" className="text-sm font-semibold text-green-900 underline">
            ← Return to cart
          </Link>
        </div>

        <aside className="rounded-2xl border border-stone-200 bg-white p-5 sm:p-6">
          <h2 className="text-xl font-bold">Order summary</h2>
          <ul className="mt-4 space-y-3 border-b border-stone-200 pb-4">
            {items.map(({ product, quantity }) => (
              <li key={product.id} className="flex justify-between gap-4 text-sm">
                <span className="text-stone-600">
                  {product.title} × {quantity}
                </span>
                <strong>{formatCurrency(product.price * quantity)}</strong>
              </li>
            ))}
          </ul>
          <div className="mt-4 space-y-2 text-sm">
            <p className="flex justify-between">
              <span>Subtotal</span><span>{formatCurrency(subtotal)}</span>
            </p>
            <p className="flex justify-between">
              <span>Shipping</span>
              <span>{shipping === 0 ? "Free" : formatCurrency(shipping)}</span>
            </p>
            <p className="flex justify-between border-t border-stone-200 pt-3 text-base font-bold">
              <span>Total</span><span>{formatCurrency(total)}</span>
            </p>
          </div>
          <button
            type="submit"
            className="mt-5 w-full rounded-xl bg-green-800 px-4 py-3 font-semibold text-white hover:bg-green-900"
          >
            Place demo order
          </button>
        </aside>
      </form>
    </section>
  );
}