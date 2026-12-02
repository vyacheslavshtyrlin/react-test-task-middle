import { useSearchParams } from "react-router-dom";
import { patchSearchParams } from "../../../shared/lib/searchParams";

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
    const nextParams = patchSearchParams(params, {
      search: nextFilters.search || null,
      inStock: nextFilters.inStock ? "1" : null,
      category: nextFilters.category || null,
      sizes: nextFilters.sizes,
      sort: nextFilters.sort === "default" ? null : nextFilters.sort,
    });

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
