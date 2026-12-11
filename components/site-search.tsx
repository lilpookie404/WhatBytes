"use client";

import { useEffect, useState, type FormEvent } from "react";
import { parseProductFilters, serializeProductFilters } from "@/lib/product-filters";

function readFiltersFromLocation() {
  const params = new URLSearchParams(window.location.search);

  return parseProductFilters({
    q: params.get("q") ?? undefined,
    category: params.getAll("category"),
    price: params.get("price") ?? undefined,
  });
}

export function SiteSearch() {
  const [query, setQuery] = useState("");

  useEffect(() => {
    function syncQuery() {
      setQuery(readFiltersFromLocation().query);
    }

    syncQuery();
    window.addEventListener("popstate", syncQuery);
    return () => window.removeEventListener("popstate", syncQuery);
  }, []);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const filters = readFiltersFromLocation();
    const params = serializeProductFilters({ ...filters, query });

    window.location.assign(params ? `/?${params}` : "/");
  }

  return (
    <form
      role="search"
      action="/"
      method="get"
      onSubmit={handleSubmit}
      className="order-3 flex w-full items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-500 lg:order-2 lg:max-w-xl lg:flex-1"
    >
      <label htmlFor="site-search" className="sr-only">
        Search products
      </label>
      <button
        type="submit"
        aria-label="Search products"
        className="shrink-0 text-slate-500 hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
      >
        <svg
          aria-hidden="true"
          className="size-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="10.8" cy="10.8" r="6.3" />
          <path d="m16 16 4.2 4.2" />
        </svg>
      </button>
      <input
        id="site-search"
        name="q"
        type="search"
        value={query}
        onChange={(event) => setQuery(event.currentTarget.value)}
        placeholder="Search products"
        className="min-w-0 flex-1 bg-transparent text-sm text-slate-700 placeholder:text-slate-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
      />
    </form>
  );
}
