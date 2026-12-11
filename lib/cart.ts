import type { Product } from "@/lib/products";

export const CART_STORAGE_KEY = "whatbytes-cart";

export type CartLine = {
  productId: string;
  quantity: number;
};

function isValidQuantity(quantity: number) {
  return Number.isSafeInteger(quantity) && quantity > 0;
}

export function addCartItem(
  cart: CartLine[],
  productId: string,
  quantity = 1,
) {
  if (!productId || !isValidQuantity(quantity)) return cart;

  const existing = cart.find((line) => line.productId === productId);
  if (!existing) return [...cart, { productId, quantity }];

  const mergedQuantity = existing.quantity + quantity;
  if (!isValidQuantity(mergedQuantity)) return cart;

  return cart.map((line) =>
    line.productId === productId ? { ...line, quantity: mergedQuantity } : line,
  );
}

export function setCartItemQuantity(
  cart: CartLine[],
  productId: string,
  quantity: number,
) {
  if (!isValidQuantity(quantity)) return cart;
  if (!cart.some((line) => line.productId === productId)) return cart;

  return cart.map((line) =>
    line.productId === productId ? { ...line, quantity } : line,
  );
}

export function removeCartItem(cart: CartLine[], productId: string) {
  return cart.filter((line) => line.productId !== productId);
}

export function getCartItemCount(cart: CartLine[]) {
  return cart.reduce((total, line) => total + line.quantity, 0);
}

export function getCartSubtotal(
  cart: CartLine[],
  catalog: Pick<Product, "id" | "price">[],
) {
  const prices = new Map(catalog.map((product) => [product.id, product.price]));

  return cart.reduce(
    (total, line) => total + (prices.get(line.productId) ?? 0) * line.quantity,
    0,
  );
}

export function parseStoredCart(
  serialized: string | null,
  productIds: readonly string[],
): CartLine[] {
  if (!serialized) return [];

  let parsed: unknown;
  try {
    parsed = JSON.parse(serialized);
  } catch {
    return [];
  }

  if (!Array.isArray(parsed)) return [];

  const validProductIds = new Set(productIds);
  return parsed.reduce<CartLine[]>((cart, item) => {
    if (
      typeof item !== "object" ||
      item === null ||
      typeof item.productId !== "string" ||
      !validProductIds.has(item.productId) ||
      !isValidQuantity(item.quantity)
    ) {
      return cart;
    }

    return addCartItem(cart, item.productId, item.quantity);
  }, []);
}
