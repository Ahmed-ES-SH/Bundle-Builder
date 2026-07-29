import type { product } from "../types/product.type";
import type { CartStore } from "./cartStore";

type State = Pick<CartStore, "bundle" | "activeVariants">;

/**
 * Returns true if the product (or any of its variants) has a quantity > 0.
 * Used to hide products that haven't been selected.
 */
function hasQuantity(item: product): boolean {
  const qty = item.quantity ?? 0;

  // Simple products (no variants)
  if (qty > 0) return true;

  // Products with variants
  return item.variants?.some((v) => (v.quantity ?? 0) > 0) ?? false;
}

/**
 * Selected camera products.
 */
export const getCameraItems = (state: State) =>
  state.bundle.filter(
    (item) => item.category === "camera" && hasQuantity(item),
  );

/**
 * Selected plans.
 */
export const getPlanItems = (state: State) =>
  state.bundle.filter((item) => item.category === "plan" && hasQuantity(item));

/**
 * Selected sensors.
 */
export const getSensorItems = (state: State) =>
  state.bundle.filter(
    (item) => item.category === "sensor" && hasQuantity(item),
  );

/**
 * Selected accessories.
 */
export const getAccessoryItems = (state: State) =>
  state.bundle.filter(
    (item) => item.category === "accessory" && hasQuantity(item),
  );

/**
 * Total before discounts.
 * Uses compareAtPrice when available, otherwise falls back to price.
 */
export const getSubtotal = (state: State) =>
  state.bundle.reduce((sum, item) => {
    // Total quantity for this product
    const qty = item.variants
      ? item.variants.reduce((s, v) => s + Math.max(0, v.quantity), 0)
      : Math.max(0, item.quantity ?? 0);

    return sum + (item.compareAtPrice ?? item.price) * qty;
  }, 0);

/**
 * Final total after discounts.
 */
export const getTotal = (state: State) =>
  state.bundle.reduce((sum, item) => {
    // Total quantity for this product
    const qty = item.variants
      ? item.variants.reduce((s, v) => s + Math.max(0, v.quantity), 0)
      : Math.max(0, item.quantity ?? 0);

    return sum + item.price * qty;
  }, 0);

/**
 * Amount saved compared to the original prices.
 */
export const getSavings = (state: State) =>
  getSubtotal(state) - getTotal(state);

/**
 * True if the bundle contains at least one selected product.
 */
export const getHasItems = (state: State) => state.bundle.some(hasQuantity);
