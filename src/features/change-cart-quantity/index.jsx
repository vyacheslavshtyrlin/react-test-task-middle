import { useCart, MAX_QUANTITY } from "../../entities/cart";

export default function ChangeCartQuantity({ item }) {
  const { setQuantity } = useCart();
  const variantLabel = `${item.product.name}, ${item.color.name}, ${item.size.name}`;

  return (
    <div
      className="quantity-control"
      role="group"
      aria-label={`Количество: ${variantLabel}`}
    >
      <button
        aria-label={`Уменьшить количество: ${variantLabel}`}
        disabled={item.quantity <= 1}
        onClick={() => setQuantity(item.key, item.quantity - 1)}
      >
        −
      </button>
      <span aria-live="polite">{item.quantity}</span>
      <button
        aria-label={`Увеличить количество: ${variantLabel}`}
        disabled={item.quantity >= MAX_QUANTITY || !item.available}
        onClick={() => setQuantity(item.key, item.quantity + 1)}
      >
        +
      </button>
    </div>
  );
}
