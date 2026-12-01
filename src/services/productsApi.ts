import type { Product, ProductsResponse } from "../types/product";

const API_URL = "https://dummyjson.com";

type ProductRequest = {
  skip?: number;
  limit?: number;
  search?: string;
  signal?: AbortSignal;
};

async function readResponse<T>(url: string, signal?: AbortSignal): Promise<T> {
  const response = await fetch(url, { signal });

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  return response.json() as Promise<T>;
}

export function getProducts({
  skip = 0,
  limit = 20,
  search = "",
  signal,
}: ProductRequest = {}) {
  const endpoint = search.trim()
    ? `${API_URL}/products/search?q=${encodeURIComponent(search.trim())}`
    : `${API_URL}/products`;

  const separator = endpoint.includes("?") ? "&" : "?";
  const url = `${endpoint}${separator}limit=${limit}&skip=${skip}`;

  return readResponse<ProductsResponse>(url, signal);
}

export function getProduct(id: string, signal?: AbortSignal) {
  return readResponse<Product>(
    `${API_URL}/products/${encodeURIComponent(id)}`,
    signal,
  );
}

export function getCategories(signal?: AbortSignal) {
  return readResponse<string[]>(`${API_URL}/products/category-list`, signal);
}

export function getProductsByCategory(
  category: string,
  signal?: AbortSignal,
) {
  const safeCategory = encodeURIComponent(category);
  const url = `${API_URL}/products/category/${safeCategory}`;

  return readResponse<ProductsResponse>(url, signal);
}