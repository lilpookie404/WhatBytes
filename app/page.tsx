import { ProductFilters } from "@/components/product-filters";
import { ProductGrid } from "@/components/product-grid";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold tracking-tight">Shop products</h1>
        <p className="mt-2 text-gray-600">Everyday essentials for work, home, and life.</p>
      </div>
      <div className="grid gap-8 lg:grid-cols-[15rem_minmax(0,1fr)]">
        <ProductFilters />
        <ProductGrid />
      </div>
    </main>
  );
}
