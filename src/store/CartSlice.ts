import { create } from "zustand";
import type { product } from "../types/product.type";
import { persist } from "zustand/middleware";

interface CartStore {
  bundle: product[];

  setCartItems: (items: product[]) => void;
  activeVariants: Record<number, number | string>;

  setActiveVariant: (productId: number, variantId: number | string) => void;

  increaseQuantity: (productId: number, variantId?: number | string) => void;

  decreaseQuantity: (productId: number, variantId?: number | string) => void;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set) => ({
      bundle: [],
      activeVariants: {},

      setCartItems: (items) => set({ bundle: items }),

      setActiveVariant: (productId, variantId) =>
        set((state) => ({
          activeVariants: {
            ...state.activeVariants,
            [productId]: variantId,
          },
        })),

      increaseQuantity: (productId, variantId) =>
        set((state) => ({
          bundle: state.bundle.map((item) => {
            if (item.id !== productId) return item;

            if (variantId && item.variants) {
              return {
                ...item,
                variants: item.variants.map((variant) =>
                  variant.id === variantId
                    ? { ...variant, quantity: variant.quantity + 1 }
                    : variant,
                ),
              };
            }

            return {
              ...item,
              quantity: (item.quantity ?? 0) + 1,
            };
          }),
        })),

      decreaseQuantity: (productId, variantId) =>
        set((state) => ({
          bundle: state.bundle.map((item) => {
            if (item.id !== productId) return item;

            if (variantId && item.variants) {
              return {
                ...item,
                variants: item.variants.map((variant) =>
                  variant.id === variantId
                    ? {
                        ...variant,
                        quantity: Math.max(0, variant.quantity - 1),
                      }
                    : variant,
                ),
              };
            }

            return {
              ...item,
              quantity: Math.max(0, (item.quantity ?? 0) - 1),
            };
          }),
        })),
    }),
    { name: "bundle-storage" },
  ),
);
