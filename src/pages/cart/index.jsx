import { Link } from "react-router-dom";
import { useCart } from "../../entities/cart";
import { useCatalog } from "../../entities/product";
import { DataState, EmptyState, Icon } from "../../shared/ui";
import CartItem from "./ui/CartItem";
import CartSummary from "./ui/CartSummary";
import { usePageMetadata } from "../../shared/lib/usePageMetadata";
import { formatMoney } from "../../shared/lib/money";

export default function CartPage() {
  const { items, count, total } = useCart();
  const { status, retry } = useCatalog();

  usePageMetadata({
    title: "Корзина — Форма",
    description:
      "Товары в корзине: выбранные цвета и размеры, количество, скидка и итоговая стоимость.",
    noIndex: true,
  });

  return (
    <div className="page-container cart-page">
      <DataState status={status} retry={retry}>
        <p className="sr-only" role="status" aria-atomic="true">
          В корзине: {count} шт. Итого: {formatMoney(total)}.
        </p>
        {items.length === 0 ? (
          <EmptyState eyebrow="Корзина" title="Корзина пуста">
            Добавьте товары из каталога.
          </EmptyState>
        ) : (
          <>
            <div className="cart-heading">
              <div>
                <h1>
                  Корзина
                  <span className="heading-count">
                    /{String(count).padStart(2, "0")}
                  </span>
                </h1>
              </div>
              <Link className="text-link" to="/">
                Продолжить покупки <Icon name="arrow" size={18} />
              </Link>
            </div>
            <div className="cart-layout">
              <section className="cart-items" aria-label="Товары в корзине">
                <div className="cart-table-head">
                  <span>Товар</span>
                  <span>Количество / Сумма</span>
                </div>
                {items.map((item) => (
                  <CartItem key={item.key} item={item} />
                ))}
              </section>
              <CartSummary />
            </div>
          </>
        )}
      </DataState>
    </div>
  );
}
