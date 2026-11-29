import { useState } from "react";
import { ProductImage, Icon } from "../../../shared/ui";

export default function ProductGallery({ images, name }) {
  const [index, setIndex] = useState(0);

  return (
    <div className="gallery" role="group" aria-label={`Изображения: ${name}`}>
      <div className="gallery-main">
        <ProductImage src={images[index]} alt={`${name}, фото ${index + 1}`} />
        <span className="gallery-counter" role="status" aria-atomic="true">
          <span className="sr-only">Фото </span>
          {String(index + 1).padStart(2, "0")} /{" "}
          {String(images.length).padStart(2, "0")}
        </span>
        {images.length > 1 && (
          <div className="gallery-arrows">
            <button
              aria-label="Предыдущее фото"
              onClick={() =>
                setIndex(
                  (current) => (current - 1 + images.length) % images.length,
                )
              }
            >
              <Icon name="arrow" className="rotate" />
            </button>
            <button
              aria-label="Следующее фото"
              onClick={() =>
                setIndex((current) => (current + 1) % images.length)
              }
            >
              <Icon name="arrow" />
            </button>
          </div>
        )}
      </div>
      {images.length > 1 && (
        <div className="gallery-thumbnails">
          {images.map((src, i) => (
            <button
              key={src}
              aria-label={`Показать фото ${i + 1}`}
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
            >
              <ProductImage src={src} alt="" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
