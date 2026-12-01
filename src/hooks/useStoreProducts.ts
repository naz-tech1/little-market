import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import {
  getCategories,
  getProduct,
  getProducts,
  getProductsByCategory,
} from "../services/productsApi";

/** Loads the full demo catalogue once so the category page can filter it locally. */
export function useCatalogProducts() {
  return useQuery({
    queryKey: ["products", "catalog"],
    queryFn: ({ signal }) => getProducts({ limit: 200, signal }),
  });
}

export function useInfiniteProducts(search: string) {
  return useInfiniteQuery({
    queryKey: ["products", "infinite", search],
    queryFn: ({ pageParam, signal }) =>
      getProducts({
        skip: pageParam,
        limit: 20,
        search,
        signal,
      }),
    initialPageParam: 0,
    getNextPageParam: (lastPage, pages) => {
      const loadedCount = pages.reduce(
        (total, page) => total + page.products.length,
        0,
      );

      return loadedCount < lastPage.total ? loadedCount : undefined;
    },
  });
}

export function useProduct(id: string | undefined) {
  return useQuery({
    queryKey: ["product", id],
    queryFn: ({ signal }) => getProduct(id!, signal),
    enabled: Boolean(id),
  });
}

export function useCategories() {
  return useQuery({
    queryKey: ["categories"],
    queryFn: ({ signal }) => getCategories(signal),
  });
}

export function useProductsByCategory(category: string | undefined) {
  return useQuery({
    queryKey: ["products", "category", category],
    queryFn: ({ signal }) => getProductsByCategory(category!, signal),
    enabled: Boolean(category),
  });
}
