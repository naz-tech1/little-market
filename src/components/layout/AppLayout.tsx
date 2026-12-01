import { Link, NavLink, Outlet } from "react-router-dom";
import { useCartStore } from "../../features/cart/cartStore";
import { useWishlistStore } from "../../features/wishlist/wishlistStore";

const navClass = ({ isActive }: { isActive: boolean }) =>
  `rounded-lg px-3 py-2 text-sm font-medium ${
    isActive
      ? "bg-green-100 text-green-900"
      : "text-stone-600 hover:bg-stone-100 hover:text-stone-900"
  }`;

export default function AppLayout() {
  const cartItems = useCartStore((state) => state.items);
  const wishlistItems = useWishlistStore((state) => state.items);
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      <header className="sticky top-0 z-40 border-b border-stone-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <Link to="/" className="text-xl font-bold tracking-tight">
            little market<span className="text-orange-600">.</span>
          </Link>

          <nav
            aria-label="Main navigation"
            className="flex flex-wrap items-center gap-1"
          >
            <NavLink to="/" end className={navClass}>
              Home
            </NavLink>
            <NavLink to="/categories" className={navClass}>
              Categories
            </NavLink>
            <NavLink to="/wishlist" className={navClass}>
              Favourites ({wishlistItems.length})
            </NavLink>
            <NavLink to="/cart" className={navClass}>
              Cart ({cartCount})
            </NavLink>
            <NavLink to="/orders" className={navClass}>
              Orders
            </NavLink>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
        <Outlet />
      </main>

      <footer className="border-t border-stone-200 bg-white px-4 py-6 text-center text-sm text-stone-500">
        Demo storefront · Product data provided by DummyJSON
      </footer>
    </div>
  );
}