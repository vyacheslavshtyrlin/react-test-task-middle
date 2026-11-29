import { Link } from "react-router-dom";
import { minimumPrice, isAvailable } from "../model/catalog";
import { formatMoney } from "../../../shared/lib/money";
import { ProductImage, Icon } from "../../../shared/ui";

export default function ProductCard({ product, index }) {
  const available = isAvailable(product);

  return (
    <Link
      className="product-card"
      to={`/products/${product.id}`}
      style={{ "--order": index }}
    >
      <div className="product-photo">
        <ProductImage
          src={product.colors[0]?.images[0]}
          alt={product.name}
          loading={index < 3 ? "eager" : "lazy"}
        />
        <span className="photo-label">
          {String(index + 1).padStart(2, "0")} / {product.brand}
        </span>
        {!available && <span className="stock-label">Нет в наличии</span>}
        <span className="card-arrow">
          <Icon name="arrow" />
        </span>
      </div>
      <div className="product-meta">
        <h2>{product.name}</h2>
        <span>от {formatMoney(minimumPrice(product))}</span>
      </div>
      <div className="product-caption">
        <span>{product.brand}</span>
        <span>{product.colors.length} цвета</span>
      </div>
    </Link>
  );
}
