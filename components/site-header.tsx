import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-4 px-4 py-4 sm:px-6 lg:flex-nowrap lg:px-8">
        <Link
          href="/"
          className="order-1 shrink-0 text-xl font-bold tracking-tight text-blue-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
        >
          Whatbytes
        </Link>

        <div className="order-3 flex w-full items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-500 lg:order-2 lg:max-w-xl lg:flex-1">
          <svg
            aria-hidden="true"
            className="size-5 shrink-0"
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
          <span>Search products</span>
        </div>

        <div className="order-2 ml-auto flex shrink-0 items-center gap-4 text-sm font-medium text-slate-700 lg:order-3">
          <div className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="grid size-10 place-items-center rounded-full bg-blue-50 text-blue-800"
            >
              <svg
                className="size-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="8" r="3.2" />
                <path d="M5 20a7 7 0 0 1 14 0" />
              </svg>
            </span>
            <span className="hidden sm:inline">Account</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="relative" aria-hidden="true">
              <svg
                className="size-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3.5 4.5h2l2.2 10.1a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.6L21 8H6.2" />
                <circle cx="10" cy="20" r="1" />
                <circle cx="18" cy="20" r="1" />
              </svg>
              <span className="absolute -right-1 -top-1 grid size-5 place-items-center rounded-full bg-blue-700 text-[10px] font-semibold text-white ring-2 ring-white">
                0
              </span>
            </span>
            <span aria-hidden="true">Cart</span>
            <span className="sr-only">Cart, 0 items</span>
          </div>
        </div>
      </div>
    </header>
  );
}
