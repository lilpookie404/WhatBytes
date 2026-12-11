import Image from "next/image";
import type { Product } from "@/lib/products";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="flex flex-col gap-3 rounded-lg border border-gray-200 bg-white p-4">
      <div className="relative aspect-square overflow-hidden rounded-md bg-gray-50">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-contain"
        />
      </div>
      <h2 className="font-medium">{product.name}</h2>
      <p>${product.price}</p>
      <button
        type="button"
        className="rounded-md bg-blue-700 px-4 py-2 text-white hover:bg-blue-800"
      >
        Add to Cart
      </button>
    </article>
  );
}
