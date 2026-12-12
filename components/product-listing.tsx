"use client";

import { useEffect, useRef, useState } from "react";
import { useCart } from "@/components/cart-provider";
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
  const { isHydrated } = useCart();
  const [filters, setFilters] = useState(initialFilters);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const filterToggleRef = useRef<HTMLButtonElement>(null);
  const filterPanelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handlePopState() {
      setFilters(readFiltersFromLocation());
    }

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    const desktopBreakpoint = window.matchMedia("(min-width: 769px)");
    function closeOnDesktop(event: MediaQueryListEvent) {
      if (event.matches) setMobileFiltersOpen(false);
    }

    desktopBreakpoint.addEventListener("change", closeOnDesktop);
    return () => desktopBreakpoint.removeEventListener("change", closeOnDesktop);
  }, []);

  useEffect(() => {
    const panel = filterPanelRef.current;
    if (!mobileFiltersOpen || !panel || !("IntersectionObserver" in window)) {
      return;
    }

    let panelWasVisible = false;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        panelWasVisible = true;
      } else if (panelWasVisible) {
        setMobileFiltersOpen(false);
        if (panel.contains(document.activeElement)) {
          filterToggleRef.current?.focus({ preventScroll: true });
        }
      }
    });

    observer.observe(panel);
    return () => observer.disconnect();
  }, [mobileFiltersOpen]);

  function closeMobileFilters() {
    setMobileFiltersOpen(false);
    filterToggleRef.current?.focus({ preventScroll: true });
  }

  function closeAfterFilterChange() {
    if (window.matchMedia("(max-width: 768px)").matches) {
      closeMobileFilters();
    }
  }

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
    closeAfterFilterChange();
  }

  function handleMaxPriceChange(maxPrice: number) {
    const nextFilters = { ...filters, maxPrice };

    setFilters(nextFilters);
    updateFilterUrl(nextFilters, true);
  }

  return (
    <div className="product-listing">
      <div className="product-listing-heading">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight min-[769px]:text-3xl">
            Shop products
          </h1>
          <p className="mt-2 hidden text-gray-600 min-[769px]:block">
            Everyday essentials for work, home, and life.
          </p>
        </div>
        <button
          ref={filterToggleRef}
          type="button"
          aria-expanded={mobileFiltersOpen}
          aria-controls="product-filters-panel"
          disabled={!isHydrated}
          onClick={() => setMobileFiltersOpen((open) => !open)}
          className="product-filter-toggle inline-flex shrink-0 items-center gap-2 rounded-md border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-800 shadow-sm hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 disabled:cursor-wait disabled:opacity-50"
        >
          <svg
            aria-hidden="true"
            className="size-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          >
            <path d="M4 6h16M4 12h16M4 18h16" />
            <circle cx="8" cy="6" r="2" fill="white" />
            <circle cx="16" cy="12" r="2" fill="white" />
            <circle cx="10" cy="18" r="2" fill="white" />
          </svg>
          Filters
        </button>
      </div>

      <div
        id="product-filters-panel"
        ref={filterPanelRef}
        className="product-filter-column product-filter-disclosure"
        data-open={mobileFiltersOpen}
        aria-busy={!isHydrated}
      >
        <div className="product-filter-disclosure-inner">
          <ProductFilters
            disabled={!isHydrated}
            maxPrice={filters.maxPrice}
            selectedCategories={filters.categories}
            onCategoryChange={handleCategoryChange}
            onMaxPriceChange={handleMaxPriceChange}
            onClose={closeMobileFilters}
            onPriceChangeComplete={closeAfterFilterChange}
          />
        </div>
      </div>

      <div className="product-results">
        <ProductGrid products={visibleProducts} />
      </div>
    </div>
  );
}
