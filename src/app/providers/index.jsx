import { BrowserRouter } from "react-router-dom";
import { CatalogProvider, useCatalog } from "../../entities/product";
import { CartProvider } from "../../entities/cart";

function ConnectedCartProvider({ children }) {
  const { products, sizes, status } = useCatalog();

  return (
    <CartProvider products={products} sizes={sizes} status={status}>
      {children}
    </CartProvider>
  );
}

export default function Providers({ children }) {
  return (
    <BrowserRouter
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <CatalogProvider>
        <ConnectedCartProvider>{children}</ConnectedCartProvider>
      </CatalogProvider>
    </BrowserRouter>
  );
}
