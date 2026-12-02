import { useCatalog, ProductCard } from "../../entities/product";
import CatalogFilters, {
  useCatalogFilters,
  filterProducts,
  CatalogToolbar,
} from "../../features/filter-products";
import { DataState } from "../../shared/ui";
import { usePageMetadata } from "../../shared/lib/usePageMetadata";

const FILTER_SIZE_NAMES = ["XS", "S", "M", "L"];

export default function CatalogPage() {
  const { products, categories, sizes, status, retry } = useCatalog();
  const filterSizes = sizes.filter((size) =>
    FILTER_SIZE_NAMES.includes(size.name),
  );
  const { filters, setFilters, resetFilters } = useCatalogFilters(
    categories,
    filterSizes,
  );

  usePageMetadata({
    title: "Каталог одежды — Форма",
    description:
      "Каталог одежды: товары, цвета, размеры и цены. Поиск по названию, фильтр наличия и сортировка по цене.",
    canonicalPath: "/",
  });

  const visible = filterProducts(products, filters);

  return (
    <div className="page-container catalog-page">
      <h1 className="sr-only">Каталог</h1>
      <DataState status={status} retry={retry} headingLevel={2}>
        <div className="catalog-layout">
          <CatalogFilters
            filters={filters}
            onChange={setFilters}
            categories={categories}
            sizes={filterSizes}
            onReset={resetFilters}
          />
          <div className="catalog-results">
            <CatalogToolbar
              filters={filters}
              onChange={setFilters}
              count={visible.length}
            />
            {visible.length ? (
              <div className="product-grid">
                {visible.map((product, index) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    index={index}
                  />
                ))}
              </div>
            ) : (
              <section className="empty-results">
                <h2>Пока ничего не нашлось</h2>
                <p className="muted">
                  Попробуйте другое название, измените категорию, размеры или
                  фильтр наличия.
                </p>
                <button className="text-button" onClick={resetFilters}>
                  Сбросить фильтры ↗
                </button>
              </section>
            )}
          </div>
        </div>
      </DataState>
    </div>
  );
}
