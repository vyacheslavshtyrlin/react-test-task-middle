import { Link } from "react-router-dom";
import { useCart, DISCOUNT_PERCENT } from "../../../entities/cart";
import ApplyPromoCode from "../../../features/apply-promo-code";
import { Icon } from "../../../shared/ui";
import { formatMoney } from "../../../shared/lib/money";

export default function CartSummary() {
  const { count, availableCount, subtotal, discount, total, promo } = useCart();

  return (
    <aside className="cart-summary">
      <h2>Ваш заказ</h2>
      <div className="summary-line">
        <span>Товары, {availableCount} шт.</span>
        <span>{formatMoney(subtotal)}</span>
      </div>
      {promo && (
        <div className="summary-line discount-line">
          <span>Скидка {DISCOUNT_PERCENT}%</span>
          <span>−{formatMoney(discount)}</span>
        </div>
      )}
      <ApplyPromoCode />
      <div className="summary-total">
        <span>Итого</span>
        <strong>{formatMoney(total)}</strong>
      </div>
      {availableCount < count && (
        <p className="summary-note">
          Товары не в наличии не включены в стоимость заказа.
        </p>
      )}
      <Link className="button button-wide" to="/">
        Вернуться в каталог
        <Icon name="arrow" />
      </Link>
    </aside>
  );
}
