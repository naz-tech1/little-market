import { Link } from "react-router-dom";
import { useOrderStore } from "../features/orders/orderStore";
import { formatCurrency } from "../lib/formatCurrency";

export default function OrderHistoryScreen() {
  const orders = useOrderStore((state) => state.orders);

  if (orders.length === 0) {
    return (
      <section className="rounded-2xl bg-white p-8 text-center">
        <h1 className="text-2xl font-bold">No orders yet</h1>
        <p className="mt-2 text-stone-600">
          Demo orders you place will be listed here.
        </p>
        <Link
          to="/"
          className="mt-5 inline-flex rounded-xl bg-green-800 px-5 py-3 font-semibold text-white"
        >
          Start shopping
        </Link>
      </section>
    );
  }

  return (
    <section>
      <h1 className="text-3xl font-bold">Order history</h1>
      <div className="mt-6 space-y-4">
        {orders.map((order) => (
          <article
            key={order.id}
            className="rounded-2xl border border-stone-200 bg-white p-5"
          >
            <div className="flex flex-wrap justify-between gap-3 border-b border-stone-200 pb-4">
              <div>
                <h2 className="font-bold">Order {order.id}</h2>
                <p className="mt-1 text-sm text-stone-500">
                  {new Date(order.createdAt).toLocaleString()}
                </p>
              </div>
              <strong>{formatCurrency(order.total)}</strong>
            </div>
            <ul className="mt-4 space-y-2 text-sm text-stone-600">
              {order.items.map(({ product, quantity }) => (
                <li key={product.id} className="flex justify-between gap-3">
                  <span>{product.title} × {quantity}</span>
                  <span>{formatCurrency(product.price * quantity)}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm">
              Delivering to {order.customer.fullName}, {order.customer.city}.
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}