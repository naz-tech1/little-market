import { ChevronDown, SlidersHorizontal, X } from "lucide-react";
import {
  Link,
  useNavigate,
  useParams,
  useSearchParams,
} from "react-router-dom";
import ProductCard from "../components/products/ProductCard";
import { useCatalogProducts } from "../hooks/useStoreProducts";
import { formatCurrency } from "../lib/formatCurrency";
import type { Product } from "../types/product";

// Product prices are stored in sample-price units.
// formatCurrency displays each unit as 1,000 NGN, so ₦500,000 is 500 units.
const MAX_PRICE_IN_NAIRA = 500_000;
const NAIRA_PER_SAMPLE_UNIT = 1_000;
const MAX_PRICE = MAX_PRICE_IN_NAIRA / NAIRA_PER_SAMPLE_UNIT;
const PRICE_STEP = 5_000 / NAIRA_PER_SAMPLE_UNIT;

const DEPARTMENTS = [
  {
    id: "appliances",
    label: "Appliances",
    slugs: ["kitchen-accessories", "home-decoration"],
  },
  {
    id: "phones",
    label: "Phones & Tablets",
    slugs: ["smartphones", "tablets", "mobile-accessories"],
  },
  {
    id: "beauty",
    label: "Health & Beauty",
    slugs: ["beauty", "fragrances", "skin-care"],
  },
  {
    id: "home",
    label: "Home & Office",
    slugs: ["furniture", "home-decoration", "kitchen-accessories"],
  },
  {
    id: "electronics",
    label: "Electronics",
    slugs: ["laptops", "smartphones", "tablets", "mobile-accessories"],
  },
  {
    id: "fashion",
    label: "Fashion",
    slugs: [
      "tops",
      "mens-shirts",
      "mens-shoes",
      "mens-watches",
      "womens-bags",
      "womens-dresses",
      "womens-jewellery",
      "womens-shoes",
      "womens-watches",
    ],
  },
  {
    id: "supermarket",
    label: "Supermarket",
    slugs: ["groceries"],
  },
  {
    id: "computing",
    label: "Computing",
    slugs: ["laptops"],
  },
  {
    id: "baby",
    label: "Baby Products",
    slugs: [],
  },
  {
    id: "gaming",
    label: "Gaming",
    slugs: [],
  },
] as const;

type SortOrder = "featured" | "price-low" | "price-high" | "rating";

function getSelectedDepartments(
  searchParams: URLSearchParams,
  routeCategory?: string,
): string[] {
  const departmentsFromUrl = searchParams.getAll("department");

  if (departmentsFromUrl.length > 0) {
    return departmentsFromUrl;
  }

  const routeMatch = DEPARTMENTS.find(
    (department) =>
      department.id === routeCategory ||
      department.slugs.some((slug) => slug === routeCategory),
  );

  return routeMatch ? [routeMatch.id] : [];
}

function productMatchesDepartments(
  product: Product,
  selectedDepartments: string[],
): boolean {
  if (selectedDepartments.length === 0) {
    return true;
  }

  const selectedSlugs = DEPARTMENTS
    .filter((department) => selectedDepartments.includes(department.id))
    .flatMap((department) => department.slugs);

  return selectedSlugs.some((slug) => slug === product.category);
}

type FilterPanelProps = {
  idPrefix: string;
  products: Product[];
  selectedDepartments: string[];
  maxPrice: number;
  inStockOnly: boolean;
  onToggleDepartment: (departmentId: string) => void;
  onChangePrice: (value: number) => void;
  onToggleStock: () => void;
  onClearFilters: () => void;
};

