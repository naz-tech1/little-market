import { Heart, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { useCartStore } from "../../features/cart/cartStore";
import { useWishlistStore } from "../../features/wishlist/wishlistStore";
import { formatCurrency } from "../../lib/formatCurrency";
import type { Product } from "../../types/product";

type ProductCardProps = {
  product: Product;
  onAddedToCart?: () => void;
};

export default function ProductCard({
  product,
  onAddedToCart,
}: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);
  const wishlist = useWishlistStore((state) => state.items);
  const toggleWishlist = useWishlistStore((state) => state.toggleItem);

  const isSaved = wishlist.some((item) => item.id === product.id);

  const originalPrice =
    product.discountPercentage > 0
      ? product.price / (1 - product.discountPercentage / 100)
      : null;

  function handleAddToCart() {
    addItem(product);
    onAddedToCart?.();
  }

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-stone-200 bg-white transition hover:-translate-y-0.5 hover:shadow-lg">
      <div className="relative">
        <Link
          to={`/product/${product.id}`}
          aria-label={`View ${product.title}`}
          className="flex aspect-square items-center justify-center bg-stone-100 p-4 sm:p-6"
        >
          <img
            src={product.thumbnail}
            alt={product.title}
            loading="lazy"
            className="h-full w-full object-contain transition duration-300 group-hover:scale-105"
          />
        </Link>

        {product.discountPercentage > 0 && (
          <span className="absolute left-2 top-2 rounded bg-orange-100 px-2 py-1 text-[10px] font-bold uppercase text-orange-900 sm:left-3 sm:top-3">
            Sale
          </span>
        )}

        <button
          type="button"
          aria-label={
            isSaved
              ? `Remove ${product.title} from favourites`
              : `Save ${product.title} to favourites`
          }
          aria-pressed={isSaved}
          onClick={() => toggleWishlist(product)}
          className={`absolute right-2 top-2 flex h-9 w-9 items-center justify-center rounded-full bg-white shadow hover:text-rose-600 sm:right-3 sm:top-3 ${
            isSaved ? "text-rose-600" : "text-stone-500"
          }`}
        >
          <Heart size={18} fill={isSaved ? "currentColor" : "none"} />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <p className="text-[11px] capitalize text-stone-500">
          {product.category.replaceAll("-", " ")}
        </p>

        <Link
          to={`/product/${product.id}`}
          className="mt-1 line-clamp-2 min-h-10 text-sm font-medium leading-5 hover:text-orange-800"
        >
          {product.title}
        </Link>

        <div className="mt-2 flex items-center gap-1 text-xs">
          <Star size={14} className="fill-amber-400 text-amber-500" />
          <span>{product.rating.toFixed(1)}</span>
          <span className="ml-auto text-stone-500">
            {product.stock > 0 ? "In stock" : "Sold out"}
          </span>
        </div>

        <div className="mt-auto pt-3">
          <div className="mb-3 flex flex-wrap items-baseline gap-2">
            <strong className="text-sm sm:text-base">
              {formatCurrency(product.price)}
            </strong>

            {originalPrice !== null && (
              <span className="text-xs text-stone-400 line-through">
                {formatCurrency(originalPrice)}
              </span>
            )}
          </div>

          <button
            type="button"
            disabled={product.stock <= 0}
            onClick={handleAddToCart}
            className="min-h-10 w-full rounded bg-orange-500 px-3 py-2 text-xs font-semibold text-white hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:bg-stone-300 sm:text-sm"
          >
            {product.stock > 0 ? "Add to cart" : "Out of stock"}
          </button>
        </div>
      </div>
    </article>
  );
}