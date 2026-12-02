const originalPromoCode = process.env.REACT_APP_PROMO_CODE;

afterEach(() => {
  if (originalPromoCode === undefined) {
    delete process.env.REACT_APP_PROMO_CODE;
  } else {
    process.env.REACT_APP_PROMO_CODE = originalPromoCode;
  }
  jest.resetModules();
});

test("normalizes the configured promo code", () => {
  process.env.REACT_APP_PROMO_CODE = "  test10  ";
  jest.resetModules();
  const { PROMO_CODE } = require("../../entities/cart/model/cartConfig");

  expect(PROMO_CODE).toBe("TEST10");
});

test.each([undefined, "", "   "])(
  "rejects an empty promo when configuration is %s",
  (configuredCode) => {
    if (configuredCode === undefined) {
      delete process.env.REACT_APP_PROMO_CODE;
    } else {
      process.env.REACT_APP_PROMO_CODE = configuredCode;
    }
    jest.resetModules();
    const { PROMO_CODE } = require("../../entities/cart/model/cartConfig");
    const { cartReducer } = require("../../entities/cart/model/cartReducer");
    const { readCartState } = require("../../entities/cart/model/cartStorage");
    const {
      calculateCartTotals,
    } = require("../../entities/cart/model/calculateCartTotals");
    const state = { items: [], promo: "" };

    expect(PROMO_CODE).toBe("");
    expect(cartReducer(state, { type: "apply-promo", code: "" })).toBe(state);
    expect(readCartState().promo).toBe("");
    expect(
      calculateCartTotals(
        [{ price: 10000, quantity: 1, available: true }],
        "TEST10",
      ).discount,
    ).toBe(0);
  },
);
