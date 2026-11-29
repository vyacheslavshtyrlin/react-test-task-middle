import { Link } from "react-router-dom";
import { ProductGallery } from "../../../entities/product";
import VariantSelector, { useVariant } from "../../../features/select-variant";
import AddToCart from "../../../features/add-to-cart";
import { formatMoney, toMinor } from "../../../shared/lib/money";

export default function ProductDetails({ product, sizes, categories }) {
  const variant = useVariant(product);
  const { color, sizeId } = variant;
  const category = categories.find(
    (category) => category.id === product.categoryId,
  );

  return (
    <>
      <nav className="breadcrumbs" aria-label="Хлебные крошки">
        <Link to="/">Каталог</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{product.name}</span>
      </nav>
      <div className="product-detail">
        <ProductGallery
          key={`${product.id}:${color.id}`}
          images={color.images}
          name={`${product.name}, ${color.name}`}
        />
        <section className="product-info">
          <span className="eyebrow">
            {product.brand} / {category?.name}
          </span>
          <h1>{product.name}</h1>
          <div className="detail-price">
            {formatMoney(toMinor(color.price))}
          </div>
          <p className="product-description">{color.description}</p>
          <VariantSelector product={product} sizes={sizes} {...variant} />
          <AddToCart
            key={`${product.id}:${color.id}:${sizeId}`}
            productId={product.id}
            colorId={color.id}
            sizeId={sizeId}
            available={color.sizes.length > 0}
          />
        </section>
      </div>
    </>
  );
}
