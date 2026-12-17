import "server-only";

export type StripeStatus = "test" | "live" | "live-blocked" | "missing";
export type EmailProvider = "klaviyo" | "mailchimp" | "demo";

export function stripeStatus(): StripeStatus {
  const key = process.env.STRIPE_SECRET_KEY ?? "";
  if (!key) return "missing";
  if (key.startsWith("sk_test_") || key.startsWith("rk_test_")) return "test";
  return process.env.ALLOW_LIVE_STRIPE === "true" ? "live" : "live-blocked";
}

export function emailProvider(): EmailProvider {
  if (process.env.KLAVIYO_PRIVATE_API_KEY && process.env.KLAVIYO_LIST_ID) return "klaviyo";
  if (process.env.MAILCHIMP_API_KEY && process.env.MAILCHIMP_AUDIENCE_ID) return "mailchimp";
  return "demo";
}

export interface IntegrationStatus {
  stripe: StripeStatus;
  checkoutReady: boolean;
  webhook: boolean;
  email: EmailProvider;
}

export function integrationStatus(): IntegrationStatus {
  const stripe = stripeStatus();
  return {
    stripe,
    checkoutReady: stripe === "test" || stripe === "live",
    webhook: Boolean(process.env.STRIPE_WEBHOOK_SECRET),
    email: emailProvider(),
  };
}
