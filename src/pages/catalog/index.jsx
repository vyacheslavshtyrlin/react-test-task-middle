import { useCatalog, ProductCard } from "../../entities/product";
import CatalogFilters, {
  useCatalogFilters,
  filterProducts,
} from "../../features/filter-products";
import { DataState } from "../../shared/ui";
import { usePageMetadata } from "../../shared/lib/usePageMetadata";

export default function CatalogPage() {
  const { products, status, retry } = useCatalog();
  const { filters, setFilters, resetFilters } = useCatalogFilters();

  usePageMetadata({
    title: "Каталог одежды — Форма",
    description:
      "Каталог одежды: товары, цвета, размеры и цены. Поиск по названию, фильтр наличия и сортировка по цене.",
    canonicalPath: "/",
  });

  const visible = filterProducts(products, filters);

  return (
    <div className="page-container catalog-page">
      <header className="catalog-heading">
        <h1>Каталог</h1>
      </header>
      <DataState status={status} retry={retry} headingLevel={2}>
        <CatalogFilters
          filters={filters}
          onChange={setFilters}
          count={visible.length}
        />
        {visible.length ? (
          <div className="product-grid">
            {visible.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        ) : (
          <section className="empty-results">
            <h2>Пока ничего не нашлось</h2>
            <p className="muted">
              Попробуйте другое название или уберите фильтр наличия.
            </p>
            <button className="text-button" onClick={resetFilters}>
              Сбросить фильтры ↗
            </button>
          </section>
        )}
      </DataState>
    </div>
  );
}
