import { useState } from "react";
import { Link } from "react-router-dom";
import ProductCard from "../components/products/ProductCard";
import { useInfiniteProducts } from "../hooks/useStoreProducts";

export default function HomeScreen() {
  const [search, setSearch] = useState("");
  const [submittedSearch, setSubmittedSearch] = useState("");

  const productsQuery = useInfiniteProducts(submittedSearch);
  const products =
    productsQuery.data?.pages.flatMap((page) => page.products) ?? [];

  function handleSearch(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmittedSearch(search.trim());
  }

  return (
    <section>
      <div className="mb-8 rounded-3xl bg-green-900 px-6 py-10 text-white sm:px-10">
        <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-green-200">
          Everyday finds
        </p>
        <h1 className="max-w-2xl text-3xl font-bold sm:text-5xl">
          Good things, found here.
        </h1>
        <p className="mt-3 max-w-xl text-green-100">
          Browse the collection, save favourites, and add products to your cart.
        </p>
        <Link
          to="/categories"
          className="mt-6 inline-flex rounded-xl bg-white px-5 py-3 font-semibold text-green-900 hover:bg-green-50"
        >
          Browse categories
        </Link>
      </div>

      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h2 className="text-2xl font-bold">Shop products</h2>
          <p className="mt-1 text-sm text-stone-600">
            Products are loaded from the DummyJSON demo API.
          </p>
        </div>

        <form onSubmit={handleSearch} className="flex w-full gap-2 sm:max-w-md">
          <label className="sr-only" htmlFor="product-search">
            Search products
          </label>
          <input
            id="product-search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search products"
            className="min-w-0 flex-1 rounded-xl border border-stone-300 bg-white px-4 py-2.5 outline-none focus:border-green-700 focus:ring-2 focus:ring-green-100"
          />
          <button className="rounded-xl bg-stone-900 px-4 py-2.5 font-semibold text-white hover:bg-stone-700">
            Search
          </button>
        </form>
      </div>

      {productsQuery.isPending && (
        <p role="status" className="py-10 text-center text-stone-600">
          Loading products…
        </p>
      )}

      {productsQuery.isError && (
        <p role="alert" className="rounded-xl bg-red-50 p-4 text-red-800">
          Products could not be loaded. Check your connection and try again.
        </p>
      )}

      {!productsQuery.isPending && !productsQuery.isError && products.length === 0 && (
        <p className="rounded-xl bg-white p-8 text-center text-stone-600">
          No products found. Try another search.
        </p>
      )}

      {products.length > 0 && (
        <>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => productsQuery.fetchNextPage()}
              disabled={
                !productsQuery.hasNextPage || productsQuery.isFetchingNextPage
              }
              className="rounded-xl bg-green-800 px-6 py-3 font-semibold text-white hover:bg-green-900 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {productsQuery.isFetchingNextPage
                ? "Loading more…"
                : productsQuery.hasNextPage
                  ? "Load 10 more products"
                  : "You have viewed all products"}
            </button>
          </div>
        </>
      )}
    </section>
  );
}