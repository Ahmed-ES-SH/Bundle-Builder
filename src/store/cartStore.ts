import { create } from "zustand";
import { persist } from "zustand/middleware";

import { products } from "../constants/products";
import type { product } from "../types/product.type";

export interface CartStore {
  // The entire bundle being built by the user.
  bundle: product[];

  // Stores the currently selected variant for each product.
  // Example: { 1: "black", 2: "white" }
  activeVariants: Record<number, number | string>;

  // Replaces the entire bundle.
  setCartItems: (items: product[]) => void;

  // Updates the currently selected variant for a product.
  setActiveVariant: (productId: number, variantId: number | string) => void;

  // Increases the quantity of a product or one of its variants.
  increaseQuantity: (productId: number, variantId?: number | string) => void;

  // Decreases the quantity of a product or one of its variants.
  decreaseQuantity: (productId: number, variantId?: number | string) => void;
}

/**
 * Builds the default active variant map.
 * The first variant of every product becomes the selected one.
 */
function getDefaultActiveVariants(items: product[]) {
  const variants: Record<number, number | string> = {};

  for (const item of items) {
    if (item.variants?.length) {
      variants[item.id] = item.variants[0].id;
    }
  }

  return variants;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set) => ({
      bundle: [],
      activeVariants: {},

      /**
       * Initializes/replaces the bundle.
       * Also resets the active variant for every product.
       */
      setCartItems: (items) =>
        set({
          bundle: items,
          activeVariants: getDefaultActiveVariants(items),
        }),

      /**
       * Changes the currently selected variant
       * without affecting its quantity.
       */
      setActiveVariant: (productId, variantId) =>
        set((state) => ({
          activeVariants: {
            ...state.activeVariants,
            [productId]: variantId,
          },
        })),

      /**
       * Increases quantity.
       * Works for both normal products and products with variants.
       */
      increaseQuantity: (productId, variantId) =>
        set((state) => ({
          bundle: state.bundle.map((item) => {
            if (item.id !== productId) return item;

            // Product with variants
            if (variantId && item.variants) {
              return {
                ...item,
                variants: item.variants.map((variant) =>
                  variant.id === variantId
                    ? {
                        ...variant,
                        quantity: variant.quantity + 1,
                      }
                    : variant,
                ),
              };
            }

            // Product without variants
            return {
              ...item,
              quantity: (item.quantity ?? 0) + 1,
            };
          }),
        })),

      /**
       * Decreases quantity.
       * Quantity is never allowed to go below zero.
       */
      decreaseQuantity: (productId, variantId) =>
        set((state) => ({
          bundle: state.bundle.map((item) => {
            if (item.id !== productId) return item;

            // Product with variants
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

            // Product without variants
            return {
              ...item,
              quantity: Math.max(0, (item.quantity ?? 0) - 1),
            };
          }),
        })),
    }),
    {
      name: "bundle-storage",

      /**
       * Runs when the persisted state is loaded.
       *
       * - If no saved bundle exists, initialize the store
       *   with the default products.
       * - If activeVariants are missing, regenerate them
       *   from the current bundle.
       */
      merge: (persisted, current) => {
        const merged = {
          ...current,
          ...(persisted as Partial<CartStore>),
        };

        // First application load
        if (!merged.bundle || merged.bundle.length === 0) {
          merged.bundle = products;
          merged.activeVariants = getDefaultActiveVariants(products);
        }

        // Backward compatibility with older persisted data
        else if (Object.keys(merged.activeVariants).length === 0) {
          merged.activeVariants = getDefaultActiveVariants(merged.bundle);
        }

        return merged;
      },
    },
  ),
);
