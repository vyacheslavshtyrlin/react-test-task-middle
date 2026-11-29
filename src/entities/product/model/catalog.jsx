import { createContext, useContext, useEffect, useState } from "react";
import { getProducts, getSizes, getCategories } from "../../../shared/api";
import { toMinor } from "../../../shared/lib/money";

const CatalogContext = createContext(null);

export const minimumPrice = (product) =>
  Math.min(...product.colors.map((color) => toMinor(color.price)));
export const isAvailable = (product) =>
  product.colors.some((color) => color.sizes.length > 0);

export function CatalogProvider({ children }) {
  const [attempt, setAttempt] = useState(0);
  const [data, setData] = useState({
    status: "loading",
    products: [],
    sizes: [],
    categories: [],
  });

  useEffect(() => {
    let active = true;

    setData((previous) => ({ ...previous, status: "loading" }));
    Promise.all([getProducts(), getSizes(), getCategories()])
      .then(([products, sizes, categories]) => {
        if (active) {
          setData({ products, sizes, categories, status: "success" });
        }
      })
      .catch(() => {
        if (active) {
          setData((previous) => ({ ...previous, status: "error" }));
        }
      });

    return () => {
      active = false;
    };
  }, [attempt]);

  return (
    <CatalogContext.Provider
      value={{ ...data, retry: () => setAttempt((value) => value + 1) }}
    >
      {children}
    </CatalogContext.Provider>
  );
}

export const useCatalog = () => useContext(CatalogContext);
