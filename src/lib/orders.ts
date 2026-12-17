import "server-only";

export interface OrderRecord {
  sessionId: string;
  email: string | null;
  amountTotal: number | null;
  currency: string | null;
  items: { productSlug: string; variantId: string; quantity: number }[];
  discountCode?: string;
}

export function parseItemsMetadata(raw: string | undefined) {
  if (!raw) return [];
  return raw.split(",").flatMap((part) => {
    const [productSlug, variantId, q] = part.split(":");
    const quantity = Number(q);
    return productSlug && variantId && quantity > 0 ? [{ productSlug, variantId, quantity }] : [];
  });
}

/**
 * PLACEHOLDER — called by the Stripe webhook after a successful payment.
 * Right now it only logs the order (visible in Vercel → Logs). Stripe itself keeps
 * the full order record in your Dashboard → Payments.
 *
 * To decrement stock automatically, connect a database (Vercel Postgres, Supabase,
 * Upstash Redis…) and subtract each item's quantity here, then read stock from
 * that database in src/lib/catalog.ts instead of products.ts.
 */
export async function recordOrder(order: OrderRecord) {
  console.info("[order] paid", JSON.stringify(order));
}
