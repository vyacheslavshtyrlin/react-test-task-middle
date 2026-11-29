import { Icon } from "../../shared/ui";

export { useCatalogFilters } from "./model/useCatalogFilters";
export { filterProducts } from "./model/filterProducts";

export default function CatalogFilters({ filters, onChange, count }) {
  return (
    <div className="catalog-toolbar">
      <label className="search-field">
        <Icon name="search" />
        <input
          type="search"
          name="search"
          autoComplete="off"
          placeholder="Поиск по названию…"
          aria-label="Поиск по названию"
          value={filters.search}
          onChange={(e) => onChange({ ...filters, search: e.target.value })}
        />
      </label>
      <div className="toolbar-controls">
        <label className="checkbox-label">
          <input
            type="checkbox"
            name="inStock"
            checked={filters.inStock}
            onChange={(e) =>
              onChange({ ...filters, inStock: e.target.checked })
            }
          />
          Только в наличии
        </label>
        <label className="sort-field">
          <span className="sr-only">Сортировка</span>
          <select
            name="sort"
            value={filters.sort}
            onChange={(e) => onChange({ ...filters, sort: e.target.value })}
          >
            <option value="default">По умолчанию</option>
            <option value="asc">Сначала дешевле</option>
            <option value="desc">Сначала дороже</option>
          </select>
        </label>
      </div>
      <span className="result-count" role="status">
        Найдено: {count}
      </span>
    </div>
  );
}
