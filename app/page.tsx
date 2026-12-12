import { Suspense } from "react";
import { ProductListing } from "@/components/product-listing";
import {
  parseProductFilters,
  serializeProductFilters,
} from "@/lib/product-filters";

async function SearchableProductListing({
  searchParams,
}: {
  searchParams: PageProps<"/">["searchParams"];
}) {
  const initialFilters = parseProductFilters(await searchParams);

  return (
    <ProductListing
      key={serializeProductFilters(initialFilters)}
      initialFilters={initialFilters}
    />
  );
}

export default function Home({ searchParams }: PageProps<"/">) {

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 min-[769px]:py-10 lg:px-8">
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
