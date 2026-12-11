import assert from "node:assert/strict";
import test from "node:test";
import {
  addCartItem,
  getCartItemCount,
  getCartSubtotal,
  parseStoredCart,
  removeCartItem,
  setCartItemQuantity,
} from "../lib/cart.ts";

const catalog = [
  { id: "wireless-headphones", price: 199 },
  { id: "digital-camera", price: 499 },
];
const productIds = catalog.map(({ id }) => id);

test("adding a product creates a line and merges its quantity", () => {
  const cart = addCartItem([], "wireless-headphones", 1);

  assert.deepEqual(addCartItem(cart, "wireless-headphones", 2), [
    { productId: "wireless-headphones", quantity: 3 },
  ]);
});

test("quantity changes replace the line quantity and reject invalid values", () => {
  const cart = [
    { productId: "wireless-headphones", quantity: 2 },
    { productId: "digital-camera", quantity: 1 },
  ];

  assert.deepEqual(setCartItemQuantity(cart, "wireless-headphones", 4), [
    { productId: "wireless-headphones", quantity: 4 },
    { productId: "digital-camera", quantity: 1 },
  ]);
  for (const quantity of [0, -1, 1.5, Number.MAX_SAFE_INTEGER + 1]) {
    assert.deepEqual(setCartItemQuantity(cart, "wireless-headphones", quantity), cart);
    assert.deepEqual(addCartItem(cart, "wireless-headphones", quantity), cart);
  }
});

test("removing a product deletes its line", () => {
  assert.deepEqual(
    removeCartItem(
      [
        { productId: "wireless-headphones", quantity: 2 },
        { productId: "digital-camera", quantity: 1 },
      ],
      "wireless-headphones",
    ),
    [{ productId: "digital-camera", quantity: 1 }],
  );
});

test("item count sums quantities and subtotal uses catalog prices", () => {
  const cart = [
    { productId: "wireless-headphones", quantity: 2 },
    { productId: "digital-camera", quantity: 1 },
  ];

  assert.equal(getCartItemCount(cart), 3);
  assert.equal(getCartSubtotal(cart, catalog), 897);
});

test("malformed saved data recovers to an empty cart", () => {
  assert.deepEqual(parseStoredCart("not json", productIds), []);
  assert.deepEqual(parseStoredCart('{"productId":"digital-camera"}', productIds), []);
});

test("saved lines keep valid products and quantities and merge duplicates", () => {
  const cart = parseStoredCart(
    JSON.stringify([
      { productId: "wireless-headphones", quantity: 2 },
      { productId: "wireless-headphones", quantity: 1 },
      { productId: "unknown-product", quantity: 3 },
      { productId: "digital-camera", quantity: 0 },
      { productId: "digital-camera", quantity: "2" },
    ]),
    productIds,
  );

  assert.deepEqual(cart, [{ productId: "wireless-headphones", quantity: 3 }]);
});
