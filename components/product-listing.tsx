"use client";

import { useState } from "react";
import { ProductFilters } from "@/components/product-filters";
import { ProductGrid } from "@/components/product-grid";
import { products, type Product } from "@/lib/products";

const maxCatalogPrice = products.reduce(
  (highestPrice, product) => Math.max(highestPrice, product.price),
  0,
);

export function ProductListing() {
  const [selectedCategories, setSelectedCategories] = useState<
    Product["category"][]
  >([]);
  const [maxPrice, setMaxPrice] = useState(maxCatalogPrice);

  const visibleProducts = products.filter((product) => {
    const categoryMatches =
      selectedCategories.length === 0 ||
      selectedCategories.includes(product.category);

    return categoryMatches && product.price <= maxPrice;
  });

  function handleCategoryChange(
    category: Product["category"],
    isSelected: boolean,
  ) {
    setSelectedCategories((currentCategories) => {
      if (isSelected) {
        return currentCategories.includes(category)
          ? currentCategories
          : [...currentCategories, category];
      }

      return currentCategories.filter(
        (currentCategory) => currentCategory !== category,
      );
    });
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[15rem_minmax(0,1fr)]">
      <ProductFilters
        maxPrice={maxPrice}
        maxPriceLimit={maxCatalogPrice}
        selectedCategories={selectedCategories}
        onCategoryChange={handleCategoryChange}
        onMaxPriceChange={setMaxPrice}
      />
      <ProductGrid products={visibleProducts} />
    </div>
  );
}
