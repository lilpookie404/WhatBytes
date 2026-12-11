"use client";

import Link from "next/link";
import { useCart } from "@/components/cart-provider";

export function CartIndicator() {
  const { itemCount } = useCart();

  return (
    <Link
      href="/cart"
      aria-label={`Cart, ${itemCount} ${itemCount === 1 ? "item" : "items"}`}
      className="flex items-center gap-2 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
    >
      <span className="relative" aria-hidden="true">
        <svg
          className="size-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3.5 4.5h2l2.2 10.1a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.6L21 8H6.2" />
          <circle cx="10" cy="20" r="1" />
          <circle cx="18" cy="20" r="1" />
        </svg>
        <span className="absolute -right-1 -top-1 grid size-5 place-items-center rounded-full bg-blue-700 text-[10px] font-semibold text-white ring-2 ring-white">
          {itemCount}
        </span>
      </span>
      <span aria-hidden="true">Cart</span>
      <span className="sr-only">
        Cart, {itemCount} {itemCount === 1 ? "item" : "items"}
      </span>
    </Link>
  );
}
