import { useId, useState } from "react";

export { useCatalogFilters } from "./model/useCatalogFilters";
export { filterProducts } from "./model/filterProducts";
export { default as CatalogToolbar } from "./ui/CatalogToolbar";

export default function CatalogFilters({
  filters,
  onChange,
  categories,
  sizes,
  onReset,
}) {
  const [open, setOpen] = useState(false);
  const contentId = useId();
  const activeCount =
    Number(!!filters.category) + Number(filters.inStock) + filters.sizes.length;

  return (
    <aside className="catalog-filters" aria-label="Фильтры каталога">
      <h2 className="filter-heading">Фильтры</h2>
      <button
        type="button"
        className="filter-toggle"
        aria-expanded={open}
        aria-controls={contentId}
        onClick={() => setOpen((value) => !value)}
      >
        <span>Фильтры{activeCount > 0 ? ` · ${activeCount}` : ""}</span>
        <span aria-hidden="true">{open ? "−" : "+"}</span>
      </button>
      <div
        id={contentId}
        className={`catalog-filter-content${open ? " is-open" : ""}`}
      >
        <label className="category-field">
          <span>Категория</span>
          <select
            name="category"
            value={filters.category}
            onChange={(e) => onChange({ ...filters, category: e.target.value })}
          >
            <option value="">Все категории</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </label>
        <fieldset className="size-filters">
          <legend>Размеры</legend>
          <div className="size-filter-options">
            {sizes.map((size) => {
              const id = String(size.id);

              return (
                <label key={size.id} className="checkbox-label">
                  <input
                    type="checkbox"
                    name="sizes"
                    value={id}
                    checked={filters.sizes.includes(id)}
                    onChange={(event) =>
                      onChange({
                        ...filters,
                        sizes: event.target.checked
                          ? [...filters.sizes, id]
                          : filters.sizes.filter((selected) => selected !== id),
                      })
                    }
                  />
                  {size.name}
                </label>
              );
            })}
          </div>
        </fieldset>
        <label className="checkbox-label stock-filter">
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
        <button
          type="button"
          className="text-button filter-reset"
          onClick={onReset}
        >
          Сбросить фильтры
        </button>
      </div>
    </aside>
  );
}
