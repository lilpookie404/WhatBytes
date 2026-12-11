import type { Product } from "@/lib/products";

export const PRODUCT_CATEGORIES: Product["category"][] = [
  "Electronics",
  "Clothing",
  "Home",
];

export const DEFAULT_MAX_PRICE = 1000;

export type ProductFilterState = {
  query: string;
  categories: Product["category"][];
  maxPrice: number;
};

type ProductFilterParams = {
  q?: string | string[];
  category?: string | string[];
  price?: string | string[];
};

function firstValue(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

function parseMaxPrice(value: string | undefined) {
  if (!value || !/^\d+$/.test(value)) return DEFAULT_MAX_PRICE;

  const parsed = Number(value);
  if (!Number.isSafeInteger(parsed) || parsed > DEFAULT_MAX_PRICE) {
    return DEFAULT_MAX_PRICE;
  }

  return parsed;
}

export function parseProductFilters(params: ProductFilterParams): ProductFilterState {
  const rawCategories = Array.isArray(params.category)
    ? params.category
    : params.category
      ? [params.category]
      : [];
  const selectedCategories = new Set(rawCategories);

  return {
    query: firstValue(params.q)?.trim() ?? "",
    categories: PRODUCT_CATEGORIES.filter((category) =>
      selectedCategories.has(category),
    ),
    maxPrice: parseMaxPrice(firstValue(params.price)),
  };
}

export function filterProducts(
  products: Product[],
  filters: ProductFilterState,
) {
  const query = filters.query.trim().toLowerCase();

  return products.filter((product) => {
    const matchesQuery = !query || product.name.toLowerCase().includes(query);
    const matchesCategory =
      filters.categories.length === 0 ||
      filters.categories.includes(product.category);

    return matchesQuery && matchesCategory && product.price <= filters.maxPrice;
  });
}

export function serializeProductFilters(filters: ProductFilterState) {
  const params = new URLSearchParams();
  const query = filters.query.trim();

  if (query) params.set("q", query);

  for (const category of PRODUCT_CATEGORIES) {
    if (filters.categories.includes(category)) {
      params.append("category", category);
    }
  }

  if (filters.maxPrice >= 0 && filters.maxPrice < DEFAULT_MAX_PRICE) {
    params.set("price", String(filters.maxPrice));
  }

  return params.toString();
}
