export const MAX_QUANTITY = 999;
export const PROMO_CODE = "TEST10";
export const DISCOUNT_PERCENT = 10;

export function itemKey({ productId, colorId, sizeId }) {
  return `${productId}:${colorId}:${sizeId}`;
}

export function cartReducer(state, action) {
  switch (action.type) {
    case "add": {
      const key = itemKey(action.item);
      const existing = state.items.find((item) => itemKey(item) === key);

      if (!existing) {
        return {
          ...state,
          items: [...state.items, { ...action.item, quantity: 1 }],
        };
      }

      if (existing.quantity >= MAX_QUANTITY) {
        return state;
      }

      const items = state.items.map((item) =>
        itemKey(item) === key ? { ...item, quantity: item.quantity + 1 } : item,
      );

      return { ...state, items };
    }

    case "quantity": {
      const { quantity, key } = action;

      if (
        !Number.isSafeInteger(quantity) ||
        quantity < 1 ||
        quantity > MAX_QUANTITY
      ) {
        return state;
      }

      const items = state.items.map((item) =>
        itemKey(item) === key ? { ...item, quantity } : item,
      );

      return { ...state, items };
    }

    case "remove":
      return {
        ...state,
        items: state.items.filter((item) => itemKey(item) !== action.key),
      };

    case "apply-promo":
      return action.code === PROMO_CODE
        ? { ...state, promo: action.code }
        : state;

    case "remove-promo":
      return { ...state, promo: "" };

    default:
      return state;
  }
}
