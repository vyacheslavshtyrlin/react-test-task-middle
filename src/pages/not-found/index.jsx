import { EmptyState } from "../../shared/ui";
import { usePageMetadata } from "../../shared/lib/usePageMetadata";

export default function NotFoundPage() {
  usePageMetadata({
    title: "Страница не найдена — Форма",
    description: "Страница не найдена. Перейдите в каталог одежды.",
    noIndex: true,
  });

  return (
    <div className="page-container">
      <EmptyState eyebrow="404 / Страница" title="Здесь ничего нет">
        Но в каталоге есть вещи, которые стоит посмотреть.
      </EmptyState>
    </div>
  );
}
