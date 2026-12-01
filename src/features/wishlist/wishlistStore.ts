import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { Product } from "../../types/product";

type WishlistState = {
  items: Product[];
  toggleItem: (product: Product) => void;
  removeItem: (productId: number) => void;
};

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set) => ({
      items: [],

      toggleItem: (product) =>
        set((state) => {
          const alreadySaved = state.items.some(
            (item) => item.id === product.id,
          );

          return {
            items: alreadySaved
              ? state.items.filter((item) => item.id !== product.id)
              : [...state.items, product],
          };
        }),

      removeItem: (productId) =>
        set((state) => ({
          items: state.items.filter((item) => item.id !== productId),
        })),
    }),
    {
      name: "little-market-wishlist",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);