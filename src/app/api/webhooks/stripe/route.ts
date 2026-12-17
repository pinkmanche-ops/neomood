import { NextResponse } from "next/server";
import { getStripe } from "@/lib/stripe";
import { parseItemsMetadata, recordOrder } from "@/lib/orders";

export async function POST(req: Request) {
  const stripe = getStripe();
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!stripe || !secret) return NextResponse.json({ error: "Webhook not configured" }, { status: 503 });

  const signature = req.headers.get("stripe-signature");
  if (!signature) return NextResponse.json({ error: "Missing signature" }, { status: 400 });

  let event;
  try {
    event = stripe.webhooks.constructEvent(await req.text(), signature, secret);
  } catch (err) {
    console.error("[webhook] bad signature", err);
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  if (event.type === "checkout.session.completed" || event.type === "checkout.session.async_payment_succeeded") {
    const session = event.data.object;
    if (session.payment_status === "paid") {
      await recordOrder({
        sessionId: session.id,
        email: session.customer_details?.email ?? null,
        amountTotal: session.amount_total,
        currency: session.currency,
        items: parseItemsMetadata(session.metadata?.items),
        discountCode: session.metadata?.discount_code || undefined,
      });
    }
  }

  return NextResponse.json({ received: true });
}
