import { useSearchParams } from "react-router-dom";

const defaultFilters = {
  search: "",
  category: "",
  sizes: [],
  inStock: false,
  sort: "default",
};

export function useCatalogFilters(categories, sizes = []) {
  const [params, setParams] = useSearchParams();
  const sort = params.get("sort");
  const category = params.get("category");
  const filters = {
    search: params.get("search") ?? "",
    sizes: sizes
      .filter((size) => params.getAll("sizes").includes(String(size.id)))
      .map((size) => String(size.id)),
    category: categories.some((item) => String(item.id) === category)
      ? category
      : "",
    inStock: params.get("inStock") === "1",
    sort: sort === "asc" || sort === "desc" ? sort : "default",
  };

  function updateFilters(nextFilters, replace) {
    const nextParams = new URLSearchParams(params);

    nextParams.delete("search");
    nextParams.delete("category");
    nextParams.delete("sizes");
    nextParams.delete("inStock");
    nextParams.delete("sort");

    if (nextFilters.search) {
      nextParams.set("search", nextFilters.search);
    }
    if (nextFilters.inStock) {
      nextParams.set("inStock", "1");
    }
    if (nextFilters.category) {
      nextParams.set("category", nextFilters.category);
    }
    for (const size of nextFilters.sizes) {
      nextParams.append("sizes", size);
    }
    if (nextFilters.sort !== "default") {
      nextParams.set("sort", nextFilters.sort);
    }
    if (nextParams.toString() === params.toString()) {
      return;
    }

    setParams(nextParams, { replace });
  }

  return {
    filters,
    setFilters: (next) => updateFilters(next, next.search !== filters.search),
    resetFilters: () => updateFilters(defaultFilters, false),
  };
}
