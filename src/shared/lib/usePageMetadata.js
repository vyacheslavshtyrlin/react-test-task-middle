import { useEffect } from "react";

function setMeta(name, content) {
  let element = document.head.querySelector(`meta[name="${name}"]`);

  if (!element) {
    element = document.createElement("meta");
    element.name = name;
    document.head.append(element);
  }
  element.content = content;
}

export function usePageMetadata({
  title,
  description,
  canonicalPath,
  noIndex = false,
}) {
  useEffect(() => {
    document.title = title;
    setMeta("description", description);
    setMeta("robots", noIndex ? "noindex, follow" : "index, follow");

    let canonical = document.head.querySelector('link[rel="canonical"]');

    if (!canonicalPath) {
      canonical?.remove();

      return;
    }
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.append(canonical);
    }
    canonical.href = new URL(canonicalPath, window.location.origin).href;
  }, [title, description, canonicalPath, noIndex]);
}
