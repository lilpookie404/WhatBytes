"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/components/cart-provider";
import { products } from "@/lib/products";

function formatPrice(price: number) {
  return price.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });
}

function CartLineItem({
  productId,
  quantity,
}: {
  productId: string;
  quantity: number;
}) {
  const product = products.find((item) => item.id === productId);
  const { removeItem, setQuantity } = useCart();
  const [quantityInput, setQuantityInput] = useState(String(quantity));
  const parsedQuantity = Number(quantityInput);
  const validQuantity =
    /^\d+$/.test(quantityInput) &&
    Number.isSafeInteger(parsedQuantity) &&
    parsedQuantity > 0;

  if (!product) return null;

  function saveQuantity() {
    if (validQuantity) {
      setQuantity(productId, parsedQuantity);
    } else {
      setQuantityInput(String(quantity));
    }
  }

  return (
    <li className="grid gap-4 rounded-lg border border-slate-200 bg-white p-4 sm:grid-cols-[6rem_minmax(0,1fr)_auto] sm:items-center sm:p-5">
      <Link
        href={`/product/${product.id}`}
        className="relative aspect-square w-24 overflow-hidden rounded-md bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
        aria-label={`View ${product.name} details`}
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="96px"
          className="object-contain p-2"
        />
      </Link>
      <div className="min-w-0">
        <p className="text-sm font-medium text-slate-500">{product.category}</p>
        <h2 className="mt-1 font-semibold text-slate-900">
          <Link
            href={`/product/${product.id}`}
            className="hover:text-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
          >
            {product.name}
          </Link>
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          {formatPrice(product.price)} each
        </p>
      </div>
      <div className="flex flex-wrap items-end justify-between gap-4 sm:flex-col sm:items-end">
        <div>
          <label className="text-sm font-medium text-slate-700">
            Quantity
            <input
              type="number"
              min="1"
              step="1"
              inputMode="numeric"
              value={quantityInput}
              onChange={(event) => setQuantityInput(event.currentTarget.value)}
              onBlur={saveQuantity}
              onKeyDown={(event) => {
                if (event.key === "Enter") event.currentTarget.blur();
              }}
              aria-label={`Quantity for ${product.name}`}
              aria-invalid={!validQuantity}
              aria-describedby={
                !validQuantity ? `quantity-error-${product.id}` : undefined
              }
              className="ml-2 w-20 rounded-md border border-slate-300 px-2 py-1.5 text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
            />
          </label>
          {!validQuantity && (
            <p
              id={`quantity-error-${product.id}`}
              role="alert"
              className="mt-1 text-xs text-red-700"
            >
              Enter a whole number of at least 1.
            </p>
          )}
        </div>
        <p className="font-semibold text-slate-900">
          {formatPrice(product.price * quantity)}
        </p>
        <button
          type="button"
          onClick={() => removeItem(product.id)}
          className="text-sm font-medium text-blue-800 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
        >
          Remove
          <span className="sr-only"> {product.name} from cart</span>
        </button>
      </div>
    </li>
  );
}

export function CartPageContent() {
  const { items, itemCount, subtotal } = useCart();

  if (items.length === 0) {
    return (
      <section className="mt-8 rounded-lg border border-slate-200 bg-white p-8 text-center sm:p-12">
        <h2 className="text-xl font-semibold text-slate-900">
          Your cart is empty
        </h2>
        <p className="mt-2 text-slate-600">
          Add a product to see it here.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex rounded-md bg-blue-700 px-5 py-3 font-medium text-white hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
        >
          Continue shopping
        </Link>
      </section>
    );
  }

  return (
    <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start">
      <section aria-label="Cart items">
        <p className="sr-only" role="status">
          {itemCount} {itemCount === 1 ? "item" : "items"} in cart
        </p>
        <ul className="space-y-4">
          {items.map((item) => (
            <CartLineItem
              key={item.productId}
              productId={item.productId}
              quantity={item.quantity}
            />
          ))}
        </ul>
      </section>

      <aside className="rounded-lg border border-slate-200 bg-white p-5 sm:p-6">
        <h2 className="text-lg font-semibold text-slate-900">Order summary</h2>
        <div className="mt-5 flex justify-between text-sm text-slate-700">
          <span>Subtotal</span>
          <span>{formatPrice(subtotal)}</span>
        </div>
        <div className="mt-3 flex justify-between border-t border-slate-200 pt-4 font-semibold text-slate-900">
          <span>Total</span>
          <span>{formatPrice(subtotal)}</span>
        </div>
        <p className="mt-3 text-xs leading-5 text-slate-500">
          Shipping and taxes are not included in this demo.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex w-full justify-center rounded-md border border-blue-700 px-4 py-3 font-medium text-blue-800 hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
        >
          Continue shopping
        </Link>
      </aside>
    </div>
  );
}
