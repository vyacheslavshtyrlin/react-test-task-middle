import { useSearchParams } from "react-router-dom";
import { patchSearchParams } from "../../../shared/lib/searchParams";

export function useVariant(product) {
  const [params, setParams] = useSearchParams();
  const colorParam = params.get("color");
  const sizeParam = params.get("size");
  const color =
    product.colors.find((color) => String(color.id) === colorParam) ||
    product.colors.find((color) => color.sizes.length > 0) ||
    product.colors[0];
  const sizeId = color.sizes.find((id) => String(id) === sizeParam);

  function update(colorId, selectedSize) {
    const next = patchSearchParams(params, {
      color: colorId,
      size: selectedSize || null,
    });

    setParams(next, { replace: true });
  }

  function selectColor(nextColor) {
    const nextSize = nextColor.sizes.includes(sizeId) ? sizeId : undefined;

    update(nextColor.id, nextSize);
  }

  return {
    color,
    sizeId,
    selectColor,
    selectSize: (id) => update(color.id, id),
  };
}
