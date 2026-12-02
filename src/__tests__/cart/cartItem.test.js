import { findCartItem } from "../../entities/cart/model/cartItem";
import { cartReducer } from "../../entities/cart/model/cartReducer";

test("keeps products, colors and sizes as separate cart positions", () => {
  const variants = [
    { productId: 1, colorId: 1, sizeId: 1 },
    { productId: 2, colorId: 1, sizeId: 1 },
    { productId: 1, colorId: 2, sizeId: 1 },
    { productId: 1, colorId: 1, sizeId: 2 },
  ];
  let state = { items: [], promo: "" };

  for (const item of variants) {
    state = cartReducer(state, { type: "add", item });
  }
  state = cartReducer(state, { type: "add", item: { ...variants[2] } });

  expect(state.items).toHaveLength(4);
  for (const [index, variant] of variants.entries()) {
    expect(findCartItem(state.items, variant)).toEqual({
      ...variant,
      quantity: index === 2 ? 2 : 1,
    });
  }
  expect(
    findCartItem(state.items, { productId: 1, colorId: 2, sizeId: 2 }),
  ).toBeUndefined();
});
