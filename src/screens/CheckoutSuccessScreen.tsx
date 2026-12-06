import { Link, useParams } from "react-router-dom";
import { useOrderStore } from "../features/orders/orderStore";
import { formatCurrency } from "../lib/formatCurrency";

export default function CheckoutSuccessScreen() {
  const { orderId } = useParams();
  const orders = useOrderStore((state) => state.orders);
  const order = orders.find((item) => item.id === orderId);

  if (!order) {
    return (
      <section className="rounded-lg bg-white p-8 text-center">
        <h1 className="text-xl font-bold">Order not found</h1>
        <p className="mt-2 text-sm text-stone-600">
          The demo order may have been cleared from this browser.
        </p>
        <Link to="/" className="mt-4 inline-block font-semibold text-orange-800 underline">
          Return to shopping
        </Link>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-2xl rounded-lg bg-white p-6 text-center sm:p-10">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-green-100 text-2xl font-bold text-green-800">
        ✓
      </div>
      <p className="mt-5 text-xs font-bold uppercase tracking-widest text-green-800">
        Demo order saved
      </p>
      <h1 className="mt-2 text-2xl font-extrabold sm:text-3xl">
        Thank you for shopping with little market
      </h1>
      <p className="mt-3 text-sm text-stone-600">
        Order reference: <strong>{order.id}</strong>
      </p>
      <p className="mt-2 text-sm text-stone-600">
        Total: <strong>{formatCurrency(order.total)}</strong>
      </p>

      <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
        <Link to="/orders" className="rounded bg-orange-500 px-5 py-3 text-sm font-bold text-white">
          View order history
        </Link>
        <Link to="/" className="rounded border border-stone-300 px-5 py-3 text-sm font-semibold">
          Continue shopping
        </Link>
      </div>
    </section>
  );
}