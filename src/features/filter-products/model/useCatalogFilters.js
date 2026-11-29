import { useSearchParams } from "react-router-dom";

const defaultFilters = { search: "", inStock: false, sort: "default" };

export function useCatalogFilters() {
  const [params, setParams] = useSearchParams();
  const sort = params.get("sort");
  const filters = {
    search: params.get("search") ?? "",
    inStock: params.get("inStock") === "1",
    sort: sort === "asc" || sort === "desc" ? sort : "default",
  };

  function updateFilters(nextFilters, replace) {
    const nextParams = new URLSearchParams(params);

    nextParams.delete("search");
    nextParams.delete("inStock");
    nextParams.delete("sort");

    if (nextFilters.search) {
      nextParams.set("search", nextFilters.search);
    }
    if (nextFilters.inStock) {
      nextParams.set("inStock", "1");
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
