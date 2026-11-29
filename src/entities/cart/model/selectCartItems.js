import { toMinor } from "../../../shared/lib/money";
import { itemKey } from "./cartReducer";

export function selectCartItems(cartItems, products, sizes) {
  const productsById = new Map(
    products.map((product) => [product.id, product]),
  );
  const sizesById = new Map(sizes.map((size) => [size.id, size]));
  const items = [];

  for (const item of cartItems) {
    const product = productsById.get(item.productId);
    const color = product?.colors.find((color) => color.id === item.colorId);
    const size = sizesById.get(item.sizeId);

    if (!product || !color || !size) {
      continue;
    }

    items.push({
      ...item,
      key: itemKey(item),
      product,
      color,
      size,
      available: color.sizes.includes(size.id),
      price: toMinor(color.price),
    });
  }

  return items;
}
