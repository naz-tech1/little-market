import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { ChevronDown, SlidersHorizontal, X } from "lucide-react";
import ProductCard from "../components/products/ProductCard";
import { useCatalogProducts } from "../hooks/useStoreProducts";
import { formatCurrency } from "../lib/formatCurrency";
import type { Product } from "../types/product";

const CATEGORY_FILTERS = [
  { id: "beauty", label: "Beauty", slugs: ["beauty", "fragrances", "skin-care"] },
  { id: "appliances", label: "Appliances", slugs: [] },
  { id: "men-shoes", label: "Men Shoes", slugs: ["mens-shoes"] },
  { id: "men-bag", label: "Men's Bag", slugs: [] },
  { id: "men-wear", label: "Men's Wear", slugs: ["mens-shirts", "mens-watches"] },
  { id: "guitar", label: "Guitar", slugs: [] },
  { id: "healthcare", label: "Healthcare", slugs: [] },
  { id: "kids-care", label: "Kids Care", slugs: [] },
  { id: "kids-fashion", label: "Kids Fashion", slugs: [] },
  {
    id: "women",
    label: "Women",
    slugs: ["womens-dresses", "womens-jewellery", "womens-shoes", "womens-watches"],
  },
  { id: "women-bag", label: "Women's Bag", slugs: ["womens-bags"] },
] as const;

type SortOption = "featured" | "price-low" | "price-high" | "rating";

function getSelectedCategoryIds(searchParams: URLSearchParams, routeCategory?: string) {
  const fromQuery = searchParams.getAll("category");
  if (fromQuery.length > 0) return fromQuery;

  const routeMatch = CATEGORY_FILTERS.find((filter) =>
    filter.slugs.some((slug) => slug === routeCategory),
  );
  return routeMatch ? [routeMatch.id] : [];
}

function matchesCategories(product: Product, selectedIds: string[]) {
  if (selectedIds.length === 0) return true;
  const selectedSlugs = CATEGORY_FILTERS
    .filter((filter) => selectedIds.includes(filter.id))
    .flatMap((filter) => filter.slugs);
  return selectedSlugs.some((slug) => slug === product.category);
}

