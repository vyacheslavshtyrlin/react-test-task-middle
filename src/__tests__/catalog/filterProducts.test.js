import { filterProducts } from "../../features/filter-products/model/filterProducts";

const products = [
  {
    id: 1,
    categoryId: 1,
    name: "Куртка",
    colors: [{ price: "300", sizes: [1] }],
  },
  {
    id: 2,
    categoryId: 2,
    name: "Брюки",
    colors: [{ price: "100", sizes: [1] }],
  },
  {
    id: 3,
    categoryId: 1,
    name: "Куртка лёгкая",
    colors: [{ price: "200", sizes: [1] }],
  },
  {
    id: 4,
    categoryId: 1,
    name: "Куртка зимняя",
    colors: [{ price: "400", sizes: [] }],
  },
];

test("combines category, search, availability and price sorting", () => {
  const result = filterProducts(products, {
    category: "1",
    search: "КУРТКА",
    inStock: true,
    sort: "asc",
  });

  expect(result.map((product) => product.id)).toEqual([3, 1]);
  expect(products.map((product) => product.id)).toEqual([1, 2, 3, 4]);
});

test("shows every category when no category is selected", () => {
  expect(
    filterProducts(products, {
      category: "",
      search: "",
      inStock: false,
      sort: "default",
    }),
  ).toEqual(products);
});

test("matches any selected size in any color and excludes unavailable sizes", () => {
  const variants = [
    {
      ...products[0],
      colors: [
        { price: "300", sizes: [1] },
        { price: "200", sizes: [3] },
      ],
    },
    { ...products[1], colors: [{ price: "100", sizes: [2] }] },
    { ...products[2], colors: [{ price: "200", sizes: [] }] },
  ];
  const filters = {
    search: "",
    category: "",
    sizes: ["3", "2"],
    inStock: false,
    sort: "default",
  };

  expect(
    filterProducts(variants, filters).map((product) => product.id),
  ).toEqual([1, 2]);
  expect(
    filterProducts(variants, { ...filters, category: "1" }).map(
      (product) => product.id,
    ),
  ).toEqual([1]);
  expect(filterProducts(variants, { ...filters, sizes: [] })).toHaveLength(3);
});
