import type { Product } from "@/lib/products";
import { DEFAULT_MAX_PRICE, PRODUCT_CATEGORIES } from "@/lib/product-filters";

type ProductFiltersProps = {
  disabled: boolean;
  maxPrice: number;
  selectedCategories: Product["category"][];
  onCategoryChange: (
    category: Product["category"],
    isSelected: boolean,
  ) => void;
  onMaxPriceChange: (price: number) => void;
  onClose: () => void;
  onPriceChangeComplete: () => void;
};

export function ProductFilters({
  disabled,
  maxPrice,
  selectedCategories,
  onCategoryChange,
  onMaxPriceChange,
  onClose,
  onPriceChangeComplete,
}: ProductFiltersProps) {
  return (
    <aside
      aria-labelledby="product-filters-heading"
      className="h-fit rounded-lg border border-slate-200 bg-white p-5"
    >
      <div className="flex items-center justify-between gap-4">
        <h2
          id="product-filters-heading"
          className="text-lg font-semibold tracking-tight text-slate-900"
        >
          Filters
        </h2>
        <button
          type="button"
          disabled={disabled}
          onClick={onClose}
          className="mobile-filter-close rounded-md px-2 py-1 text-sm font-medium text-blue-800 hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 disabled:cursor-wait disabled:opacity-50"
        >
          Done
        </button>
      </div>

      <fieldset className="mt-5" disabled={disabled}>
        <legend className="text-sm font-semibold text-slate-800">
          Category
        </legend>
        <div className="mt-2 space-y-3">
          {PRODUCT_CATEGORIES.map((category) => (
            <label
              key={category}
              className="flex items-center gap-3 text-sm text-slate-700"
            >
              <input
                type="checkbox"
                checked={selectedCategories.includes(category)}
                onChange={(event) =>
                  onCategoryChange(category, event.currentTarget.checked)
                }
                className="size-4 accent-blue-700"
              />
              {category}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="mt-6 border-t border-slate-100 pt-5" disabled={disabled}>
        <legend className="text-sm font-semibold text-slate-800">
          Price range
        </legend>
        <label htmlFor="price-range" className="sr-only">
          Maximum price
        </label>
        <input
          id="price-range"
          type="range"
          min="0"
          max={DEFAULT_MAX_PRICE}
          value={maxPrice}
          aria-valuetext={`Up to $${maxPrice}`}
          onChange={(event) => onMaxPriceChange(Number(event.currentTarget.value))}
          onPointerUp={onPriceChangeComplete}
          onKeyUp={(event) => {
            if (event.key === "Enter") onPriceChangeComplete();
          }}
          className="mt-4 w-full accent-blue-700"
        />
        <div className="mt-1 flex justify-between text-xs text-slate-500">
          <span>$0</span>
          <span aria-live="polite">Up to ${maxPrice}</span>
        </div>
      </fieldset>
    </aside>
  );
}
