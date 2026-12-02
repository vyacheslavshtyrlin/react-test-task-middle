import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useState,
} from "react";
import { selectCartItems } from "./selectCartItems";
import { calculateCartTotals } from "./calculateCartTotals";
import { readCartState, writeCartState } from "./cartStorage";
import { cartReducer } from "./cartReducer";
import { findCartItem } from "./cartItem";
import { MAX_QUANTITY } from "./cartConfig";
import { isValidPromoCode } from "./promoCode";

const CartContext = createContext(null);

// Справочники передаются сверху: слайсы entities не зависят друг от друга.
export function CartProvider({ products, sizes, status, children }) {
  const [state, dispatch] = useReducer(cartReducer, undefined, readCartState);
  const [storageFailed, setStorageFailed] = useState(false);
  const items = useMemo(
    () => selectCartItems(state.items, products, sizes),
    [state.items, products, sizes],
  );

  useEffect(() => {
    setStorageFailed(!writeCartState(state));
  }, [state]);
  const totals = calculateCartTotals(items, state.promo);

  function addItem(item) {
    const product = products.find((product) => product.id === item.productId);
    const color = product?.colors.find((color) => color.id === item.colorId);

    if (status !== "success" || !color?.sizes.includes(item.sizeId)) {
      return false;
    }
    const existing = findCartItem(state.items, item);

    if (existing?.quantity >= MAX_QUANTITY) {
      return false;
    }
    dispatch({ type: "add", item });

    return true;
  }

  function applyPromo(value) {
    const code = value.trim().toUpperCase();

    if (!isValidPromoCode(code)) {
      return false;
    }

    dispatch({ type: "apply-promo", code });

    return true;
  }

  return (
    <CartContext.Provider
      value={{
        items,
        ...totals,
        promo: state.promo,
        storageFailed,
        addItem,
        setQuantity: (key, quantity) =>
          dispatch({ type: "quantity", key, quantity }),
        removeItem: (key) => dispatch({ type: "remove", key }),
        applyPromo,
        removePromo: () => dispatch({ type: "remove-promo" }),
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
