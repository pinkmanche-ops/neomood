import { NextResponse } from "next/server";
import type Stripe from "stripe";
import { SITE, isLive } from "@/config/site";
import { findDiscount } from "@/config/discounts";
import { resolveLine } from "@/lib/catalog";
import { computeTotals } from "@/lib/pricing";
import { getStripe, siteOrigin } from "@/lib/stripe";
import { stripeStatus } from "@/lib/integrations";
import { rateLimited } from "@/lib/rate-limit";

const fail = (error: string, status: number) => NextResponse.json({ error }, { status });

export async function POST(req: Request) {
  // 1. Pre-launch lock — enforced on the server, not just hidden in the UI.
  if (!isLive()) return fail("Purchases open at launch. Join early access to hear first!", 403);
  if (rateLimited(req, "checkout", 10)) return fail("Too many attempts. Please wait a minute.", 429);

  const stripe = getStripe();
  if (!stripe) {
    return fail(
      stripeStatus() === "live-blocked"
        ? "Checkout is locked to Stripe test mode. Set ALLOW_LIVE_STRIPE=true to use live keys."
        : "Checkout isn't connected yet (missing STRIPE_SECRET_KEY).",
      503,
    );
  }

  // 2. Validate input. Prices come from the catalog — never from the browser.
  const body = (await req.json().catch(() => null)) as { lines?: unknown; discountCode?: unknown } | null;
  if (!body || !Array.isArray(body.lines) || body.lines.length === 0 || body.lines.length > 50) {
    return fail("Your cart is empty.", 400);
  }

  const merged = new Map<string, { productSlug: string; variantId: string; quantity: number }>();
  for (const raw of body.lines as Record<string, unknown>[]) {
    const productSlug = String(raw?.productSlug ?? "");
    const variantId = String(raw?.variantId ?? "");
    const quantity = Number(raw?.quantity);
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 99) return fail("Invalid quantity.", 400);
    const key = `${productSlug}:${variantId}`;
    const prev = merged.get(key);
    merged.set(key, { productSlug, variantId, quantity: (prev?.quantity ?? 0) + quantity });
  }

  // 3. Inventory check
  const resolved = [];
  for (const line of merged.values()) {
    const r = resolveLine(line.productSlug, line.variantId);
    if (!r || r.product.status !== "active") return fail("An item in your cart is no longer available.", 409);
    if (r.variant.stock < line.quantity) {
      return fail(
        r.variant.stock === 0
          ? `${r.product.name} (${r.variant.name}) just sold out.`
          : `Only ${r.variant.stock} of ${r.product.name} (${r.variant.name}) left.`,
        409,
      );
    }
    resolved.push({ ...line, ...r });
  }

  // 4. Discounts & shipping (same maths as the cart)
  const code = typeof body.discountCode === "string" ? body.discountCode : "";
  const discount = code ? findDiscount(code) : null;
  if (code && !discount) return fail("That discount code isn't valid any more. Remove it and try again.", 400);
  const subtotal = resolved.reduce((s, l) => s + l.unitPrice * l.quantity, 0);
  const totals = computeTotals(subtotal, discount);

  const origin = siteOrigin(req);
  const currency = SITE.currency;
  const canShowImages = origin.startsWith("https://");

  try {
    let discounts: Stripe.Checkout.SessionCreateParams.Discount[] | undefined;
    if (totals.discountTotal > 0 && discount) {
      // One-off coupon for exactly the amount the cart showed.
      const coupon = await stripe.coupons.create({
        amount_off: totals.discountTotal,
        currency,
        duration: "once",
        max_redemptions: 1,
        name: discount.code,
        redeem_by: Math.floor(Date.now() / 1000) + 60 * 60 * 2,
      });
      discounts = [{ coupon: coupon.id }];
    }

    const { minDays, maxDays } = SITE.shipping.deliveryEstimate;
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: resolved.map((l) => ({
        quantity: l.quantity,
        price_data: {
          currency,
          unit_amount: l.unitPrice,
          product_data: {
            name: `${l.product.name} — ${l.variant.name}`,
            metadata: { productSlug: l.productSlug, variantId: l.variantId },
            ...(canShowImages && l.variant.images[0].startsWith("/") && !l.variant.images[0].endsWith(".svg")
              ? { images: [new URL(l.variant.images[0], origin).toString()] }
              : {}),
          },
        },
      })),
      discounts,
      shipping_address_collection: { allowed_countries: [...SITE.shipping.allowedCountries] },
      shipping_options: [
        {
          shipping_rate_data: {
            type: "fixed_amount",
            fixed_amount: { amount: totals.shipping, currency },
            display_name: totals.shipping === 0 ? "Free shipping" : "Standard shipping",
            delivery_estimate: {
              minimum: { unit: "business_day", value: minDays },
              maximum: { unit: "business_day", value: maxDays },
            },
          },
        },
      ],
      metadata: {
        items: resolved.map((l) => `${l.productSlug}:${l.variantId}:${l.quantity}`).join(",").slice(0, 500),
        discount_code: discount?.code ?? "",
      },
      success_url: `${origin}/order/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/cart?canceled=1`,
    });

    if (!session.url) return fail("Stripe did not return a checkout URL.", 502);
    return NextResponse.json({ url: session.url });
  } catch (err) {
    console.error("[checkout] stripe error", err);
    return fail("Couldn't start checkout. Please try again.", 502);
  }
}
