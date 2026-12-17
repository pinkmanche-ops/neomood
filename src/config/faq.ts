import { SITE, isLive } from "@/config/site";
import { formatMoney } from "@/lib/money";

/** Edit freely. Only add answers you can stand behind (e.g. age grading once your product is tested). */
export function getFaq(): { q: string; a: string }[] {
  const s = SITE.shipping;
  const launch = new Intl.DateTimeFormat(SITE.locale, { dateStyle: "long", timeZone: SITE.drop.timeZone }).format(Date.parse(SITE.drop.launchDate));
  return [
    ...(isLive()
      ? [{ q: "Is the drop live?", a: `Yes! ${SITE.drop.name} is on sale now. Join the list on the homepage to hear about the next drop first.` }]
      : [
          { q: "When does the drop go live?", a: `${SITE.drop.name} is scheduled for ${launch}. Early-access subscribers hear first.` },
          { q: "How do I get early access?", a: "Pop your email into the early-access form on the homepage or any product page. We'll email you before sales open." },
        ]),
    {
      q: "Where do you ship and how much is it?",
      a: `We currently ship to ${s.allowedCountries.join(" and ")}. Shipping is ${formatMoney(s.flatRate)} flat${
        s.freeShippingThreshold !== null ? `, or free on orders ${formatMoney(s.freeShippingThreshold)}+` : ""
      }. ${s.processingTime}`,
    },
    { q: "What's your return policy?", a: SITE.returns.summary },
    { q: "How do discount codes work?", a: "Enter your code in the cart before checkout. One code per order." },
    { q: "Is checkout secure?", a: "Yes. Payments are processed by Stripe — we never see or store your card number." },
    { q: "Can I change or cancel my order?", a: `Email ${SITE.contactEmail} as soon as possible with your order number and we'll do our best before it ships.` },
    { q: "Will there be more characters?", a: "That's the plan. Follow us or join the list to hear about new drops first." },
  ];
}
