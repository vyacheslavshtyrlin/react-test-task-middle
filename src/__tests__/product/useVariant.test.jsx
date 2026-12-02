import { act } from "react-dom/test-utils";
import { createRoot } from "react-dom/client";
import { MemoryRouter, useLocation, useNavigate } from "react-router-dom";
import { useVariant } from "../../features/select-variant/model/useVariant";

const product = {
  colors: [
    { id: 1, sizes: [1, 2] },
    { id: 2, sizes: [2, 3] },
    { id: 3, sizes: [] },
  ],
};
let root;
let current;

function Probe() {
  current = {
    ...useVariant(product),
    location: useLocation(),
    navigate: useNavigate(),
  };

  return null;
}

beforeEach(() => {
  global.IS_REACT_ACT_ENVIRONMENT = true;
  root = createRoot(document.createElement("div"));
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
        initialEntries={["/previous", url]}
        initialIndex={1}
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
      >
        <Probe />
      </MemoryRouter>,
    );
  });
}

test("restores the variant from a direct URL and removes an unavailable size on color change", () => {
  renderAt("/products/1?color=1&size=1&ref=first&ref=second");
  expect(current.color.id).toBe(1);
  expect(current.sizeId).toBe(1);

  act(() => current.selectColor(product.colors[1]));
  const params = new URLSearchParams(current.location.search);

  expect(current.color.id).toBe(2);
  expect(current.sizeId).toBeUndefined();
  expect(params.get("color")).toBe("2");
  expect(params.has("size")).toBe(false);
  expect(params.getAll("ref")).toEqual(["first", "second"]);
});

test("retains a size available in the next color", () => {
  renderAt("/products/1?color=1&size=2");
  act(() => current.selectColor(product.colors[1]));

  expect(current.sizeId).toBe(2);
  expect(new URLSearchParams(current.location.search).get("size")).toBe("2");
});

test("replaces history entries for color and size selection", () => {
  renderAt("/products/1?color=1&size=1&ref=link");
  act(() => current.selectColor(product.colors[1]));
  act(() => current.selectSize(3));
  expect(current.sizeId).toBe(3);
  expect(new URLSearchParams(current.location.search).get("ref")).toBe("link");

  act(() => current.navigate(-1));
  expect(current.location.pathname).toBe("/previous");
  act(() => current.navigate(1));
  expect(current.color.id).toBe(2);
  expect(current.sizeId).toBe(3);
});

test("falls back to an available color and ignores unknown or unavailable sizes", () => {
  renderAt("/products/1?color=999&size=999");
  expect(current.color.id).toBe(1);
  expect(current.sizeId).toBeUndefined();

  act(() => current.navigate("/products/1?color=2&size=1"));
  expect(current.color.id).toBe(2);
  expect(current.sizeId).toBeUndefined();
});
