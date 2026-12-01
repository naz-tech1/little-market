import { Link, useParams } from "react-router-dom";
import { useProduct } from "../hooks/useStoreProducts";
import { useCartStore } from "../features/cart/cartStore";
import { useWishlistStore } from "../features/wishlist/wishlistStore";
import { formatCurrency } from "../lib/formatCurrency";

export default function ProductScreen() {
  const { id } = useParams();
  const productQuery = useProduct(id);
  const addItem = useCartStore((state) => state.addItem);
  const wishlistItems = useWishlistStore((state) => state.items);
  const toggleItem = useWishlistStore((state) => state.toggleItem);

  if (productQuery.isPending) {
    return <p role="status">Loading product…</p>;
  }

  if (productQuery.isError || !productQuery.data) {
    return (
      <section role="alert" className="rounded-xl bg-red-50 p-6 text-red-800">
        <p>This product could not be loaded.</p>
        <Link to="/" className="mt-3 inline-block font-semibold underline">
          Back to shop
        </Link>
      </section>
    );
  }

  const product = productQuery.data;
  const isSaved = wishlistItems.some((item) => item.id === product.id);

  return (
    <section>
      <Link to="/" className="text-sm font-semibold text-green-900">
        ← Back to shop
      </Link>

      <div className="mt-5 grid gap-8 rounded-3xl bg-white p-5 shadow-sm md:grid-cols-2 md:p-8">
        <div className="flex min-h-72 items-center justify-center rounded-2xl bg-stone-100 p-6">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="max-h-96 w-full object-contain"
          />
        </div>

        <div className="flex flex-col">
          <p className="text-sm capitalize text-stone-500">{product.category}</p>
          <h1 className="mt-2 text-3xl font-bold">{product.title}</h1>
          <p className="mt-4 leading-7 text-stone-600">{product.description}</p>
          <p className="mt-5 text-2xl font-bold">{formatCurrency(product.price)}</p>
          <p className="mt-2 text-sm text-stone-500">
            Rating: {product.rating} · {product.stock} in stock
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => addItem(product)}
              className="rounded-xl bg-green-800 px-5 py-3 font-semibold text-white hover:bg-green-900"
            >
              Add to cart
            </button>
            <button
              type="button"
              aria-pressed={isSaved}
              onClick={() => toggleItem(product)}
              className="rounded-xl border border-stone-300 px-5 py-3 font-semibold hover:bg-stone-50"
            >
              {isSaved ? "Remove from favourites" : "Save to favourites"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}