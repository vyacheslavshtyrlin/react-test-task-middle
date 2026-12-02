import { DISCOUNT_PERCENT, PROMO_CODE } from "./cartConfig";

export function calculateCartTotals(items, promo) {
  let count = 0;
  let availableCount = 0;
  let subtotal = 0;

  for (const item of items) {
    count += item.quantity;
    if (!item.available) {
      continue;
    }
    availableCount += item.quantity;
    subtotal += item.price * item.quantity;
  }
  const discount =
    PROMO_CODE && promo === PROMO_CODE
      ? Math.round((subtotal * DISCOUNT_PERCENT) / 100)
      : 0;

  return {
    count,
    availableCount,
    subtotal,
    discount,
    total: subtotal - discount,
  };
}
