import { readStorage, writeStorage } from "../../../shared/lib/storage";
import { itemKey } from "./cartItem";
import { MAX_QUANTITY } from "./cartConfig";
import { isValidPromoCode } from "./promoCode";

const STORAGE_KEY = "forma.cart.v1";

function isValidItem(item) {
  return (
    item &&
    [item.productId, item.colorId, item.sizeId, item.quantity].every(
      (value) => Number.isSafeInteger(value) && value > 0,
    )
  );
}

export function readCartState() {
  const saved = readStorage(STORAGE_KEY, {});
  const savedItems = Array.isArray(saved?.items) ? saved.items : [];
  const itemsByKey = new Map();

  for (const item of savedItems) {
    if (!isValidItem(item)) {
      continue;
    }
    const key = itemKey(item);
    const previousQuantity = itemsByKey.get(key)?.quantity ?? 0;

    itemsByKey.set(key, {
      productId: item.productId,
      colorId: item.colorId,
      sizeId: item.sizeId,
      quantity: Math.min(MAX_QUANTITY, previousQuantity + item.quantity),
    });
  }

  return {
    items: [...itemsByKey.values()],
    promo: isValidPromoCode(saved?.promo) ? saved.promo : "",
  };
}

export function writeCartState(state) {
  return writeStorage(STORAGE_KEY, state);
}
