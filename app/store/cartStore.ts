import { create } from "zustand";
import { persist } from "zustand/middleware";
import { IProduct, CartStore, ICartItem } from "@/app/types";

interface CartState extends CartStore {
  items: ICartItem[];
  appliedCoupon?: string;
  setCoupon: (coupon: string | undefined) => void;
}

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      appliedCoupon: undefined,

      addItem: (product: IProduct, quantity: number = 1) => {
        set((state) => {
          const existingItem = state.items.find(
            (item) => item.productId === product.id,
          );

          if (existingItem) {
            return {
              items: state.items.map((item) =>
                item.productId === product.id
                  ? { ...item, quantity: item.quantity + quantity }
                  : item,
              ),
            };
          }

          const newItem: ICartItem = {
            id: `${product.id}-${Date.now()}`,
            productId: product.id,
            product,
            quantity,
            createdAt: new Date(),
            updatedAt: new Date(),
          };

          return {
            items: [...state.items, newItem],
          };
        });
      },

      removeItem: (productId: string) => {
        set((state) => ({
          items: state.items.filter((item) => item.productId !== productId),
        }));
      },

      updateQuantity: (productId: string, quantity: number) => {
        set((state) => {
          if (quantity <= 0) {
            return {
              items: state.items.filter((item) => item.productId !== productId),
            };
          }

          return {
            items: state.items.map((item) =>
              item.productId === productId ? { ...item, quantity } : item,
            ),
          };
        });
      },

      clearCart: () => {
        set({ items: [], appliedCoupon: undefined });
      },

      getTotalPrice: () => {
        return get().items.reduce(
          (total, item) => total + item.product.price * item.quantity,
          0,
        );
      },

      getTotalItems: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0);
      },

      setCoupon: (coupon: string | undefined) => {
        set({ appliedCoupon: coupon });
      },
    }),
    {
      name: "event-decor-cart",
      version: 1,
    },
  ),
);
