export function itemKey({ productId, colorId, sizeId }) {
  return `${productId}:${colorId}:${sizeId}`;
}

export function findCartItem(items, variant) {
  const key = itemKey(variant);

  return items.find((item) => itemKey(item) === key);
}
