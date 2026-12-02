import { Icon } from "../../../shared/ui";

export default function CatalogToolbar({ filters, onChange, count }) {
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
          onChange={(event) =>
            onChange({ ...filters, search: event.target.value })
          }
        />
      </label>
      <span className="result-count" role="status">
        Найдено: {count}
      </span>
      <label className="sort-field">
        <span className="sr-only">Сортировка</span>
        <select
          name="sort"
          value={filters.sort}
          onChange={(event) =>
            onChange({ ...filters, sort: event.target.value })
          }
        >
          <option value="default">По умолчанию</option>
          <option value="asc">Сначала дешевле</option>
          <option value="desc">Сначала дороже</option>
        </select>
      </label>
    </div>
  );
}
