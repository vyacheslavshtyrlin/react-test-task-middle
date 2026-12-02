import { isAvailable, minimumPrice } from "../../../entities/product";

export function filterProducts(
  products,
  { search, category, sizes = [], inStock, sort },
) {
  const query = search.trim().toLocaleLowerCase("ru");
  const filtered = products.filter((product) => {
    if (category && String(product.categoryId) !== category) {
      return false;
    }
    if (inStock && !isAvailable(product)) {
      return false;
    }
    if (
      sizes.length > 0 &&
      !product.colors.some((color) =>
        color.sizes.some((id) => sizes.includes(String(id))),
      )
    ) {
      return false;
    }

    return product.name.toLocaleLowerCase("ru").includes(query);
  });

  if (sort === "default") {
    return filtered;
  }
  const direction = sort === "asc" ? 1 : -1;

  return filtered.sort(
    (left, right) => direction * (minimumPrice(left) - minimumPrice(right)),
  );
}
