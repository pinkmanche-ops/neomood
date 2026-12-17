import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { CartContents } from "@/components/cart/CartContents";

export const metadata: Metadata = { title: "Cart", robots: { index: false } };

export default async function CartPage({ searchParams }: { searchParams: Promise<{ canceled?: string }> }) {
  const { canceled } = await searchParams;
  return (
    <>
      <PageHeader title="Your cart" />
      <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
        {canceled && (
          <p role="status" className="mb-6 rounded-2xl border-2 border-midnight bg-neon px-4 py-3 text-sm font-semibold">
            Checkout was cancelled — your cart is still here.
          </p>
        )}
        <div className="flex min-h-[420px] flex-col overflow-hidden rounded-[28px] border-2 border-midnight bg-cream shadow-hard">
          <CartContents />
        </div>
      </div>
    </>
  );
}
