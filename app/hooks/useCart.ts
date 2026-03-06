"use client";

import { useCart as useCartStore } from "@/app/store/cartStore";
import { IProduct } from "@/app/types";

/**
 * Hook to manage cart operations
 * @returns Cart operations object
 */
export const useCartHook = () => {
  const cart = useCartStore();

  const addToCart = (product: IProduct, quantity: number = 1) => {
    cart.addItem(product, quantity);
  };

  const removeFromCart = (productId: string) => {
    cart.removeItem(productId);
  };

  const updateQty = (productId: string, quantity: number) => {
    cart.updateQuantity(productId, quantity);
  };

  const emptyCart = () => {
    cart.clearCart();
  };

  return {
    items: cart.items,
    totalItems: cart.getTotalItems(),
    totalPrice: cart.getTotalPrice(),
    appliedCoupon: cart.appliedCoupon,
    addToCart,
    removeFromCart,
    updateQty,
    emptyCart,
    setCoupon: cart.setCoupon,
  };
};

export default useCartHook;
