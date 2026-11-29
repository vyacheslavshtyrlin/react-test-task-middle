export { useVariant } from "./model/useVariant";

export default function VariantSelector({
  product,
  sizes,
  color,
  sizeId,
  selectColor,
  selectSize,
}) {
  const selectedSize = sizes.find((size) => size.id === sizeId);

  return (
    <div className="variant-selector">
      <fieldset>
        <legend>
          Цвет <span>{color.name}</span>
        </legend>
        <div className="color-options">
          {product.colors.map((option) => (
            <button
              className="color-option"
              key={option.id}
              aria-pressed={option.id === color.id}
              onClick={() => selectColor(option)}
            >
              {option.name}
            </button>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend>
          Размер{" "}
          <span>{selectedSize ? selectedSize.number : "Выберите размер"}</span>
        </legend>
        <div className="size-options">
          {sizes.map((size) => (
            <button
              key={size.id}
              disabled={!color.sizes.includes(size.id)}
              aria-label={`${size.name}, российский размер ${size.number}`}
              aria-pressed={size.id === sizeId}
              onClick={() => selectSize(size.id)}
            >
              {size.name}
            </button>
          ))}
        </div>
        <p className="field-hint">
          {color.sizes.length
            ? "Указаны российские размеры. Недоступные размеры зачёркнуты."
            : "Этот цвет закончился. Посмотрите другие варианты."}
        </p>
      </fieldset>
    </div>
  );
}
