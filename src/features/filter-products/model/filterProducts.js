import { isAvailable, minimumPrice } from "../../../entities/product";

export function filterProducts(products, { search, inStock, sort }) {
  const query = search.trim().toLocaleLowerCase("ru");
  const filtered = products.filter((product) => {
    if (inStock && !isAvailable(product)) {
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
