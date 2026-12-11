import { Suspense } from "react";
import { ProductListing } from "@/components/product-listing";
import { parseProductFilters } from "@/lib/product-filters";

async function SearchableProductListing({
  searchParams,
}: {
  searchParams: PageProps<"/">["searchParams"];
}) {
  const initialFilters = parseProductFilters(await searchParams);

  return <ProductListing initialFilters={initialFilters} />;
}

export default function Home({ searchParams }: PageProps<"/">) {

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold tracking-tight">Shop products</h1>
        <p className="mt-2 text-gray-600">Everyday essentials for work, home, and life.</p>
      </div>
      <Suspense
        fallback={
          <p role="status" className="text-sm text-slate-600">
            Loading products…
          </p>
        }
      >
        <SearchableProductListing searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
