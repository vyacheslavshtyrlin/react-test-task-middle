import { PROMO_CODE } from "./cartConfig";

export function isValidPromoCode(code) {
  return Boolean(PROMO_CODE) && code === PROMO_CODE;
}
