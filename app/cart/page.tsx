import { CartPageContent } from "@/components/cart-page-content";

export default function CartPage() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
        Your cart
      </h1>
      <p className="mt-2 text-slate-600">
        Review your items before you continue shopping.
      </p>
      <CartPageContent />
    </main>
  );
}
