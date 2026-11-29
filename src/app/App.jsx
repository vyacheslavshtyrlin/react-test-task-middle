import { useEffect, useRef } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Providers from "./providers";
import Header from "../widgets/header";
import CatalogPage from "../pages/catalog";
import ProductDetailsPage from "../pages/product-details";
import CartPage from "../pages/cart";
import NotFoundPage from "../pages/not-found";

function Layout() {
  const { pathname } = useLocation();
  const previousPath = useRef(pathname);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (previousPath.current !== pathname) {
      document.getElementById("main")?.focus({ preventScroll: true });
      previousPath.current = pathname;
    }
  }, [pathname]);

  return (
    <>
      <a className="skip-link" href="#main">
        К содержимому
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<CatalogPage />} />
          <Route path="/products/:productId" element={<ProductDetailsPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </>
  );
}

export default function App() {
  return (
    <Providers>
      <Layout />
    </Providers>
  );
}
