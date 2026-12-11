const categories = ["Electronics", "Clothing", "Home"];

export function ProductFilters() {
  return (
    <aside
      aria-labelledby="product-filters-heading"
      className="h-fit rounded-lg border border-slate-200 bg-white p-5"
    >
      <h2
        id="product-filters-heading"
        className="text-lg font-semibold tracking-tight text-slate-900"
      >
        Filters
      </h2>

      <fieldset className="mt-5">
        <legend className="text-sm font-semibold text-slate-800">
          Category
        </legend>
        <div className="mt-2 space-y-3">
          {categories.map((category) => (
            <label
              key={category}
              className="flex items-center gap-3 text-sm text-slate-700"
            >
              <input
                type="checkbox"
                disabled
                className="size-4 accent-blue-700 disabled:cursor-default disabled:opacity-100"
              />
              {category}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="mt-6 border-t border-slate-100 pt-5">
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
          max="699"
          value="699"
          disabled
          className="mt-4 w-full accent-blue-700 disabled:cursor-default disabled:opacity-100"
        />
        <div className="mt-1 flex justify-between text-xs text-slate-500">
          <span>$0</span>
          <span>$699</span>
        </div>
      </fieldset>
    </aside>
  );
}
