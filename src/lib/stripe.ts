import "server-only";
import Stripe from "stripe";
import { stripeStatus } from "@/lib/integrations";

let client: Stripe | null = null;

/** Returns a Stripe client, or null when not configured / when a live key is used without permission. */
export function getStripe(): Stripe | null {
  const status = stripeStatus();
  if (status !== "test" && status !== "live") return null;
  client ??= new Stripe(process.env.STRIPE_SECRET_KEY!, { appInfo: { name: "neomood-store" } });
  return client;
}

export function siteOrigin(req: Request) {
  const env = process.env.NEXT_PUBLIC_SITE_URL;
  if (env) return env.replace(/\/$/, "");
  return new URL(req.url).origin;
}
