import { useState } from "react";
import { Heart, ShoppingBag, Star } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { useCartStore } from "../features/cart/cartStore";
import { useWishlistStore } from "../features/wishlist/wishlistStore";
import { useProduct } from "../hooks/useStoreProducts";
import { formatCurrency } from "../lib/formatCurrency";

export default function ProductScreen() {
  const { id } = useParams();
  const productQuery = useProduct(id);

  const addItem = useCartStore((state) => state.addItem);
  const wishlist = useWishlistStore((state) => state.items);
  const toggleWishlist = useWishlistStore((state) => state.toggleItem);

  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  if (productQuery.isPending) {
    return <p role="status" className="rounded-lg bg-white p-8">Loading product…</p>;
  }

  if (productQuery.isError || !productQuery.data) {
    return (
      <section role="alert" className="rounded-lg bg-red-50 p-6 text-red-800">
        <p>This product could not be loaded.</p>
        <Link to="/" className="mt-3 inline-block font-semibold underline">
          Back to shopping
        </Link>
      </section>
    );
  }

  const product = productQuery.data;
  const isSaved = wishlist.some((item) => item.id === product.id);
  const images = [...new Set([product.thumbnail, ...product.images])];
  const activeImage =
    selectedImage && images.includes(selectedImage)
      ? selectedImage
      : product.thumbnail;

  return (
    <section>
      <nav aria-label="Breadcrumb" className="mb-5 text-xs text-stone-500">
        <Link to="/" className="hover:text-orange-800">Home</Link>
        <span className="px-2">/</span>
        <Link to="/categories" className="hover:text-orange-800">Products</Link>
        <span className="px-2">/</span>
        <span className="text-stone-800">{product.title}</span>
      </nav>

      <div className="grid gap-6 rounded-lg border border-stone-200 bg-white p-4 sm:p-6 lg:grid-cols-[1fr_1fr] lg:gap-10">
        <div>
          <div className="flex aspect-square items-center justify-center rounded-lg bg-stone-100 p-6 sm:p-10">
            <img
              src={activeImage}
              alt={product.title}
              className="max-h-full w-full object-contain"
            />
          </div>

          {images.length > 1 && (
            <div className="mt-3 flex gap-2 overflow-x-auto">
              {images.map((image) => (
                <button
                  key={image}
                  type="button"
                  aria-label={`View another image of ${product.title}`}
                  aria-pressed={activeImage === image}
                  onClick={() => setSelectedImage(image)}
                  className={`h-16 w-16 shrink-0 rounded border p-2 ${
                    activeImage === image
                      ? "border-orange-500"
                      : "border-stone-200"
                  }`}
                >
                  <img src={image} alt="" className="h-full w-full object-contain" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col">
          <p className="text-xs capitalize text-stone-500">
            {product.category.replaceAll("-", " ")}
          </p>
          <h1 className="mt-2 text-2xl font-bold sm:text-3xl">
            {product.title}
          </h1>

          <div className="mt-3 flex items-center gap-1 text-sm text-stone-600">
            <Star size={16} className="fill-amber-400 text-amber-500" />
            {product.rating.toFixed(1)}
            <span className="px-1">·</span>
            {product.stock > 0 ? `${product.stock} available in demo stock` : "Out of stock"}
          </div>

          <p className="mt-5 text-2xl font-extrabold">
            {formatCurrency(product.price)}
          </p>
          <p className="mt-5 leading-7 text-stone-600">{product.description}</p>

          <div className="mt-6 rounded-lg bg-stone-50 p-4 text-sm text-stone-600">
            Demo product information and stock are supplied by DummyJSON.
          </div>

          <div className="mt-auto flex flex-col gap-3 pt-7 sm:flex-row">
            <button
              type="button"
              disabled={product.stock <= 0}
              onClick={() => addItem(product)}
              className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded bg-orange-500 px-5 py-3 font-bold text-white hover:bg-orange-600 disabled:cursor-not-allowed disabled:bg-stone-300"
            >
              <ShoppingBag size={18} />
              Add to cart
            </button>
            <button
              type="button"
              aria-pressed={isSaved}
              onClick={() => toggleWishlist(product)}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded border border-stone-300 px-5 py-3 font-semibold hover:bg-stone-50"
            >
              <Heart size={18} fill={isSaved ? "currentColor" : "none"} />
              {isSaved ? "Saved" : "Favourite"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}