import { calculateCartTotals } from "../../entities/cart/model/calculateCartTotals";

jest.mock("../../entities/cart/model/cartConfig", () => ({
  PROMO_CODE: "TEST10",
  DISCOUNT_PERCENT: 10,
}));

test("excludes unavailable items from payment and keeps the full cart count", () => {
  const items = [
    { price: 10000, quantity: 2, available: true },
    { price: 50000, quantity: 3, available: false },
  ];

  expect(calculateCartTotals(items, "TEST10")).toEqual({
    count: 5,
    availableCount: 2,
    subtotal: 20000,
    discount: 2000,
    total: 18000,
  });
});

test("returns zero payment when all items are unavailable", () => {
  expect(
    calculateCartTotals(
      [{ price: 10000, quantity: 2, available: false }],
      "TEST10",
    ),
  ).toEqual({
    count: 2,
    availableCount: 0,
    subtotal: 0,
    discount: 0,
    total: 0,
  });
});

test("does not grant a discount for an unknown promo code", () => {
  expect(
    calculateCartTotals(
      [{ price: 10000, quantity: 1, available: true }],
      "OTHER",
    ).discount,
  ).toBe(0);
});