function FilterPanel({
  idPrefix,
  products,
  selectedDepartments,
  maxPrice,
  inStockOnly,
  onToggleDepartment,
  onChangePrice,
  onToggleStock,
  onClearFilters,
}: FilterPanelProps) {
  return (
    <div className="space-y-6 rounded-lg border border-stone-200 bg-white p-4">
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-bold">Filters</h2>

        <button
          type="button"
          onClick={onClearFilters}
          className="shrink-0 text-xs font-semibold text-orange-800 hover:underline"
        >
          Clear all
        </button>
      </div>

      <fieldset className="border-b border-stone-200 pb-5">
        <legend className="mb-3 text-sm font-semibold">Price</legend>

        <label htmlFor={`${idPrefix}-price`} className="sr-only">
          Maximum price
        </label>

        <input
          id={`${idPrefix}-price`}
          type="range"
          min={0}
          max={MAX_PRICE}
          step={PRICE_STEP}
          value={maxPrice}
          onChange={(event) => onChangePrice(Number(event.target.value))}
          className="w-full accent-orange-600"
        />

        <div className="mt-2 flex justify-between gap-2 text-xs text-stone-500">
          <span>{formatCurrency(0)}</span>
          <span>Up to {formatCurrency(maxPrice)}</span>
        </div>

        <p className="mt-2 text-xs text-stone-500">
          Range: {formatCurrency(0)}–{formatCurrency(MAX_PRICE)}
        </p>
      </fieldset>

      <fieldset className="border-b border-stone-200 pb-5">
        <legend className="mb-3 text-sm font-semibold">Category</legend>

        <div className="max-h-64 space-y-2 overflow-y-auto pr-1">
          {DEPARTMENTS.map((department) => {
            const productCount = products.filter((product) =>
              department.slugs.some((slug) => slug === product.category),
            ).length;

            const unavailable = productCount === 0;

            return (
              <label
                key={department.id}
                title={
                  unavailable
                    ? "No matching products are available in the demo catalogue."
                    : undefined
                }
                className={`flex items-center justify-between gap-2 text-sm ${
                  unavailable
                    ? "cursor-not-allowed text-stone-400"
                    : "cursor-pointer text-stone-700"
                }`}
              >
                <span className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={selectedDepartments.includes(department.id)}
                    disabled={unavailable}
                    onChange={() => onToggleDepartment(department.id)}
                    className="accent-orange-600"
                  />
                  {department.label}
                </span>

                <span className="text-xs">{productCount || "—"}</span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-3 text-sm font-semibold">Availability</legend>

        <label className="flex cursor-pointer items-center gap-2 text-sm text-stone-700">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={onToggleStock}
            className="accent-orange-600"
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
  const products = catalogQuery.data?.products ?? [];

  const selectedDepartments = getSelectedDepartments(
    searchParams,
    routeCategory,
  );

  // maxPrice in the URL and filter logic uses sample-price units.
  // formatCurrency converts those units to the displayed NGN amount.
  const requestedMaxPrice = Number(
    searchParams.get("maxPrice") ?? MAX_PRICE,
  );

  const maxPrice = Number.isFinite(requestedMaxPrice)
    ? Math.min(Math.max(0, requestedMaxPrice), MAX_PRICE)
    : MAX_PRICE;

  const inStockOnly = searchParams.get("inStock") === "1";
  const requestedSort = searchParams.get("sort");

  const sortOrder: SortOrder =
    requestedSort === "price-low" ||
    requestedSort === "price-high" ||
    requestedSort === "rating"
      ? requestedSort
      : "featured";

  function updateFilters(changes: {
    departments?: string[];
    maxPrice?: number;
    inStockOnly?: boolean;
    sortOrder?: SortOrder;
  }) {
    const nextParams = new URLSearchParams(searchParams);

    // Preserve a category selected through /categories/:category when another
    // filter is changed, by moving it into the query string.
    if (
      nextParams.getAll("department").length === 0 &&
      selectedDepartments.length > 0
    ) {
      selectedDepartments.forEach((id) =>
        nextParams.append("department", id),
      );
    }

    if (changes.departments !== undefined) {
      nextParams.delete("department");
      changes.departments.forEach((id) =>
        nextParams.append("department", id),
      );
    }

    if (changes.maxPrice !== undefined) {
      if (changes.maxPrice >= MAX_PRICE) {
        nextParams.delete("maxPrice");
      } else {
        nextParams.set("maxPrice", String(changes.maxPrice));
      }
    }

    if (changes.inStockOnly !== undefined) {
      if (changes.inStockOnly) {
        nextParams.set("inStock", "1");
      } else {
        nextParams.delete("inStock");
      }
    }

    if (changes.sortOrder !== undefined) {
      if (changes.sortOrder === "featured") {
        nextParams.delete("sort");
      } else {
        nextParams.set("sort", changes.sortOrder);
      }
    }

    const queryString = nextParams.toString();

    navigate({
      pathname: "/categories",
      search: queryString ? `?${queryString}` : "",
    });
  }

  function toggleDepartment(departmentId: string) {
    const nextDepartments = selectedDepartments.includes(departmentId)
      ? selectedDepartments.filter((id) => id !== departmentId)
      : [...selectedDepartments, departmentId];

    updateFilters({ departments: nextDepartments });
  }

  const visibleProducts = products.filter(
    (product) =>
      productMatchesDepartments(product, selectedDepartments) &&
      product.price <= maxPrice &&
      (!inStockOnly || product.stock > 0),
  );

  if (sortOrder === "price-low") {
    visibleProducts.sort((a, b) => a.price - b.price);
  } else if (sortOrder === "price-high") {
    visibleProducts.sort((a, b) => b.price - a.price);
  } else if (sortOrder === "rating") {
    visibleProducts.sort((a, b) => b.rating - a.rating);
  }

  const heading =
    selectedDepartments.length === 1
      ? DEPARTMENTS.find(
          (department) => department.id === selectedDepartments[0],
        )?.label ?? "All departments"
      : "All departments";

  const filterPanelProps = {
    products,
    selectedDepartments,
    maxPrice,
    inStockOnly,
    onToggleDepartment: toggleDepartment,
    onChangePrice: (value: number) => updateFilters({ maxPrice: value }),
    onToggleStock: () =>
      updateFilters({ inStockOnly: !inStockOnly }),
    onClearFilters: () => navigate("/categories"),
  };

  return (
    <section className="space-y-5">
      <nav aria-label="Breadcrumb" className="text-xs text-stone-500">
        <Link to="/" className="hover:text-orange-800">
          Home
        </Link>
        <span className="px-2">/</span>
        <span className="text-stone-800">{heading}</span>
      </nav>

      <div className="rounded-lg bg-white px-5 py-6 sm:px-8">
        <p className="text-xs font-bold uppercase tracking-widest text-orange-800">
          Little market departments
        </p>
        <h1 className="mt-2 text-2xl font-extrabold sm:text-3xl">
          {heading}
        </h1>
        <p className="mt-2 text-sm text-stone-600">
          Browse products and filter by price, category, or availability.
        </p>
      </div>

      {catalogQuery.isPending && (
        <p
          role="status"
          className="rounded-lg bg-white p-8 text-center text-stone-600"
        >
          Loading departments…
        </p>
      )}

      {catalogQuery.isError && (
        <p role="alert" className="rounded-lg bg-red-50 p-4 text-red-800">
          The product catalogue could not be loaded. Please try again.
        </p>
      )}

      {catalogQuery.data && (
        <div className="grid items-start gap-5 lg:grid-cols-[240px_minmax(0,1fr)]">
          {/* Desktop sidebar stays below the sticky site header while scrolling. */}
          <aside className="hidden self-start lg:sticky lg:top-32 lg:block lg:max-h-[calc(100dvh-9rem)] lg:overflow-y-auto">
            <FilterPanel idPrefix="desktop" {...filterPanelProps} />
          </aside>

          <div className="min-w-0">
            {/* On phones and tablets, the collapsible filter bar also stays sticky. */}
            <details className="group sticky top-28 z-30 mb-4 max-h-[calc(100dvh-8rem)] overflow-y-auto rounded-lg border border-stone-200 bg-white shadow-sm lg:hidden">
              <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 p-4 font-semibold">
                <span className="flex items-center gap-2">
                  <SlidersHorizontal size={18} aria-hidden="true" />
                  Filters
                </span>
                <ChevronDown
                  size={18}
                  aria-hidden="true"
                  className="transition group-open:rotate-180"
                />
              </summary>

              <div className="border-t border-stone-200 p-3">
                <FilterPanel idPrefix="mobile" {...filterPanelProps} />
              </div>
            </details>

            <div className="mb-4 flex flex-col justify-between gap-3 rounded-lg border border-stone-200 bg-white p-4 sm:flex-row sm:items-center">
              <p className="text-sm text-stone-600">
                <strong className="text-stone-900">
                  {visibleProducts.length}
                </strong>{" "}
                products
              </p>

              <label className="flex items-center gap-2 text-sm">
                Sort by
                <select
                  value={sortOrder}
                  onChange={(event) =>
                    updateFilters({
                      sortOrder: event.target.value as SortOrder,
                    })
                  }
                  className="rounded border border-stone-300 bg-white px-3 py-2"
                >
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: low to high</option>
                  <option value="price-high">Price: high to low</option>
                  <option value="rating">Top rated</option>
                </select>
              </label>
            </div>

            {(selectedDepartments.length > 0 ||
              inStockOnly ||
              maxPrice < MAX_PRICE) && (
              <div className="mb-4 flex flex-wrap items-center gap-2">
                {selectedDepartments.map((id) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => toggleDepartment(id)}
                    className="inline-flex items-center gap-1 rounded-full bg-orange-100 px-3 py-1.5 text-xs text-orange-900"
                  >
                    {DEPARTMENTS.find((department) => department.id === id)
                      ?.label ?? id}
                    <X size={13} aria-hidden="true" />
                  </button>
                ))}

                {inStockOnly && (
                  <span className="rounded-full bg-orange-100 px-3 py-1.5 text-xs text-orange-900">
                    In stock
                  </span>
                )}

                {maxPrice < MAX_PRICE && (
                  <span className="rounded-full bg-orange-100 px-3 py-1.5 text-xs text-orange-900">
                    Up to {formatCurrency(maxPrice)}
                  </span>
                )}

                <button
                  type="button"
                  onClick={() => navigate("/categories")}
                  className="text-xs font-semibold text-stone-500 underline"
                >
                  Clear filters
                </button>
              </div>
            )}

            {visibleProducts.length > 0 ? (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 xl:grid-cols-4">
                {visibleProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddedToCart={() => {
                      window.alert(`${product.title} was added to your cart.`);
                    }}
                  />
                ))}
              </div>
            ) : (
              <div className="rounded-lg bg-white p-8 text-center sm:p-10">
                <h2 className="font-bold">No products match these filters</h2>
                <p className="mt-2 text-sm text-stone-600">
                  Try another department or clear your filters. Some
                  departments don’t have matching products in the demo
                  catalogue.
                </p>
                <button
                  type="button"
                  onClick={() => navigate("/categories")}
                  className="mt-4 rounded bg-orange-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-orange-600"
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