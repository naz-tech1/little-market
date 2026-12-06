import type { Product, ProductsResponse } from "../types/product";

const API_URL = "https://dummyjson.com";

type ProductListOptions = {
  skip?: number;
  limit?: number;
  search?: string;
  signal?: AbortSignal;
};

async function requestJson<T>(
  url: URL,
  signal?: AbortSignal,
): Promise<T> {
  const response = await fetch(url, { signal });

  if (!response.ok) {
    throw new Error(`Product request failed (${response.status}).`);
  }

  return response.json() as Promise<T>;
}

function prepareProduct(product: Product): Product {
  return {
    ...product,
    // Illustrative display scaling only; this is not a currency conversion.
    price: Math.round(product.price),
  };
}

export async function getProducts({
  skip = 0,
  limit = 20,
  search = "",
  signal,
}: ProductListOptions = {}): Promise<ProductsResponse> {
  const endpoint = search.trim()
    ? `${API_URL}/products/search`
    : `${API_URL}/products`;

  const url = new URL(endpoint);
  url.searchParams.set("limit", String(limit));
  url.searchParams.set("skip", String(skip));

  if (search.trim()) {
    url.searchParams.set("q", search.trim());
  }

  const data = await requestJson<ProductsResponse>(url, signal);

  return {
    ...data,
    products: data.products.map(prepareProduct),
  };
}

export async function getProduct(
  id: string,
  signal?: AbortSignal,
): Promise<Product> {
  const url = new URL(`${API_URL}/products/${encodeURIComponent(id)}`);
  const product = await requestJson<Product>(url, signal);

  return prepareProduct(product);
}