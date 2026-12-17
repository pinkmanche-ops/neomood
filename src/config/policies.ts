import { SITE } from "@/config/site";
import { formatMoney } from "@/lib/money";

/**
 * TEMPLATE POLICY TEXT — not legal advice. Replace with your own policies
 * (Shopify's free policy generators or a lawyer are good starting points).
 * NEOMOOD sells to kids: privacy rules like COPPA (US) apply to under-13s.
 */
export function getPolicies(): Record<string, { title: string; body: string[] }> {
  const s = SITE.shipping;
  return {
    shipping: {
      title: "Shipping",
      body: [
        `We ship to: ${s.allowedCountries.join(", ")}.`,
        `Standard shipping is ${formatMoney(s.flatRate)}${s.freeShippingThreshold !== null ? `, free on orders of ${formatMoney(s.freeShippingThreshold)} or more (after discounts)` : ""}.`,
        `${s.processingTime} Delivery typically takes ${s.deliveryEstimate.minDays}–${s.deliveryEstimate.maxDays} business days after dispatch.`,
        `Questions about an order? Email ${SITE.contactEmail}.`,
      ],
    },
    returns: {
      title: "Returns",
      body: [SITE.returns.summary, `To start a return, email ${SITE.contactEmail} with your order reference.`],
    },
    privacy: {
      title: "Privacy",
      body: [
        "We collect the information you give us (like your email address when you join the list) and the details needed to fulfil orders.",
        "Payments are processed by Stripe; we never receive your full card number.",
        "We don't sell your personal information. You can unsubscribe from emails at any time.",
        "Under 13? Please ask a parent or guardian to sign up for you.",
        `Contact ${SITE.contactEmail} to access or delete your data.`,
      ],
    },
    terms: {
      title: "Terms",
      body: [
        "By using this site you agree to these terms.",
        "Prices and availability can change without notice. We may cancel orders affected by pricing errors or stock problems and will refund you in full.",
        "All NEOMOOD names, characters and artwork belong to NEOMOOD.",
      ],
    },
  };
}
