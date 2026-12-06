import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import { getProduct, getProducts } from "../services/productsApi";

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

export function useCatalogProducts() {
  return useQuery({
    queryKey: ["products", "catalog"],
    queryFn: ({ signal }) =>
      getProducts({
        skip: 0,
        limit: 200,
        signal,
      }),
  });
}

export function useProduct(id: string | undefined) {
  return useQuery({
    queryKey: ["product", id],

    queryFn: ({ signal }) => {
      if (!id) {
        throw new Error("A product ID is required.");
      }

      return getProduct(id, signal);
    },

    enabled: Boolean(id),
  });
}