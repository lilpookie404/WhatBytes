import assert from "node:assert/strict";
import test from "node:test";
import { getProductById } from "../lib/products.ts";

test("product lookup returns its local catalog details", () => {
  const product = getProductById("wireless-headphones");

  assert.equal(product?.name, "Wireless Headphones");
  assert.equal(product?.image, "/products/wireless-headphones.png");
  assert.equal(typeof product?.description, "string");
  assert.ok(product?.description.length);
});

test("product lookup returns undefined for an unknown ID", () => {
  assert.equal(getProductById("unknown-product"), undefined);
});
