import { patchSearchParams } from "../../shared/lib/searchParams";

test("patches scalar and repeated values without mutating the source or unrelated parameters", () => {
  const params = new URLSearchParams(
    "ref=first&ref=second&color=1&sizes=1&sizes=2&size=3",
  );
  const next = patchSearchParams(params, {
    color: 2,
    sizes: [3, 4],
    size: null,
  });

  expect(next.getAll("ref")).toEqual(["first", "second"]);
  expect(next.getAll("color")).toEqual(["2"]);
  expect(next.getAll("sizes")).toEqual(["3", "4"]);
  expect(next.has("size")).toBe(false);
  expect(params.toString()).toBe(
    "ref=first&ref=second&color=1&sizes=1&sizes=2&size=3",
  );
});

test("removes empty arrays and nullish values while retaining explicit scalar values", () => {
  const next = patchSearchParams("sizes=1&size=2&search=old", {
    sizes: [],
    size: undefined,
    search: "",
    page: 0,
    enabled: false,
  });

  expect(Object.fromEntries(next)).toEqual({
    search: "",
    page: "0",
    enabled: "false",
  });
});
