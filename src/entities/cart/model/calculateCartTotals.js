import { DISCOUNT_PERCENT } from "./cartReducer";

export function calculateCartTotals(items, promo) {
  let count = 0;
  let subtotal = 0;

  for (const item of items) {
    count += item.quantity;
    subtotal += item.price * item.quantity;
  }
  const discount = promo ? Math.round((subtotal * DISCOUNT_PERCENT) / 100) : 0;

  return { count, subtotal, discount, total: subtotal - discount };
}
