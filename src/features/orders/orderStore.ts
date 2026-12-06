import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { Order } from "../../types/order";

type OrderState = {
  orders: Order[];
  addOrder: (order: Order) => void;
};

export const useOrderStore = create<OrderState>()(
  persist(
    (set) => ({
      orders: [],


      addOrder: (order) =>
        set((state) => ({ 
          orders: [order, ...state.orders], 
        })),
    }),
    {
      name: "little-market-orders",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);