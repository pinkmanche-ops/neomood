"use client";

import { useState } from "react";
import { Tag, X } from "lucide-react";
import { useCart } from "@/components/cart/CartProvider";
import type { AppliedDiscount } from "@/lib/types";
import { formatMoney } from "@/lib/money";
import { IS_STATIC_PREVIEW } from "@/lib/preview";

export function DiscountForm() {
  const { discount, setDiscount, totals } = useCart();
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  if (discount) {
    const belowMin = discount.minSubtotal && totals.subtotal < discount.minSubtotal;
    return (
      <div className="flex items-start justify-between gap-2 rounded-xl border-2 border-dashed border-midnight bg-neon/40 px-3 py-2 text-sm">
        <p>
          <Tag className="mr-1 inline size-4" aria-hidden />
          <strong className="font-display text-xs">{discount.code}</strong> · {discount.label}
          {belowMin && (
            <span className="block text-xs text-midnight/70">
              Spend {formatMoney(discount.minSubtotal! - totals.subtotal)} more to unlock.
            </span>
          )}
        </p>
        <button type="button" onClick={() => setDiscount(null)} className="rounded-full p-1 hover:bg-midnight/10" aria-label={`Remove discount ${discount.code}`}>
          <X className="size-4" />
        </button>
      </div>
    );
  }

  async function apply(e: React.FormEvent) {
    e.preventDefault();
    if (!code.trim()) return;
    setError(null);
    if (IS_STATIC_PREVIEW) {
      setError("Preview: discount codes are checked by the server, so they work once the full site is deployed.");
      return;
    }
    setBusy(true);
    try {
      const res = await fetch("/api/discount", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code }),
      });
      const data = (await res.json()) as { discount?: AppliedDiscount; error?: string };
      if (!res.ok || !data.discount) throw new Error(data.error ?? "That code doesn't work.");
      setDiscount(data.discount);
      setCode("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={apply} className="space-y-1" noValidate>
      <div className="flex gap-2">
        <label htmlFor="discount-code" className="sr-only">Discount code</label>
        <input
          id="discount-code"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Discount code"
          autoComplete="off"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? "discount-error" : undefined}
          className="h-11 min-w-0 flex-1 rounded-full border-2 border-midnight bg-white px-4 text-sm uppercase placeholder:normal-case placeholder:text-midnight/60"
        />
        <button type="submit" disabled={busy || !code.trim()} className="h-11 rounded-full border-2 border-midnight bg-midnight px-4 font-display text-xs font-bold uppercase text-white disabled:opacity-40">
          {busy ? "…" : "Apply"}
        </button>
      </div>
      {error && <p id="discount-error" role="alert" className="pl-4 text-xs font-semibold text-red-700">{error}</p>}
    </form>
  );
}
