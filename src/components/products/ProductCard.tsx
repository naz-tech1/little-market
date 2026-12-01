import { Heart, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { useCartStore } from "../../features/cart/cartStore";
import { useWishlistStore } from "../../features/wishlist/wishlistStore";
import { formatCurrency } from "../../lib/formatCurrency";
import type { Product } from "../../types/product";

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);
  const wishlistItems = useWishlistStore((state) => state.items);
  const toggleItem = useWishlistStore((state) => state.toggleItem);
  const isSaved = wishlistItems.some((item) => item.id === product.id);
  const originalPrice = product.discountPercentage > 0
    ? product.price / (1 - product.discountPercentage / 100)
    : null;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white transition duration-200 hover:-translate-y-0.5 hover:border-stone-300 hover:shadow-lg">
      <div className="relative">
        <Link
          to={`/product/${product.id}`}
          aria-label={`View ${product.title}`}
          className="flex aspect-square items-center justify-center overflow-hidden bg-[#f5f4ef] p-5 sm:p-7"
        >
          <img
            src={product.thumbnail}
            alt={product.title}
            loading="lazy"
            className="h-full w-full object-contain transition duration-300 group-hover:scale-105"
          />
        </Link>

        {product.discountPercentage > 0 && (
          <span className="absolute left-3 top-3 rounded-full bg-orange-600 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-white">
            Sale
          </span>
        )}

        <button
          type="button"
          aria-label={isSaved ? `Remove ${product.title} from favourites` : `Save ${product.title} to favourites`}
          aria-pressed={isSaved}
          onClick={() => toggleItem(product)}
          className={`absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 shadow-sm transition hover:scale-105 ${
            isSaved ? "text-rose-600" : "text-stone-500 hover:text-rose-600"
          }`}
        >
          <Heart size={17} fill={isSaved ? "currentColor" : "none"} />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-3.5 sm:p-4">
        <p className="text-[11px] font-medium capitalize tracking-wide text-stone-500">
          {product.category.replaceAll("-", " ")}
        </p>
        <Link
          to={`/product/${product.id}`}
          className="mt-1 line-clamp-2 min-h-10 text-sm font-semibold leading-5 text-stone-900 hover:text-green-900 sm:text-base"
        >
          {product.title}
        </Link>

        <div className="mt-2 flex items-center gap-1 text-xs text-amber-600">
          <Star size={13} fill="currentColor" />
          <span>{product.rating.toFixed(1)}</span>
          <span className="text-stone-400">·</span>
          <span className={product.stock > 0 ? "text-green-800" : "text-rose-700"}>
            {product.stock > 0 ? "In stock" : "Out of stock"}
          </span>
        </div>

        <div className="mt-auto pt-3">
          <div className="mb-3 flex min-h-6 items-baseline gap-2">
            <span className="text-base font-bold text-stone-900 sm:text-lg">
              {formatCurrency(product.price)}
            </span>
            {originalPrice && (
              <span className="text-xs text-stone-400 line-through">
                {formatCurrency(originalPrice)}
              </span>
            )}
          </div>
          <button
            type="button"
            disabled={product.stock <= 0}
            onClick={() => addItem(product)}
            className="w-full rounded-xl bg-green-900 px-3 py-2.5 text-xs font-semibold text-white transition hover:bg-green-950 focus:outline-none focus:ring-2 focus:ring-green-700 focus:ring-offset-2 disabled:cursor-not-allowed disabled:bg-stone-300 sm:text-sm"
          >
            {product.stock > 0 ? "Add to cart" : "Out of stock"}
          </button>
        </div>
      </div>
    </article>
  );
}
