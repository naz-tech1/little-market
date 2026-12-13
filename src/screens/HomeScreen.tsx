import { useState, type FormEvent } from "react";
import { ArrowRight, LoaderCircle, Search, Sparkles } from "lucide-react";
import { Link, useLocation, useSearchParams } from "react-router-dom";
import ProductCard from "../components/products/ProductCard";
import { useInfiniteProducts } from "../hooks/useStoreProducts";

const departmentLinks = [
  { label: "Phones & tablets", category: "smartphones" },
  { label: "Appliances", category: "kitchen-accessories" },
  { label: "Beauty", category: "beauty" },
  { label: "Fashion", category: "womens-dresses" },
  { label: "Home & office", category: "furniture" },
  { label: "Supermarket", category: "groceries" },
];

export default function HomeScreen() {
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const queryText = searchParams.get("q") ?? "";

  // A new location key syncs this input with searches submitted in the shared header.
  const [draft, setDraft] = useState({
    locationKey: location.key,
    value: queryText,
  });

  const search =
    draft.locationKey === location.key ? draft.value : queryText;

  const productsQuery = useInfiniteProducts(queryText);
  const products =
    productsQuery.data?.pages.flatMap((page) => page.products) ?? [];

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const params = new URLSearchParams(searchParams);
    if (search.trim()) {
      params.set("q", search.trim());
    } else {
      params.delete("q");
    }

    setSearchParams(params);
  }

  function handleProductAdded(productTitle: string) {
    window.alert(`${productTitle} was added to your cart.`);
  }

  return (
    <div className="space-y-8">
      <section className="overflow-hidden rounded-xl bg-[#402016] text-white">
        <div className="grid items-center gap-6 px-5 py-8 sm:px-8 sm:py-10 lg:grid-cols-[1.1fr_0.9fr] lg:px-12 lg:py-14">
          <div>
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-orange-200 sm:text-sm">
              <Sparkles size={16} aria-hidden="true" />
              Everyday finds
            </p>
            <h1 className="mt-3 max-w-2xl text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
              Find something good today.
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-6 text-orange-50 sm:text-base">
              Browse popular departments, discover new finds, and keep your
              favourites and cart in one place.
            </p>
            <Link
              to="/categories"
              className="mt-6 inline-flex min-h-11 items-center gap-2 rounded bg-orange-500 px-5 py-3 text-sm font-bold text-white hover:bg-orange-600"
            >
              Shop all departments <ArrowRight size={17} />
            </Link>
          </div>

          <div className="hidden rounded-xl bg-orange-100 p-5 text-stone-900 sm:block lg:justify-self-end lg:p-7">
            <p className="text-xs font-bold uppercase tracking-widest text-orange-800">
              Little market picks
            </p>
            <p className="mt-2 max-w-xs text-2xl font-extrabold">
              Useful finds, easy to browse.
            </p>
            <p className="mt-2 text-sm leading-6 text-stone-600">
              Product prices and stock are sample data for this storefront demo.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="departments-heading">
        <div className="mb-4 flex items-end justify-between">
          <div>
            <h2
              id="departments-heading"
              className="text-xl font-bold sm:text-2xl"
            >
              Shop by department
            </h2>
            <p className="mt-1 text-sm text-stone-600">
              Choose an area to start browsing.
            </p>
          </div>
          <Link
            to="/categories"
            className="hidden text-sm font-semibold text-orange-800 hover:underline sm:inline"
          >
            See all
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {departmentLinks.map((department) => (
            <Link
              key={department.label}
              to={`/categories/${department.category}`}
              className="flex min-h-20 items-center justify-between rounded-lg border border-stone-200 bg-white p-4 text-sm font-semibold transition hover:border-orange-300 hover:shadow-sm"
            >
              {department.label}
              <ArrowRight size={16} className="text-orange-700" />
            </Link>
          ))}
        </div>
      </section>

      <section aria-labelledby="products-heading">
        <div className="mb-4 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 id="products-heading" className="text-xl font-bold sm:text-2xl">
              {queryText ? "Search results" : "Popular finds"}
            </h2>
            <p className="mt-1 text-sm text-stone-600">
              {queryText
                ? `Results for “${queryText}”`
                : "Explore products from the demo catalogue."}
            </p>
          </div>

          <form
            onSubmit={handleSearch}
            role="search"
            className="flex w-full gap-2 sm:max-w-md"
          >
            <label htmlFor="home-search" className="sr-only">
              Search products
            </label>
            <div className="flex min-w-0 flex-1 items-center gap-2 rounded-lg border border-stone-300 bg-white px-3 focus-within:border-orange-500 focus-within:ring-2 focus-within:ring-orange-100">
              <Search size={17} className="shrink-0 text-stone-400" />
              <input
                id="home-search"
                value={search}
                onChange={(event) =>
                  setDraft({
                    locationKey: location.key,
                    value: event.target.value,
                  })
                }
                placeholder="Search products"
                className="min-w-0 flex-1 py-3 text-sm outline-none"
              />
            </div>
            <button
              type="submit"
              className="rounded bg-stone-900 px-4 py-3 text-sm font-semibold text-white hover:bg-stone-700"
            >
              Search
            </button>
          </form>
        </div>

        {productsQuery.isPending && (
          <p
            role="status"
            aria-live="polite"
            className="rounded-lg bg-white p-10 text-center text-stone-600"
          >
            Loading products…
          </p>
        )}

        {productsQuery.isError && (
          <p
            role="alert"
            className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800"
          >
            Products could not be loaded. Check your connection and try again.
          </p>
        )}

        {productsQuery.isSuccess && products.length === 0 && (
          <p className="rounded-lg bg-white p-10 text-center text-stone-600">
            No products found. Try another search.
          </p>
        )}

        {products.length > 0 && (
          <>
            <p className="mb-3 text-sm text-stone-600" aria-live="polite">
              Showing {products.length} product{products.length === 1 ? "" : "s"}
            </p>

            <div className="grid grid-cols-2 gap-3 min-[480px]:gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddedToCart={() => handleProductAdded(product.title)}
                />
              ))}
            </div>

            {/* hasNextPage becomes false after the final page, hiding this button. */}
            {productsQuery.hasNextPage && (
              <div className="mt-8 flex justify-center">
                <button
                  type="button"
                  disabled={productsQuery.isFetchingNextPage}
                  onClick={() => {
                    void productsQuery.fetchNextPage();
                  }}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded bg-orange-500 px-6 py-3 text-sm font-bold text-white hover:bg-orange-600 disabled:cursor-wait disabled:opacity-70"
                >
                  {productsQuery.isFetchingNextPage && (
                    <LoaderCircle
                      size={18}
                      className="animate-spin"
                      aria-hidden="true"
                    />
                  )}
                  {productsQuery.isFetchingNextPage
                    ? "Loading 20 products…"
                    : "Load more 20 products"}
                </button>
              </div>
            )}

            {productsQuery.isSuccess && !productsQuery.hasNextPage && (
              <p
                role="status"
                className="mt-6 text-center text-sm text-stone-500"
              >
                You’ve reached the end of the products.
              </p>
            )}
          </>
        )}
      </section>
    </div>
  );
}