function FilterPanel({
  idPrefix,
  products,
  selectedIds,
  maxPrice,
  priceCeiling,
  inStockOnly,
  onToggleCategory,
  onChangePrice,
  onToggleStock,
  onClear,
}: {
  idPrefix: string;
  products: Product[];
  selectedIds: string[];
  maxPrice: number;
  priceCeiling: number;
  inStockOnly: boolean;
  onToggleCategory: (id: string) => void;
  onChangePrice: (value: number) => void;
  onToggleStock: () => void;
  onClear: () => void;
}) {
  return (
    <div className="space-y-6 rounded-2xl border border-stone-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold">Filters</h2>
        <button
          type="button"
          onClick={onClear}
          className="text-sm font-medium text-green-900 hover:underline"
        >
          Clear all
        </button>
      </div>

      <fieldset className="border-b border-stone-200 pb-5">
        <legend className="mb-4 font-semibold">Price</legend>
        <label htmlFor={`${idPrefix}-price-filter`} className="sr-only">
          Maximum price
        </label>
        <input
          id={`${idPrefix}-price-filter`}
          type="range"
          min="0"
          max={priceCeiling || 1}
          step="1"
          value={Math.min(maxPrice, priceCeiling || maxPrice)}
          onChange={(event) => onChangePrice(Number(event.target.value))}
          className="w-full accent-green-800"
        />
        <div className="mt-2 flex justify-between text-sm text-stone-600">
          <span>{formatCurrency(0)}</span>
          <span>Up to {formatCurrency(maxPrice)}</span>
        </div>
      </fieldset>

      <fieldset className="border-b border-stone-200 pb-5">
        <legend className="mb-3 font-semibold">Category</legend>
        <div className="max-h-72 space-y-2 overflow-y-auto pr-1">
          {CATEGORY_FILTERS.map((filter) => {
            const count = products.filter((product) =>
              filter.slugs.some((slug) => slug === product.category),
            ).length;
            const unavailable = count === 0;

            return (
              <label
                key={filter.id}
                className={`flex items-center justify-between gap-2 text-sm ${
                  unavailable ? "cursor-not-allowed text-stone-400" : "cursor-pointer text-stone-700"
                }`}
                title={unavailable ? "No products in this category are available in the DummyJSON demo catalogue." : undefined}
              >
                <span className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={selectedIds.includes(filter.id)}
                    disabled={unavailable}
                    onChange={() => onToggleCategory(filter.id)}
                    className="h-4 w-4 rounded border-stone-300 accent-green-800"
                  />
                  {filter.label}
                </span>
                <span className="text-xs">{count || "—"}</span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-3 font-semibold">Availability</legend>
        <label className="flex cursor-pointer items-center gap-2 text-sm text-stone-700">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={onToggleStock}
            className="h-4 w-4 rounded border-stone-300 accent-green-800"
          />
          In stock
        </label>
      </fieldset>
    </div>
  );
}

export default function CategoriesScreen() {
  const { category: routeCategory } = useParams();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const catalogQuery = useCatalogProducts();
  const allProducts = catalogQuery.data?.products ?? [];
  const selectedIds = getSelectedCategoryIds(searchParams, routeCategory);
  const highestPrice = Math.ceil(
    Math.max(...allProducts.map((product) => product.price), 1),
  );
  const requestedMaxPrice = Number(searchParams.get("maxPrice") ?? highestPrice);
  const maxPrice = Number.isFinite(requestedMaxPrice)
    ? Math.min(Math.max(0, requestedMaxPrice), highestPrice)
    : highestPrice;
  const inStockOnly = searchParams.get("inStock") === "1";
  const sort = (searchParams.get("sort") ?? "featured") as SortOption;

  function updateFilters(changes: {
    categories?: string[];
    maxPrice?: number;
    inStock?: boolean;
    sort?: SortOption;
  }) {
    const params = new URLSearchParams(searchParams);
    if (changes.categories) {
      params.delete("category");
      changes.categories.forEach((id) => params.append("category", id));
    }
    if (changes.maxPrice !== undefined) {
      if (changes.maxPrice >= highestPrice) params.delete("maxPrice");
      else params.set("maxPrice", String(changes.maxPrice));
    }
    if (changes.inStock !== undefined) {
      if (changes.inStock) params.set("inStock", "1");
      else params.delete("inStock");
    }
    if (changes.sort !== undefined) {
      if (changes.sort === "featured") params.delete("sort");
      else params.set("sort", changes.sort);
    }

    const query = params.toString();
    navigate({ pathname: "/categories", search: query ? `?${query}` : "" });
  }

  function toggleCategory(id: string) {
    const next = selectedIds.includes(id)
      ? selectedIds.filter((selected) => selected !== id)
      : [...selectedIds, id];
    updateFilters({ categories: next });
  }

  const filteredProducts = allProducts.filter((product) =>
      matchesCategories(product, selectedIds) &&
      product.price <= maxPrice &&
      (!inStockOnly || product.stock > 0),
  );

  if (sort === "price-low") filteredProducts.sort((a, b) => a.price - b.price);
  if (sort === "price-high") filteredProducts.sort((a, b) => b.price - a.price);
  if (sort === "rating") filteredProducts.sort((a, b) => b.rating - a.rating);

  const heading = selectedIds.length === 1
    ? CATEGORY_FILTERS.find((filter) => filter.id === selectedIds[0])?.label ?? "Shop by category"
    : "Shop by category";

  const filters = (
    <FilterPanel
      idPrefix="desktop"
      products={allProducts}
      selectedIds={selectedIds}
      maxPrice={maxPrice}
      priceCeiling={highestPrice}
      inStockOnly={inStockOnly}
      onToggleCategory={toggleCategory}
      onChangePrice={(value) => updateFilters({ maxPrice: value })}
      onToggleStock={() => updateFilters({ inStock: !inStockOnly })}
      onClear={() => navigate("/categories")}
    />
  );

  return (
    <section className="space-y-6">
      <nav aria-label="Breadcrumb" className="text-sm text-stone-500">
        <Link to="/" className="hover:text-green-900">Home</Link>
        <span className="px-2">/</span>
        <span className="text-stone-800">{heading}</span>
      </nav>

      <div className="rounded-3xl bg-gradient-to-r from-green-950 via-green-900 to-emerald-800 px-6 py-8 text-white sm:px-10 sm:py-10">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-green-200">Little market collection</p>
        <h1 className="mt-2 text-3xl font-bold sm:text-4xl">{heading}</h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-green-100 sm:text-base">
          Find everyday favourites with simple filters for price, category, and availability.
        </p>
      </div>

      {catalogQuery.isPending && (
        <p role="status" className="rounded-2xl bg-white p-8 text-center text-stone-600">
          Loading the product collection…
        </p>
      )}

      {catalogQuery.isError && (
        <p role="alert" className="rounded-2xl bg-red-50 p-5 text-red-800">
          The collection could not be loaded. Please refresh the page or try again later.
        </p>
      )}

      {catalogQuery.data && (
        <div className="grid items-start gap-6 lg:grid-cols-[250px_minmax(0,1fr)]">
          <aside className="hidden lg:block">{filters}</aside>

          <div className="min-w-0">
            <details className="group mb-4 rounded-2xl border border-stone-200 bg-white lg:hidden">
              <summary className="flex cursor-pointer list-none items-center justify-between p-4 font-semibold">
                <span className="flex items-center gap-2"><SlidersHorizontal size={18} /> Filters</span>
                <ChevronDown className="transition group-open:rotate-180" size={18} />
              </summary>
              <div className="border-t border-stone-200 p-3">
                <FilterPanel
                  idPrefix="mobile"
                  products={allProducts}
                  selectedIds={selectedIds}
                  maxPrice={maxPrice}
                  priceCeiling={highestPrice}
                  inStockOnly={inStockOnly}
                  onToggleCategory={toggleCategory}
                  onChangePrice={(value) => updateFilters({ maxPrice: value })}
                  onToggleStock={() => updateFilters({ inStock: !inStockOnly })}
                  onClear={() => navigate("/categories")}
                />
              </div>
            </details>

            <div className="mb-4 flex flex-col justify-between gap-3 rounded-2xl border border-stone-200 bg-white p-4 sm:flex-row sm:items-center">
              <div>
                <h2 className="font-semibold">{heading} products</h2>
                <p className="mt-1 text-sm text-stone-500">
                  Showing {filteredProducts.length} of {allProducts.length} products
                </p>
              </div>
              <label className="flex items-center gap-2 text-sm text-stone-600">
                Sort by
                <select
                  value={sort}
                  onChange={(event) => updateFilters({ sort: event.target.value as SortOption })}
                  className="rounded-lg border border-stone-300 bg-white px-3 py-2 text-stone-800 outline-none focus:border-green-700"
                >
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: low to high</option>
                  <option value="price-high">Price: high to low</option>
                  <option value="rating">Top rated</option>
                </select>
              </label>
            </div>

            {(selectedIds.length > 0 || inStockOnly || maxPrice < highestPrice) && (
              <div className="mb-4 flex flex-wrap items-center gap-2">
                {selectedIds.map((id) => {
                  const label = CATEGORY_FILTERS.find((item) => item.id === id)?.label ?? id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => toggleCategory(id)}
                      className="inline-flex items-center gap-1 rounded-full bg-green-100 px-3 py-1.5 text-xs font-medium text-green-900"
                    >
                      {label}<X size={13} />
                    </button>
                  );
                })}
                {inStockOnly && <span className="rounded-full bg-green-100 px-3 py-1.5 text-xs font-medium text-green-900">In stock</span>}
                {maxPrice < highestPrice && <span className="rounded-full bg-green-100 px-3 py-1.5 text-xs font-medium text-green-900">Up to {formatCurrency(maxPrice)}</span>}
                <button type="button" onClick={() => navigate("/categories")} className="px-2 text-xs font-semibold text-stone-500 underline">Clear filters</button>
              </div>
            )}

            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 xl:grid-cols-4">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-stone-200 bg-white px-5 py-12 text-center">
                <h3 className="text-lg font-semibold">No products match these filters</h3>
                <p className="mt-2 text-sm text-stone-600">
                  Some requested categories are not included in the DummyJSON demo catalogue. Clear the filters or choose an available category.
                </p>
                <button
                  type="button"
                  onClick={() => navigate("/categories")}
                  className="mt-5 rounded-xl bg-green-800 px-5 py-2.5 font-semibold text-white hover:bg-green-900"
                >
                  Clear filters
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
