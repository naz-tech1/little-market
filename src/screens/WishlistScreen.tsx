import { Link } from "react-router-dom";
import { useWishlistStore } from "../features/wishlist/wishlistStore";
import { useCartStore } from "../features/cart/cartStore";
import { formatCurrency } from "../lib/formatCurrency";

export default function WishlistScreen() {
  const items = useWishlistStore((state) => state.items);
  const removeItem = useWishlistStore((state) => state.removeItem);
  const addToCart = useCartStore((state) => state.addItem);

  if (items.length === 0) {
    return (
      <section className="rounded-2xl bg-white p-8 text-center">
        <h1 className="text-2xl font-bold">Your favourites are empty</h1>
        <p className="mt-2 text-stone-600">
          Save products with the heart button and they will appear here.
        </p>
        <Link
          to="/"
          className="mt-5 inline-flex rounded-xl bg-green-800 px-5 py-3 font-semibold text-white"
        >
          Browse products
        </Link>
      </section>
    );
  }

  return (
    <section>
      <h1 className="text-3xl font-bold">Favourites</h1>
      <p className="mt-2 text-stone-600">{items.length} saved products</p>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
        {items.map((product) => (
          <article
            key={product.id}
            className="overflow-hidden rounded-2xl border border-stone-200 bg-white"
          >
            <Link
              to={`/product/${product.id}`}
              className="flex aspect-square items-center justify-center bg-stone-100 p-5"
            >
              <img
                src={product.thumbnail}
                alt={product.title}
                loading="lazy"
                className="h-full w-full object-contain"
              />
            </Link>
            <div className="p-4">
              <Link to={`/product/${product.id}`} className="font-semibold">
                {product.title}
              </Link>
              <p className="mt-2 font-bold">{formatCurrency(product.price)}</p>
              <button
                type="button"
                onClick={() => addToCart(product)}
                className="mt-3 w-full rounded-xl bg-green-800 px-3 py-2 font-semibold text-white hover:bg-green-900"
              >
                Add to cart
              </button>
              <button
                type="button"
                onClick={() => removeItem(product.id)}
                className="mt-2 w-full py-2 text-sm text-rose-700 underline"
              >
                Remove from favourites
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}