import { ProductCard } from "@/components/product-card";
import type { Product } from "@/lib/products";

export function ProductGrid({ products }: { products: Product[] }) {
  if (products.length === 0) {
    return (
      <p
        role="status"
        className="rounded-lg border border-slate-200 bg-white p-8 text-center text-slate-600"
      >
        No products match your search and filters. Try another search or adjust
        the filters.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-3 min-[400px]:gap-5 lg:grid-cols-3">
      {products.map((product, index) => (
        <ProductCard key={product.id} product={product} eagerImage={index === 0} />
      ))}
    </div>
  );
}
