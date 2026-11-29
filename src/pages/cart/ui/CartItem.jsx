import { Link } from "react-router-dom";
import ChangeCartQuantity from "../../../features/change-cart-quantity";
import RemoveFromCart from "../../../features/remove-from-cart";
import { ProductImage } from "../../../shared/ui";
import { formatMoney } from "../../../shared/lib/money";

export default function CartItem({ item }) {
  const { product, color, size, price, quantity } = item;
  const productUrl = `/products/${product.id}?color=${color.id}&size=${size.id}`;

  return (
    <article className="cart-row">
      <Link className="cart-image" to={productUrl}>
        <ProductImage
          src={color.images[0]}
          alt={`${product.name}, ${color.name}`}
        />
      </Link>
      <div className="cart-item-info">
        <span className="eyebrow">{product.brand}</span>
        <Link className="cart-item-name" to={productUrl}>
          {product.name}
        </Link>
        <p>
          {color.name} <span>/</span> {size.name}
        </p>
        <span className="unit-price">{formatMoney(price)} / шт.</span>
        {!item.available && (
          <p className="form-error">Этот вариант больше не в наличии</p>
        )}
      </div>
      <div className="cart-item-actions">
        <RemoveFromCart item={item} />
        <div className="cart-quantity-price">
          <ChangeCartQuantity item={item} />
          <strong>{formatMoney(price * quantity)}</strong>
        </div>
      </div>
    </article>
  );
}
