"use client";

import { useState } from "react";
import { useCart } from "@/components/cart-provider";

export function AddToCartButton({
  productId,
  productName,
  quantity = 1,
  disabled = false,
}: {
  productId: string;
  productName: string;
  quantity?: number;
  disabled?: boolean;
}) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  function handleAdd() {
    addItem(productId, quantity);
    setAdded(true);
  }

  return (
    <button
      type="button"
      aria-label={added ? `${productName} added to cart` : `Add ${productName} to cart`}
      onClick={handleAdd}
      disabled={disabled}
      className="rounded-md bg-blue-700 px-4 py-2 text-white hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
    >
      {added ? "Added to Cart" : "Add to Cart"}
    </button>
  );
}
