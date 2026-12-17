import type { Metadata } from "next";
import { Check } from "lucide-react";
import { getStripe } from "@/lib/stripe";
import { formatMoney } from "@/lib/money";
import { LinkButton } from "@/components/ui/Button";
import { ClearCartOnMount } from "@/components/cart/ClearCartOnMount";
import { SITE } from "@/config/site";

export const metadata: Metadata = { title: "Order confirmed", robots: { index: false } };
export const dynamic = "force-dynamic";

async function loadSession(id: string | undefined) {
  const stripe = getStripe();
  if (!stripe || !id || !/^cs_(test|live)_[A-Za-z0-9]+$/.test(id)) return null;
  try {
    return await stripe.checkout.sessions.retrieve(id, { expand: ["line_items"] });
  } catch {
    return null;
  }
}

export default async function SuccessPage({ searchParams }: { searchParams: Promise<{ session_id?: string }> }) {
  const { session_id } = await searchParams;
  const session = await loadSession(session_id);

  if (!session || session.payment_status === "unpaid") {
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <h1 className="font-display text-3xl font-black uppercase">We couldn&apos;t find that order</h1>
        <p className="mt-3 text-midnight/80">
          If you were charged, check your email for a Stripe receipt or contact{" "}
          <a className="font-bold text-electric underline" href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a>.
        </p>
        <LinkButton href="/" variant="electric" className="mt-8">Back home</LinkButton>
      </div>
    );
  }

  const ref = session.id.slice(-8).toUpperCase();
  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:py-24">
      <ClearCartOnMount />
      <div className="rounded-[32px] border-2 border-midnight bg-white p-8 shadow-hard-lg sm:p-10">
        <div className="grid size-16 place-items-center rounded-full border-2 border-midnight bg-neon">
          <Check className="size-8" strokeWidth={3.5} />
        </div>
        <h1 className="font-display-tight mt-6 text-4xl font-black uppercase sm:text-5xl">
          Order <span className="text-electric">confirmed!</span>
        </h1>
        <p className="mt-3 text-midnight/80">
          Thanks{session.customer_details?.name ? `, ${session.customer_details.name.split(" ")[0]}` : ""}! A receipt is on its way to{" "}
          <strong>{session.customer_details?.email}</strong>.
        </p>
        <p className="mt-1 text-sm text-midnight/70">Order reference: <strong className="font-mono">{ref}</strong></p>

        <ul className="mt-8 divide-y-2 divide-dashed divide-midnight/20 border-y-2 border-midnight">
          {session.line_items?.data.map((li) => (
            <li key={li.id} className="flex justify-between gap-4 py-3">
              <span>{li.description} <span className="text-midnight/60">× {li.quantity}</span></span>
              <span className="tabular-nums">{formatMoney(li.amount_subtotal)}</span>
            </li>
          ))}
        </ul>
        <dl className="mt-4 space-y-1 text-sm">
          {!!session.total_details?.amount_discount && (
            <div className="flex justify-between text-electric"><dt>Discount</dt><dd>−{formatMoney(session.total_details.amount_discount)}</dd></div>
          )}
          <div className="flex justify-between"><dt>Shipping</dt><dd>{session.total_details?.amount_shipping ? formatMoney(session.total_details.amount_shipping) : "Free"}</dd></div>
          {!!session.total_details?.amount_tax && (
            <div className="flex justify-between"><dt>Tax</dt><dd>{formatMoney(session.total_details.amount_tax)}</dd></div>
          )}
          <div className="flex justify-between pt-2 font-display text-lg font-black"><dt>Total</dt><dd>{formatMoney(session.amount_total ?? 0)}</dd></div>
        </dl>
        {session.livemode === false && (
          <p className="mt-6 rounded-lg bg-yellow-100 px-3 py-2 text-xs">Stripe <strong>test mode</strong> — no real payment was taken.</p>
        )}
        <div className="mt-8 flex flex-wrap gap-3">
          <LinkButton href="/shop" variant="electric">Keep shopping</LinkButton>
          <LinkButton href="/" variant="light">Home</LinkButton>
        </div>
      </div>
    </div>
  );
}
