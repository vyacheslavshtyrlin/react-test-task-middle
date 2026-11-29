import { Link, NavLink } from "react-router-dom";
import { useCart } from "../../entities/cart";
import { useCatalog } from "../../entities/product";
import { formatMoney } from "../../shared/lib/money";
import { Icon } from "../../shared/ui";

export default function Header() {
  const { count, total, storageFailed } = useCart();
  const { status } = useCatalog();

  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <Link className="wordmark" to="/" aria-label="Форма — на главную">
            форма<span>®</span>
          </Link>
          <NavLink className="catalog-nav" to="/" end>
            Каталог <span aria-hidden="true">↗</span>
          </NavLink>
          <NavLink className="cart-link" to="/cart">
            <Icon name="bag" />
            <span>
              Корзина <span className="cart-count">{count}</span>
            </span>
            <span className="header-total">
              {status === "success" ? formatMoney(total) : "…"}
            </span>
          </NavLink>
        </div>
      </header>
      {storageFailed && (
        <p className="storage-warning" role="alert">
          Браузер не разрешил сохранить корзину. После закрытия страницы
          изменения могут потеряться.
        </p>
      )}
    </>
  );
}
