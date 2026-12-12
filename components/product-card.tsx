import Image from "next/image";
import Link from "next/link";
import { AddToCartButton } from "@/components/add-to-cart-button";
import type { Product } from "@/lib/products";

export function ProductCard({
  product,
  eagerImage = false,
}: {
  product: Product;
  eagerImage?: boolean;
}) {
  return (
    <article className="flex h-full flex-col gap-3 rounded-lg border border-gray-200 bg-white p-3 sm:p-4">
      <Link
        href={`/product/${product.id}`}
        aria-label={`View ${product.name} details`}
        className="relative block aspect-square overflow-hidden rounded-md bg-gray-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 1024px) 50vw, 33vw"
          loading={eagerImage ? "eager" : "lazy"}
          fetchPriority={eagerImage ? "high" : "auto"}
          className="object-contain"
        />
      </Link>
      <h2 className="font-medium">
        <Link
          href={`/product/${product.id}`}
          className="hover:text-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
        >
          {product.name}
        </Link>
      </h2>
      <p>${product.price}</p>
      <AddToCartButton
        productId={product.id}
        productName={product.name}
        className="mt-auto w-full"
        buttonClassName="max-[359px]:whitespace-nowrap max-[359px]:px-2 max-[359px]:text-sm"
        showQuantityControls
      />
    </article>
  );
}
