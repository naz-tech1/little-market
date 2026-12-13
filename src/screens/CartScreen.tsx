import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCartStore } from "../features/cart/cartStore";
import { formatCurrency } from "../lib/formatCurrency";

export default function CartScreen() {
  const navigate = useNavigate();
  const items = useCartStore((state) => state.items);
  const changeQuantity = useCartStore((state) => state.changeQuantity);
  const removeItem = useCartStore((state) => state.removeItem);

  const [selectedProductIds, setSelectedProductIds] = useState<Set<number>>(
    () => new Set(),
  );

  const selectedItems = items.filter(({ product }) =>
    selectedProductIds.has(product.id),
  );

  const selectedSubtotal = selectedItems.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0,
  );

  function toggleProductSelection(productId: number) {
    setSelectedProductIds((currentIds) => {
      const nextIds = new Set(currentIds);

      if (nextIds.has(productId)) {
        nextIds.delete(productId);
      } else {
        nextIds.add(productId);
      }

      return nextIds;
    });
  }

  function checkoutSelectedItems() {
    if (selectedItems.length === 0) return;

    navigate("/checkout", {
      state: { checkoutItems: selectedItems },
    });
  }

  if (items.length === 0) {
    return (
      <section className="rounded-lg bg-white p-8 text-center">
        <h1 className="text-2xl font-bold">Your cart is empty</h1>
        <p className="mt-2 text-sm text-stone-600">
          Browse the catalogue and add something you like.
        </p>
        <Link
          to="/"
          className="mt-5 inline-flex rounded bg-orange-500 px-5 py-3 font-bold text-white"
        >
          Continue shopping
        </Link>
      </section>
    );
  }

  return (
    <section>
      <h1 className="text-2xl font-bold sm:text-3xl">Your cart</h1>
      <p className="mt-2 text-sm text-stone-600">
        Select the products you want to buy. You can select just one product
        and leave the rest in your cart.
      </p>

      <div className="mt-5 grid items-start gap-5 lg:grid-cols-[1fr_320px]">
        <div className="space-y-3">
          {items.map(({ product, quantity }) => {
            const isSelected = selectedProductIds.has(product.id);

            return (
              <article
                key={product.id}
                className={`flex flex-wrap items-center gap-4 rounded-lg border bg-white p-4 ${
                  isSelected
                    ? "border-orange-500 ring-1 ring-orange-500"
                    : "border-stone-200"
                }`}
              >
                <button
                  type="button"
                  aria-pressed={isSelected}
                  aria-label={
                    isSelected
                      ? `Deselect ${product.title} for checkout`
                      : `Select ${product.title} for checkout`
                  }
                  onClick={() => toggleProductSelection(product.id)}
                  className={`min-h-10 rounded px-3 py-2 text-sm font-semibold ${
                    isSelected
                      ? "bg-green-800 text-white hover:bg-green-900"
                      : "border border-stone-300 text-stone-700 hover:bg-stone-100"
                  }`}
                >
                  {isSelected ? "Selected" : "Select"}
                </button>

                <Link
                  to={`/product/${product.id}`}
                  aria-label={`View ${product.title}`}
                  className="flex h-24 w-24 items-center justify-center rounded bg-stone-100 p-2"
                >
                  <img
                    src={product.thumbnail}
                    alt={product.title}
                    className="h-full w-full object-contain"
                  />
                </Link>

                <div className="min-w-36 flex-1">
                  <Link
                    to={`/product/${product.id}`}
                    className="font-semibold hover:text-orange-800"
                  >
                    {product.title}
                  </Link>
                  <p className="mt-1 text-sm text-stone-500">
                    {formatCurrency(product.price)} each
                  </p>
                  <button
                    type="button"
                    onClick={() => removeItem(product.id)}
                    className="mt-2 text-xs font-semibold text-rose-700 underline"
                  >
                    Remove
                  </button>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    aria-label={`Decrease ${product.title} quantity`}
                    disabled={quantity <= 1}
                    onClick={() => changeQuantity(product.id, -1)}
                    className="h-9 w-9 rounded-full border border-stone-300 disabled:opacity-40"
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

                <strong className="w-full text-right sm:w-28">
                  {formatCurrency(product.price * quantity)}
                </strong>
              </article>
            );
          })}
        </div>

        <aside className="rounded-lg border border-stone-200 bg-white p-5">
          <h2 className="text-lg font-bold">Cart summary</h2>

          <div className="mt-4 space-y-3 border-b border-stone-200 pb-4 text-sm">
            <p className="flex justify-between gap-3">
              <span>Products selected</span>
              <strong>{selectedItems.length}</strong>
            </p>
            <p className="flex justify-between gap-3">
              <span>Selected subtotal</span>
              <strong>{formatCurrency(selectedSubtotal)}</strong>
            </p>
          </div>

          <p className="mt-3 text-xs leading-5 text-stone-500">
            Shipping is calculated in demo checkout. Only selected products
            will be included in the order.
          </p>

          <button
            type="button"
            disabled={selectedItems.length === 0}
            onClick={checkoutSelectedItems}
            className="mt-5 block w-full rounded bg-orange-500 px-4 py-3 text-center text-sm font-bold text-white hover:bg-orange-600 disabled:cursor-not-allowed disabled:bg-stone-300"
          >
            Checkout selected products
          </button>

          <Link
            to="/"
            className="mt-4 block text-center text-xs font-semibold text-stone-600 underline"
          >
            Continue shopping
          </Link>
        </aside>
      </div>
    </section>
  );
}