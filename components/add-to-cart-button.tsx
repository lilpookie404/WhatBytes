"use client";

import { useEffect, useState } from "react";
import { useCart } from "@/components/cart-provider";
import { QuantityStepper } from "@/components/quantity-stepper";

export function AddToCartButton({
  productId,
  productName,
  quantity = 1,
  disabled = false,
  className = "",
  buttonClassName = "",
  showQuantityControls = false,
}: {
  productId: string;
  productName: string;
  quantity?: number;
  disabled?: boolean;
  className?: string;
  buttonClassName?: string;
  showQuantityControls?: boolean;
}) {
  const { items, addItem, setQuantity, removeItem, isHydrated } = useCart();
  const cartLine = items.find((item) => item.productId === productId);
  const [showConfirmation, setShowConfirmation] = useState(false);

  useEffect(() => {
    if (!showConfirmation) return;

    const timeout = window.setTimeout(() => setShowConfirmation(false), 1900);
    return () => window.clearTimeout(timeout);
  }, [showConfirmation]);

  function handleAdd() {
    addItem(productId, quantity);
    setShowConfirmation(true);
  }

  function decreaseQuantity() {
    if (!cartLine) return;
    if (cartLine.quantity === 1) {
      removeItem(productId);
      return;
    }

    setQuantity(productId, cartLine.quantity - 1);
  }

  function increaseQuantity() {
    if (cartLine && cartLine.quantity < Number.MAX_SAFE_INTEGER) {
      setQuantity(productId, cartLine.quantity + 1);
    }
  }

  const confirmation = (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-16 flex-col items-center justify-center gap-1 rounded-md bg-blue-700 px-2 py-2 text-sm font-semibold text-white"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-5"
      >
        <path d="m5 12 4 4L19 6" />
      </svg>
      <span>Added to Cart</span>
    </div>
  );

  if (showQuantityControls && cartLine) {
    return (
      <div className={`relative ${className}`}>
        <QuantityStepper
          productName={productName}
          quantity={cartLine.quantity}
          onDecrease={decreaseQuantity}
          onIncrease={increaseQuantity}
          showCartIcon
          compact
          className="w-full justify-between"
        />
        {showConfirmation && (
          <div className="cart-add-toast absolute bottom-full left-1/2 z-10 mb-2 whitespace-nowrap rounded-lg bg-blue-700 px-4 py-3 text-sm font-semibold text-white shadow-lg">
            {confirmation}
          </div>
        )}
      </div>
    );
  }

  return (
    showConfirmation && !showQuantityControls ? (
      confirmation
    ) : (
      <button
        type="button"
        aria-label={`Add ${productName} to cart`}
        onClick={handleAdd}
        disabled={disabled || !isHydrated}
        className={`${className} rounded-md bg-blue-700 px-4 py-2 text-white hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 disabled:cursor-not-allowed disabled:opacity-50 ${buttonClassName}`}
      >
        Add to Cart
      </button>
    )
  );
}
