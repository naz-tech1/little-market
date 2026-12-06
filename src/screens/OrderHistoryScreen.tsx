import { Link } from "react-router-dom";
import { useOrderStore } from "../features/orders/orderStore";
import { formatCurrency } from "../lib/formatCurrency";

export default function OrderHistoryScreen() {
  const orders = useOrderStore((state) => state.orders);

  if (orders.length === 0) {
    return (
      <section className="rounded-lg bg-white p-8 text-center">
        <h1 className="text-2xl font-bold">No demo orders yet</h1>
        <p className="mt-2 text-sm text-stone-600">
          Orders you place in this browser will appear here.
        </p>
        <Link to="/" className="mt-5 inline-flex rounded bg-orange-500 px-5 py-3 font-bold text-white">
          Start shopping
        </Link>
      </section>
    );
  }

  return (
    <section>
      <h1 className="text-2xl font-bold sm:text-3xl">Order history</h1>

      <div className="mt-5 space-y-4">
        {orders.map((order) => (
          <article
            key={order.id}
            className="rounded-lg border border-stone-200 bg-white p-4 sm:p-5"
          >
            <div className="flex flex-wrap justify-between gap-3 border-b border-stone-200 pb-4">
              <div>
                <h2 className="font-bold">Order {order.id}</h2>
                <p className="mt-1 text-xs text-stone-500">
                  {new Date(order.createdAt).toLocaleString()}
                </p>
              </div>
              <strong>{formatCurrency(order.total)}</strong>
            </div>

            <ul className="mt-4 space-y-2 text-sm">
              {order.items.map(({ product, quantity }) => (
                <li key={product.id} className="flex justify-between gap-3">
                  <span className="text-stone-600">
                    {product.title} × {quantity}
                  </span>
                  <span>{formatCurrency(product.price * quantity)}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}