import { act } from "react-dom/test-utils";
import { createRoot } from "react-dom/client";
import { MemoryRouter, useLocation, useNavigate } from "react-router-dom";
import { useCatalogFilters } from "../../features/filter-products/model/useCatalogFilters";
import CatalogFilters, { CatalogToolbar } from "../../features/filter-products";

const categories = [{ id: 1 }, { id: 2 }];
const sizes = [
  { id: 1, name: "XS" },
  { id: 2, name: "S" },
  { id: 3, name: "M" },
  { id: 4, name: "L" },
];
let root;
let container;
let current;

function Probe() {
  current = {
    ...useCatalogFilters(categories, sizes),
    location: useLocation(),
    navigate: useNavigate(),
  };

  return (
    <>
      <CatalogFilters
        filters={current.filters}
        onChange={current.setFilters}
        categories={categories}
        sizes={sizes}
        onReset={current.resetFilters}
      />
      <CatalogToolbar
        filters={current.filters}
        onChange={current.setFilters}
        count={0}
      />
    </>
  );
}

beforeEach(() => {
  global.IS_REACT_ACT_ENVIRONMENT = true;
  container = document.createElement("div");
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  delete global.IS_REACT_ACT_ENVIRONMENT;
});

function renderAt(url) {
  // Native React root rendering requires act; Testing Library is not used here.
  // eslint-disable-next-line testing-library/no-unnecessary-act
  act(() => {
    root.render(
      <MemoryRouter
        initialEntries={[url]}
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
      >
        <Probe />
      </MemoryRouter>,
    );
  });
}

test("restores category from URL, preserves other filters and supports back", () => {
  renderAt("/?category=1&search=test&inStock=1&sort=asc");
  expect(current.filters.category).toBe("1");

  act(() => current.setFilters({ ...current.filters, category: "2" }));
  const params = new URLSearchParams(current.location.search);

  expect(Object.fromEntries(params)).toEqual({
    category: "2",
    search: "test",
    inStock: "1",
    sort: "asc",
  });

  act(() => current.navigate(-1));
  expect(current.filters.category).toBe("1");
});

test("reset clears category and other filters while preserving unrelated params", () => {
  renderAt(
    "/?category=1&search=test&sizes=1&sizes=3&inStock=1&sort=asc&ref=link",
  );
  act(() => current.resetFilters());

  expect(current.location.search).toBe("?ref=link");
  expect(current.filters.category).toBe("");
  expect(current.filters.sizes).toEqual([]);
});

test("ignores an unknown category in the URL", () => {
  renderAt("/?category=999");
  expect(current.filters.category).toBe("");
});

test("restores multiple sizes and ignores duplicate and unknown size IDs", () => {
  renderAt("/?sizes=3&sizes=1&sizes=1&sizes=999");
  expect(current.filters.sizes).toEqual(["1", "3"]);
  expect(container.querySelector('input[value="1"]').checked).toBe(true);
  expect(container.querySelector('input[value="3"]').checked).toBe(true);
});

test("size checkboxes allow multiple selections, deselection and back navigation", () => {
  renderAt("/?category=1&sizes=1");
  act(() => container.querySelector('input[value="3"]').click());
  expect(current.filters.sizes).toEqual(["1", "3"]);
  expect(new URLSearchParams(current.location.search).getAll("sizes")).toEqual([
    "1",
    "3",
  ]);
  expect(current.filters.category).toBe("1");

  act(() => container.querySelector('input[value="1"]').click());
  expect(current.filters.sizes).toEqual(["3"]);
  act(() => current.navigate(-1));
  expect(current.filters.sizes).toEqual(["1", "3"]);
});

test("mobile filter disclosure opens and closes without losing selection", () => {
  renderAt("/?sizes=1");
  const toggle = container.querySelector(".filter-toggle");
  const content = container.querySelector(".catalog-filter-content");

  expect(toggle.getAttribute("aria-expanded")).toBe("false");
  expect(toggle.getAttribute("aria-controls")).toBe(content.id);
  act(() => toggle.click());
  expect(toggle.getAttribute("aria-expanded")).toBe("true");
  expect(content.classList.contains("is-open")).toBe(true);
  act(() => toggle.click());
  expect(toggle.getAttribute("aria-expanded")).toBe("false");
  expect(current.filters.sizes).toEqual(["1"]);
});

test("sidebar reset clears filters and the separate toolbar keeps URL state", () => {
  renderAt("/?category=1&sizes=1&search=test&sort=asc");
  act(() => container.querySelector(".filter-reset").click());

  expect(current.location.search).toBe("");
  expect(container.querySelector('input[name="search"]').value).toBe("");
  expect(container.querySelector('select[name="sort"]').value).toBe("default");
});
