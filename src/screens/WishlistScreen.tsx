import { Link } from "react-router-dom";
import ProductCard from "../components/products/ProductCard";
import { useWishlistStore } from "../features/wishlist/wishlistStore";

export default function WishlistScreen() {
  const items = useWishlistStore((state) => state.items);

  if (items.length === 0) {
    return (
      <section className="rounded-lg bg-white p-8 text-center">
        <h1 className="text-2xl font-bold">Your favourites are empty</h1>
        <p className="mt-2 text-sm text-stone-600">
          Save products with the heart button and they’ll appear here.
        </p>
        <Link to="/" className="mt-5 inline-flex rounded bg-orange-500 px-5 py-3 font-bold text-white">
          Browse products
        </Link>
      </section>
    );
  }

  return (
    <section>
      <h1 className="text-2xl font-bold sm:text-3xl">Favourites</h1>
      <p className="mt-1 text-sm text-stone-600">
        {items.length} saved product{items.length === 1 ? "" : "s"}
      </p>

      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
        {items.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}