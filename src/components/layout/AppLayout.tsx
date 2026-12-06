import { useEffect, useState, type FormEvent } from "react";
import {
  Heart,
  Menu,
  Search,
  ShoppingBag,
  X,
} from "lucide-react";
import {
  Link,
  NavLink,
  Outlet,
  useLocation,
  useNavigate,
} from "react-router-dom";
import { useCartStore } from "../../features/cart/cartStore";
import { useWishlistStore } from "../../features/wishlist/wishlistStore";

const navigationItems = [
  { to: "/", label: "Home" },
  { to: "/categories", label: "All departments" },
  { to: "/wishlist", label: "Favourites" },
  { to: "/cart", label: "Cart" },
  { to: "/orders", label: "Order history" },
];

export default function AppLayout() {
  const [menuLocationKey, setMenuLocationKey] = useState<string | null>(null);
  const [searchText, setSearchText] = useState("");

  const location = useLocation();
  const navigate = useNavigate();

  const cartItems = useCartStore((state) => state.items);
  const wishlistItems = useWishlistStore((state) => state.items);

  const cartCount = cartItems.reduce(
    (count, item) => count + item.quantity,
    0,
  );

  // Keying the menu to the current history entry closes it when routes change.
  const menuOpen = menuLocationKey === location.key;

  useEffect(() => {
    if (!menuOpen) return;

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuLocationKey(null);
      }
    }

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [menuOpen]);

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const query = searchText.trim();
    navigate(query ? `/?q=${encodeURIComponent(query)}` : "/");
    setMenuLocationKey(null);
  }

  function navClass(isMobile: boolean) {
    return ({ isActive }: { isActive: boolean }) => {
      const size = isMobile
        ? "flex min-h-12 items-center justify-between rounded-xl px-4"
        : "rounded-full px-4 py-2";

      const color = isActive
        ? "bg-orange-100 font-semibold text-orange-900"
        : "text-stone-700 hover:bg-stone-100";

      return `${size} text-sm transition ${color}`;
    };
  }

  function renderLinks(isMobile = false) {
    return navigationItems.map((item) => {
      const count =
        item.to === "/cart"
          ? cartCount
          : item.to === "/wishlist"
            ? wishlistItems.length
            : undefined;

      return (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.to === "/"}
          onClick={() => setMenuLocationKey(null)}
          className={navClass(isMobile)}
        >
          <span>{item.label}</span>
          {count !== undefined && (
            <span className="ml-3 rounded-full bg-white px-2 py-0.5 text-xs text-stone-700">
              {count}
            </span>
          )}
        </NavLink>
      );
    });
  }

  return (
    <div className="min-h-screen bg-[#f5f5f5] text-stone-900">
      <div className="bg-orange-700 px-4 py-1.5 text-center text-xs font-medium text-white">
        Welcome to little market — everyday finds in one place
      </div>

      <header className="sticky top-0 z-40 border-b border-stone-200 bg-white shadow-sm">
        <div className="mx-auto grid max-w-7xl grid-cols-[1fr_auto] items-center gap-3 px-4 py-3 sm:px-6 lg:grid-cols-[auto_minmax(260px,1fr)_auto]">
          <Link
            to="/"
            onClick={() => setMenuLocationKey(null)}
            className="text-xl font-extrabold tracking-tight sm:text-2xl"
          >
            little market<span className="text-orange-600">.</span>
          </Link>

          <form
            role="search"
            onSubmit={handleSearch}
            className="order-3 col-span-2 flex h-11 min-w-0 overflow-hidden rounded-lg border-2 border-orange-500 bg-white lg:order-none lg:col-span-1"
          >
            <label htmlFor="site-search" className="sr-only">
              Search products
            </label>
            <input
              id="site-search"
              value={searchText}
              onChange={(event) => setSearchText(event.target.value)}
              placeholder="Search products, brands and categories"
              className="min-w-0 flex-1 px-3 text-sm outline-none sm:px-4"
            />
            <button
              type="submit"
              className="flex shrink-0 items-center gap-2 bg-orange-500 px-4 text-sm font-semibold text-white hover:bg-orange-600"
            >
              <Search size={17} aria-hidden="true" />
              <span className="hidden sm:inline">Search</span>
            </button>
          </form>

          <div className="flex items-center justify-end gap-2">
            <Link
              to="/wishlist"
              aria-label={`Favourites, ${wishlistItems.length} saved`}
              className="hidden items-center gap-2 rounded-lg px-3 py-2 text-sm hover:bg-stone-100 sm:flex"
            >
              <Heart size={19} aria-hidden="true" />
              <span className="hidden xl:inline">Favourites</span>
              <span className="rounded-full bg-stone-100 px-2 py-0.5 text-xs">
                {wishlistItems.length}
              </span>
            </Link>

            <Link
              to="/cart"
              aria-label={`Cart, ${cartCount} items`}
              className="hidden items-center gap-2 rounded-lg px-3 py-2 text-sm hover:bg-stone-100 sm:flex"
            >
              <ShoppingBag size={19} aria-hidden="true" />
              <span className="hidden xl:inline">Cart</span>
              <span className="rounded-full bg-orange-100 px-2 py-0.5 text-xs text-orange-900">
                {cartCount}
              </span>
            </Link>

            {/* Hamburger is shown on phones and tablets; desktop shows full navigation. */}
            <button
              type="button"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() =>
                setMenuLocationKey(menuOpen ? null : location.key)
              }
              className="flex h-11 w-11 items-center justify-center rounded-lg border border-stone-300 hover:bg-stone-100 focus:outline-none focus:ring-2 focus:ring-orange-500 lg:hidden"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        <nav
          aria-label="Main navigation"
          className="mx-auto hidden max-w-7xl items-center gap-2 px-4 pb-3 sm:px-6 lg:flex"
        >
          {renderLinks()}
        </nav>

        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          aria-hidden={!menuOpen}
          className={`border-t border-stone-200 bg-white px-4 py-3 lg:hidden ${
            menuOpen ? "block" : "hidden"
          }`}
        >
          <div className="mx-auto grid max-w-7xl gap-1">
            {renderLinks(true)}
          </div>
        </nav>
      </header>

      <main className="mx-auto min-h-[60vh] max-w-7xl px-4 py-5 sm:px-6 sm:py-7">
        <Outlet />
      </main>

      <footer className="mt-10 bg-stone-900 px-4 py-10 text-white">
        <div className="mx-auto grid max-w-7xl gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-xl font-extrabold">
              little market<span className="text-orange-400">.</span>
            </p>
            <p className="mt-3 max-w-xs text-sm leading-6 text-stone-300">
              A responsive storefront demo for exploring products and managing
              a shopping cart.
            </p>
          </div>
          <div>
            <h2 className="font-semibold">Shop</h2>
            <Link to="/categories" className="mt-3 block text-sm text-stone-300 hover:text-white">
              All departments
            </Link>
            <Link to="/wishlist" className="mt-2 block text-sm text-stone-300 hover:text-white">
              Favourites
            </Link>
          </div>
          <div>
            <h2 className="font-semibold">Your orders</h2>
            <Link to="/cart" className="mt-3 block text-sm text-stone-300 hover:text-white">
              Cart
            </Link>
            <Link to="/orders" className="mt-2 block text-sm text-stone-300 hover:text-white">
              Order history
            </Link>
          </div>
          <p className="text-sm text-stone-400 sm:col-span-2 lg:col-span-1">
            Demo product data provided by DummyJSON.
          </p>
        </div>
      </footer>
    </div>
  );
}