import { useState } from "react";
import { useCart, MAX_QUANTITY } from "../../entities/cart";
import { Icon } from "../../shared/ui";

export default function AddToCart({ productId, colorId, sizeId, available }) {
  const { addItem, items } = useCart();
  const [added, setAdded] = useState(false);
  const item = items.find(
    (item) =>
      item.productId === productId &&
      item.colorId === colorId &&
      item.sizeId === sizeId,
  );
  const atLimit = item?.quantity >= MAX_QUANTITY;
  let label = "Добавить в корзину";

  if (!available) {
    label = "Нет в наличии";
  } else if (atLimit) {
    label = "Достигнут лимит количества";
  } else if (!sizeId) {
    label = "Выберите размер";
  }

  function add() {
    if (addItem({ productId, colorId, sizeId })) {
      setAdded(true);
    }
  }

  return (
    <div className="add-to-cart">
      <button
        className="button button-wide"
        disabled={!sizeId || !available || atLimit}
        onClick={add}
      >
        {label}
        <Icon name="bag" />
      </button>
      <p className="add-feedback" role="status">
        {added ? `В корзине: ${item?.quantity ?? 0} шт.` : "\u00a0"}
      </p>
    </div>
  );
}
