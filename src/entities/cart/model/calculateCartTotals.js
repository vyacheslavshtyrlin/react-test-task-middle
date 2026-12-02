import { DISCOUNT_PERCENT } from "./cartConfig";
import { isValidPromoCode } from "./promoCode";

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
  const discount = isValidPromoCode(promo)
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
