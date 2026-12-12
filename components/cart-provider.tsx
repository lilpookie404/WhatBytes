"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import {
  addCartItem,
  CART_STORAGE_KEY,
  getCartItemCount,
  getCartSubtotal,
  parseStoredCart,
  removeCartItem,
  setCartItemQuantity,
  type CartLine,
} from "@/lib/cart";
import { products } from "@/lib/products";

const productIds = products.map((product) => product.id);

type CartContextValue = {
  items: CartLine[];
  itemCount: number;
  subtotal: number;
  isHydrated: boolean;
  addItem: (productId: string, quantity?: number) => void;
  setQuantity: (productId: string, quantity: number) => void;
  removeItem: (productId: string) => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartLine[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let active = true;

    queueMicrotask(() => {
      if (!active) return;

      try {
        setItems(
          parseStoredCart(
            window.localStorage.getItem(CART_STORAGE_KEY),
            productIds,
          ),
        );
      } catch {
        setItems([]);
      }
      setHydrated(true);
    });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;

    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Storage can be unavailable in private or restricted browsing contexts.
    }
  }, [hydrated, items]);

  const contextValue: CartContextValue = {
    items,
    itemCount: getCartItemCount(items),
    subtotal: getCartSubtotal(items, products),
    isHydrated: hydrated,
    addItem(productId, quantity = 1) {
      if (!productIds.includes(productId)) return;
      setItems((current) => addCartItem(current, productId, quantity));
    },
    setQuantity(productId, quantity) {
      setItems((current) => setCartItemQuantity(current, productId, quantity));
    },
    removeItem(productId) {
      setItems((current) => removeCartItem(current, productId));
    },
  };

  return <CartContext.Provider value={contextValue}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }

  return context;
}
