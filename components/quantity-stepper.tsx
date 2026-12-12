"use client";

import { useState } from "react";

type QuantityStepperProps = {
  productName: string;
  quantity: number;
  onDecrease: () => void;
  onIncrease: () => void;
  editable?: boolean;
  onQuantityChange?: (quantity: number) => void;
  showCartIcon?: boolean;
  compact?: boolean;
  className?: string;
};

export function QuantityStepper({
  productName,
  quantity,
  onDecrease,
  onIncrease,
  editable = false,
  onQuantityChange,
  showCartIcon = false,
  compact = false,
  className = "",
}: QuantityStepperProps) {
  const [quantityDraft, setQuantityDraft] = useState(String(quantity));

  function handleQuantityInput(value: string) {
    setQuantityDraft(value);

    if (!/^\d+$/.test(value)) return;

    const nextQuantity = Number(value);
    if (Number.isSafeInteger(nextQuantity) && nextQuantity > 0) {
      onQuantityChange?.(nextQuantity);
    }
  }

  function restoreValidQuantity() {
    const nextQuantity = Number(quantityDraft);
    if (
      !/^\d+$/.test(quantityDraft) ||
      !Number.isSafeInteger(nextQuantity) ||
      nextQuantity < 1
    ) {
      setQuantityDraft(String(quantity));
    }
  }

  function handleDecrease() {
    onDecrease();
    if (quantity > 1) setQuantityDraft(String(quantity - 1));
  }

  function handleIncrease() {
    onIncrease();
    if (quantity < Number.MAX_SAFE_INTEGER) {
      setQuantityDraft(String(quantity + 1));
    }
  }

  return (
    <div
      role="group"
      aria-label={`Quantity for ${productName}`}
      className={`inline-flex items-center rounded-full border border-slate-300 bg-white text-slate-900 shadow-sm ${compact ? "gap-0.5 p-0.5" : "gap-1.5 p-1"} ${className}`}
    >
      {showCartIcon && (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={compact ? "size-3 min-[400px]:size-4" : "size-4"}
        >
          <path d="M3 4h2l2.2 10.3a2 2 0 0 0 2 1.6h8.7a2 2 0 0 0 2-1.5L22 8H6" />
          <circle cx="10" cy="20" r="1.3" />
          <circle cx="18" cy="20" r="1.3" />
        </svg>
      )}
      <button
        type="button"
        aria-label={
          quantity === 1
            ? `Remove last ${productName}`
            : `Decrease ${productName} quantity`
        }
        onClick={handleDecrease}
        className={`grid place-items-center rounded-full text-lg leading-none hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-700 ${compact ? "size-7 min-[400px]:size-8" : "size-9"}`}
      >
        −
      </button>
      {editable ? (
        <input
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          aria-label={`Quantity for ${productName}`}
          value={quantityDraft}
          onChange={(event) => handleQuantityInput(event.currentTarget.value)}
          onFocus={(event) => event.currentTarget.select()}
          onBlur={restoreValidQuantity}
          onKeyDown={(event) => {
            if (event.key === "Enter") event.currentTarget.blur();
          }}
          className={`min-w-12 bg-transparent text-center text-sm font-semibold tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${compact ? "min-w-8" : "w-14"}`}
        />
      ) : (
        <span
          aria-live="polite"
          aria-atomic="true"
          className={`min-w-7 text-center text-sm font-semibold tabular-nums ${compact ? "min-w-5 min-[400px]:min-w-6" : ""}`}
        >
          {quantity}
        </span>
      )}
      <button
        type="button"
        aria-label={`Increase ${productName} quantity`}
        onClick={handleIncrease}
        disabled={quantity >= Number.MAX_SAFE_INTEGER}
        className={`grid place-items-center rounded-full text-lg leading-none hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-700 disabled:cursor-not-allowed disabled:opacity-40 ${compact ? "size-7 min-[400px]:size-8" : "size-9"}`}
      >
        +
      </button>
    </div>
  );
}
