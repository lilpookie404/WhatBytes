"use client";

import { useEffect, useState } from "react";
import { ProductFilters } from "@/components/product-filters";
import { ProductGrid } from "@/components/product-grid";
import { products, type Product } from "@/lib/products";
import {
  filterProducts,
  parseProductFilters,
  serializeProductFilters,
  type ProductFilterState,
} from "@/lib/product-filters";

function readFiltersFromLocation(): ProductFilterState {
  const params = new URLSearchParams(window.location.search);

  return parseProductFilters({
    q: params.get("q") ?? undefined,
    category: params.getAll("category"),
    price: params.get("price") ?? undefined,
  });
}

function updateFilterUrl(filters: ProductFilterState, replace = false) {
  const query = serializeProductFilters(filters);
  const url = query ? `/?${query}` : "/";

  if (replace) {
    window.history.replaceState(null, "", url);
    return;
  }

  window.history.pushState(null, "", url);
}

export function ProductListing({
  initialFilters,
}: {
  initialFilters: ProductFilterState;
}) {
  const [filters, setFilters] = useState(initialFilters);

  useEffect(() => {
    function handlePopState() {
      setFilters(readFiltersFromLocation());
    }

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const visibleProducts = filterProducts(products, filters);

  function handleCategoryChange(
    category: Product["category"],
    isSelected: boolean,
  ) {
    const categories = isSelected
      ? [...filters.categories, category]
      : filters.categories.filter((current) => current !== category);
    const nextFilters = {
      ...filters,
      categories: [...new Set(categories)],
    };

    setFilters(nextFilters);
    updateFilterUrl(nextFilters);
  }

  function handleMaxPriceChange(maxPrice: number) {
    const nextFilters = { ...filters, maxPrice };

    setFilters(nextFilters);
    updateFilterUrl(nextFilters, true);
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[15rem_minmax(0,1fr)]">
      <ProductFilters
        maxPrice={filters.maxPrice}
        selectedCategories={filters.categories}
        onCategoryChange={handleCategoryChange}
        onMaxPriceChange={handleMaxPriceChange}
      />
      <ProductGrid products={visibleProducts} />
    </div>
  );
}
