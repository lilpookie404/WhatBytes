import assert from "node:assert/strict";
import test from "node:test";
import {
  filterProducts,
  parseProductFilters,
  serializeProductFilters,
} from "../lib/product-filters.ts";

const products = [
  {
    id: "digital-camera",
    name: "Digital Camera",
    price: 499,
    category: "Electronics",
    image: "/products/digital-camera.png",
  },
  {
    id: "smartphone",
    name: "Smartphone",
    price: 699,
    category: "Electronics",
    image: "/products/smartphone.png",
  },
  {
    id: "camera-shirt",
    name: "Camera Print T-shirt",
    price: 29,
    category: "Clothing",
    image: "/products/t-shirt.png",
  },
];

test("search matches product names without case sensitivity", () => {
  const result = filterProducts(products, {
    query: "cAmErA",
    categories: [],
    maxPrice: 1000,
  });

  assert.deepEqual(
    result.map((product) => product.id),
    ["digital-camera", "camera-shirt"],
  );
});

test("category, search, and maximum price filters intersect", () => {
  const result = filterProducts(products, {
    query: "camera",
    categories: ["Electronics"],
    maxPrice: 499,
  });

  assert.deepEqual(
    result.map((product) => product.id),
    ["digital-camera"],
  );
});

test("malformed price query falls back to the full price range", () => {
  assert.deepEqual(parseProductFilters({ price: "abc" }), {
    query: "",
    categories: [],
    maxPrice: 1000,
  });
});

test("filter state serializes as a shareable query string", () => {
  const query = serializeProductFilters({
    query: "camera",
    categories: ["Home", "Electronics"],
    maxPrice: 499,
  });

  assert.equal(
    query,
    "q=camera&category=Electronics&category=Home&price=499",
  );
  assert.deepEqual(
    parseProductFilters({
      q: "camera",
      category: ["Electronics", "Home"],
      price: "499",
    }),
    {
      query: "camera",
      categories: ["Electronics", "Home"],
      maxPrice: 499,
    },
  );
});
