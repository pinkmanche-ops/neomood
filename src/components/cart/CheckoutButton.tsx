"use client";

import { useState } from "react";
import { Lock, LoaderCircle } from "lucide-react";
import { useCart } from "@/components/cart/CartProvider";
import { useIntegrations } from "@/components/IntegrationContext";
import { Button } from "@/components/ui/Button";
import { isLive } from "@/config/site";
import { IS_STATIC_PREVIEW } from "@/lib/preview";

export function CheckoutButton() {
  const { lines, discount } = useCart();
  const { checkoutReady, stripe } = useIntegrations();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const live = isLive();

  async function checkout() {
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lines: lines.map(({ productSlug, variantId, quantity }) => ({ productSlug, variantId, quantity })),
          discountCode: discount?.code,
        }),
      });
      const data = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !data.url) throw new Error(data.error ?? "Checkout failed. Please try again.");
      window.location.assign(data.url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Checkout failed.");
      setBusy(false);
    }
  }

  const disabled = !live || !checkoutReady || busy || lines.length === 0;

  return (
    <div className="space-y-2">
      <Button variant="neon" size="lg" className="w-full" onClick={checkout} disabled={disabled} data-testid="checkout-button">
        {busy ? <LoaderCircle className="size-5 animate-spin" /> : <Lock className="size-4" strokeWidth={3} />}
        {live ? (busy ? "Opening checkout…" : "Checkout") : "Checkout opens at launch"}
      </Button>
      {live && IS_STATIC_PREVIEW && (
        <p className="rounded-lg bg-yellow-100 px-3 py-2 text-xs text-midnight">
          <strong>Preview:</strong> checkout needs the full site (deployed with Stripe). Everything else here works.
        </p>
      )}
      {live && !checkoutReady && !IS_STATIC_PREVIEW && (
        <p className="rounded-lg bg-yellow-100 px-3 py-2 text-xs text-midnight">
          <strong>Placeholder:</strong> checkout isn&apos;t connected yet
          {stripe === "live-blocked" ? " (live Stripe key refused — test mode only)." : " (no Stripe key)."}
        </p>
      )}
      {live && stripe === "test" && (
        <p className="text-center text-[11px] text-midnight/60">Stripe test mode: use card 4242 4242 4242 4242</p>
      )}
      {error && <p role="alert" className="text-center text-sm font-semibold text-red-700">{error}</p>}
    </div>
  );
}
