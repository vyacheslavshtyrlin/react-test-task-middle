import { useParams } from "react-router-dom";
import { useCatalog } from "../../entities/product";
import { DataState, EmptyState } from "../../shared/ui";
import { usePageMetadata } from "../../shared/lib/usePageMetadata";
import ProductDetails from "./ui/ProductDetails";

export default function ProductDetailsPage() {
  const { productId } = useParams();
  const { products, sizes, categories, status, retry } = useCatalog();
  const product = products.find((product) => String(product.id) === productId);
  const fallbackTitle =
    status === "success" ? "Товар не найден — Форма" : "Товар — Форма";

  usePageMetadata({
    title: product
      ? `${product.name} — ${product.brand} | Форма`
      : fallbackTitle,
    description: product
      ? `${product.name}, ${product.brand}. Цвета: ${product.colors.map((color) => color.name).join(", ")}. Выберите доступный размер и добавьте товар в корзину.`
      : "Информация о товаре, доступные цвета и размеры.",
    canonicalPath: product ? `/products/${product.id}` : undefined,
    noIndex: status === "error" || (status === "success" && !product),
  });

  return (
    <div className="page-container product-page">
      <DataState status={status} retry={retry}>
        {!product ? (
          <EmptyState eyebrow="404 / Товар" title="Товар не найден">
            Возможно, ссылка устарела. Посмотрите другие вещи в каталоге.
          </EmptyState>
        ) : (
          <ProductDetails
            product={product}
            sizes={sizes}
            categories={categories}
          />
        )}
      </DataState>
    </div>
  );
}
