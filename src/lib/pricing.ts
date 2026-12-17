import { SITE } from "@/config/site";
import type { AppliedDiscount } from "@/lib/types";

/** Shared by the cart UI and the checkout API so the numbers always agree. */
export function discountAmount(subtotal: number, discount?: AppliedDiscount | null) {
  if (!discount) return 0;
  if (discount.minSubtotal && subtotal < discount.minSubtotal) return 0;
  const raw =
    discount.kind === "percent"
      ? Math.round((subtotal * Math.min(100, Math.max(0, discount.value))) / 100)
      : discount.value;
  return Math.min(subtotal, Math.max(0, raw));
}

export function shippingFor(discountedSubtotal: number) {
  const { flatRate, freeShippingThreshold } = SITE.shipping;
  if (discountedSubtotal <= 0) return 0;
  if (freeShippingThreshold !== null && discountedSubtotal >= freeShippingThreshold) return 0;
  return flatRate;
}

export function computeTotals(subtotal: number, discount?: AppliedDiscount | null) {
  const discountTotal = discountAmount(subtotal, discount);
  const afterDiscount = subtotal - discountTotal;
  const shipping = shippingFor(afterDiscount);
  return { subtotal, discountTotal, shipping, total: afterDiscount + shipping };
}
