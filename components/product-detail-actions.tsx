"use client";

import { useState } from "react";
import { AddToCartButton } from "@/components/add-to-cart-button";
import { useCart } from "@/components/cart-provider";

export function ProductDetailActions({
  productId,
  productName,
}: {
  productId: string;
  productName: string;
}) {
  const [quantityInput, setQuantityInput] = useState("1");
  const { items, isHydrated } = useCart();
  const isInCart = items.some((item) => item.productId === productId);
  const quantity = Number(quantityInput);
  const validQuantity = Number.isSafeInteger(quantity) && quantity > 0;
  const showQuantityInput = isHydrated && !isInCart;

  return (
    <div className="mt-8 flex flex-wrap items-end gap-4">
      {!isHydrated && (
        <p role="status" className="w-full text-sm text-slate-500">
          Loading cart…
        </p>
      )}
      <div className={showQuantityInput ? "" : "hidden"} aria-hidden={!showQuantityInput}>
        <label
          htmlFor="product-quantity"
          className="mb-2 block text-sm font-semibold text-slate-800"
        >
          Quantity
        </label>
        <input
          id="product-quantity"
          type="number"
          min="1"
          step="1"
          inputMode="numeric"
          value={quantityInput}
          onChange={(event) => setQuantityInput(event.currentTarget.value)}
          aria-invalid={!validQuantity}
          aria-describedby={!validQuantity ? "quantity-error" : undefined}
          className="w-24 rounded-md border border-slate-300 px-3 py-2 text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
        />
      </div>
      <AddToCartButton
        productId={productId}
        productName={productName}
        quantity={validQuantity ? quantity : 1}
        disabled={!isHydrated || !validQuantity}
        showQuantityControls
        className={isInCart ? "w-fit" : ""}
      />
      {showQuantityInput && !validQuantity && (
        <p id="quantity-error" role="alert" className="w-full text-sm text-red-700">
          Enter a whole number of at least 1.
        </p>
      )}
    </div>
  );
}
