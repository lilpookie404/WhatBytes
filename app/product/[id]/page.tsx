import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ProductDetailActions } from "@/components/product-detail-actions";
import { ProductReviews } from "@/components/product-reviews";
import { getProductById } from "@/lib/products";
import { getDemoReviews } from "@/lib/reviews";

async function ProductContent({
  params,
}: {
  params: PageProps<"/product/[id]">["params"];
}) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) notFound();

  return (
    <>
      <div className="mt-6 grid gap-8 lg:grid-cols-2 lg:items-start">
        <div className="relative aspect-square overflow-hidden rounded-lg border border-slate-200 bg-white p-4">
          <Image
            src={product.image}
            alt={product.name}
            fill
            preload
            fetchPriority="high"
            sizes="(max-width: 639px) calc(100vw - 2rem), (max-width: 1023px) calc(100vw - 3rem), 50vw"
            className="object-contain p-4"
          />
        </div>
        <section className="rounded-lg border border-slate-200 bg-white p-6 sm:p-8">
          <p className="inline-flex rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-800">
            {product.category}
          </p>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900">
            {product.name}
          </h1>
          <p className="mt-4 text-2xl font-semibold text-slate-900">
            ${product.price}
          </p>
          <p className="mt-5 leading-7 text-slate-600">{product.description}</p>
          <ProductDetailActions
            productId={product.id}
            productName={product.name}
          />
        </section>
      </div>
      <ProductReviews
        key={product.id}
        productId={product.id}
        productName={product.name}
        demoReviews={getDemoReviews(product.id)}
      />
    </>
  );
}

export default function ProductPage({
  params,
}: PageProps<"/product/[id]">) {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm font-medium text-blue-800 hover:text-blue-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
      >
        <span aria-hidden="true">←</span>
        Back to products
      </Link>
      <Suspense
        fallback={
          <p role="status" className="mt-6 text-sm text-slate-600">
            Loading product…
          </p>
        }
      >
        <ProductContent params={params} />
      </Suspense>
    </main>
  );
}
