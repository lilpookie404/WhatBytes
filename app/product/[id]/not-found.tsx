import Link from "next/link";

export default function ProductNotFound() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 items-center px-4 py-16 sm:px-6 lg:px-8">
      <section className="w-full rounded-lg border border-slate-200 bg-white p-8 text-center sm:p-12">
        <p className="text-sm font-semibold text-blue-800">Product unavailable</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900">
          We couldn’t find that product.
        </h1>
        <p className="mx-auto mt-3 max-w-md text-slate-600">
          It may have moved. Browse the collection to find another item.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex rounded-md bg-blue-700 px-5 py-3 font-medium text-white hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
        >
          Back to products
        </Link>
      </section>
    </main>
  );
}
