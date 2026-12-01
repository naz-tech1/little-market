import { Link } from "react-router-dom";
import { useCartStore } from "../features/cart/cartStore";
import { formatCurrency } from "../lib/formatCurrency";

export default function CartScreen() {
  const items = useCartStore((state) => state.items);
  const changeQuantity = useCartStore((state) => state.changeQuantity);
  const removeItem = useCartStore((state) => state.removeItem);

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );

  if (items.length === 0) {
    return (
      <section className="rounded-2xl bg-white p-8 text-center">
        <h1 className="text-2xl font-bold">Your cart is empty</h1>
        <p className="mt-2 text-stone-600">Add a product to get started.</p>
        <Link
          to="/"
          className="mt-5 inline-flex rounded-xl bg-green-800 px-5 py-3 font-semibold text-white"
        >
          Continue shopping
        </Link>
      </section>
    );
  }

  return (
    <section>
      <h1 className="text-3xl font-bold">Your cart</h1>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="space-y-3">
          {items.map(({ product, quantity }) => (
            <article
              key={product.id}
              className="flex flex-wrap items-center gap-4 rounded-2xl border border-stone-200 bg-white p-4"
            >
              <Link
                to={`/product/${product.id}`}
                className="flex h-24 w-24 items-center justify-center rounded-xl bg-stone-100 p-2"
              >
                <img
                  src={product.thumbnail}
                  alt={product.title}
                  className="h-full w-full object-contain"
                />
              </Link>

              <div className="min-w-40 flex-1">
                <Link to={`/product/${product.id}`} className="font-semibold">
                  {product.title}
                </Link>
                <p className="mt-1 text-sm text-stone-600">
                  {formatCurrency(product.price)} each
                </p>
                <button
                  type="button"
                  onClick={() => removeItem(product.id)}
                  className="mt-2 text-sm text-rose-700 underline"
                >
                  Remove
                </button>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  aria-label={`Decrease ${product.title} quantity`}
                  onClick={() => changeQuantity(product.id, -1)}
                  className="h-9 w-9 rounded-full border border-stone-300"
                >
                  −
                </button>
                <span aria-live="polite" className="min-w-5 text-center">
                  {quantity}
                </span>
                <button
                  type="button"
                  aria-label={`Increase ${product.title} quantity`}
                  onClick={() => changeQuantity(product.id, 1)}
                  className="h-9 w-9 rounded-full border border-stone-300"
                >
                  +
                </button>
              </div>

              <strong className="w-full text-right sm:w-24">
                {formatCurrency(product.price * quantity)}
              </strong>
            </article>
          ))}
        </div>

        <aside className="h-fit rounded-2xl border border-stone-200 bg-white p-5">
          <h2 className="text-xl font-bold">Order summary</h2>
          <div className="mt-4 flex justify-between border-b border-stone-200 pb-4">
            <span>Subtotal</span>
            <strong>{formatCurrency(subtotal)}</strong>
          </div>
          <p className="mt-3 text-sm text-stone-500">
            Shipping is calculated at checkout.
          </p>
          <Link
            to="/checkout"
            className="mt-5 block rounded-xl bg-green-800 px-4 py-3 text-center font-semibold text-white hover:bg-green-900"
          >
            Continue to checkout
          </Link>
        </aside>
      </div>
    </section>
  );
}