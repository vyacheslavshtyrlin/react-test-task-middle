import { useCart } from "../../entities/cart";
import { Icon } from "../../shared/ui";

export default function RemoveFromCart({ item }) {
  const { removeItem } = useCart();

  return (
    <button
      className="remove-button"
      aria-label={`Удалить: ${item.product.name}, ${item.color.name}, ${item.size.name}`}
      onClick={(event) => {
        event.currentTarget.closest("main")?.focus({ preventScroll: true });
        removeItem(item.key);
      }}
    >
      <Icon name="close" size={18} />
    </button>
  );
}
