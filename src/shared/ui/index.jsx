import { useState } from "react";
import { Link } from "react-router-dom";

const iconPaths = {
  bag: (
    <>
      <path d="M5 7h14l1 14H4L5 7Z" />
      <path d="M8 8V6a4 4 0 0 1 8 0v2" />
    </>
  ),
  arrow: (
    <>
      <path d="M4 12h16M14 6l6 6-6 6" />
    </>
  ),
  search: (
    <>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m16 16 5 5" />
    </>
  ),
  close: <path d="m6 6 12 12M6 18 18 6" />,
};

export function Icon({ name, size = 20, ...props }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {iconPaths[name]}
    </svg>
  );
}

export function ProductImage({ src, alt, ...props }) {
  const [failedSrc, setFailedSrc] = useState(null);

  return src && failedSrc !== src ? (
    <img
      src={src}
      alt={alt}
      decoding="async"
      onError={() => setFailedSrc(src)}
      {...props}
    />
  ) : (
    <div className="image-fallback" role="img" aria-label={alt}>
      Изображение недоступно
    </div>
  );
}

export function EmptyState({
  eyebrow,
  title,
  children,
  action = "В каталог",
  to = "/",
}) {
  return (
    <section className="empty-state">
      <span className="eyebrow">{eyebrow}</span>
      <h1>{title}</h1>
      <div className="muted">{children}</div>
      <Link className="button" to={to}>
        {action}
        <Icon name="arrow" />
      </Link>
    </section>
  );
}

export function DataState({ status, retry, children, headingLevel = 1 }) {
  const Heading = `h${headingLevel}`;

  if (status === "loading") {
    return (
      <div className="loading-state" role="status">
        <span className="loader" />
        Загрузка…
      </div>
    );
  }
  if (status === "error") {
    return (
      <section className="empty-state" role="alert">
        <Heading>Не удалось загрузить данные</Heading>
        <p className="muted">
          Не получилось получить товары. Повторите загрузку.
        </p>
        <button className="button" onClick={retry}>
          Повторить
          <Icon name="arrow" />
        </button>
      </section>
    );
  }

  return children;
}
