import { MAX_QUANTITY, PROMO_CODE } from "./cartConfig";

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
      return PROMO_CODE && action.code === PROMO_CODE
        ? { ...state, promo: action.code }
        : state;

    case "remove-promo":
      return { ...state, promo: "" };

    default:
      return state;
  }
}
