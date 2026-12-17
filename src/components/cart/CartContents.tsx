"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "@/components/cart/CartProvider";
import { CheckoutButton } from "@/components/cart/CheckoutButton";
import { DiscountForm } from "@/components/cart/DiscountForm";
import { QuantitySelector } from "@/components/product/QuantitySelector";
import { LinkButton } from "@/components/ui/Button";
import { SITE, isLive } from "@/config/site";
import { formatMoney } from "@/lib/money";

export function CartContents({ onNavigate }: { onNavigate?: () => void }) {
  const { lines, totals, hydrated, setQuantity, remove, discount } = useCart();
  const live = isLive();

  if (!hydrated) return <div className="flex-1 p-6" aria-busy="true" />;

  if (lines.length === 0) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
        <div className="grid size-20 place-items-center rounded-full border-2 border-midnight bg-neon">
          <ShoppingBag className="size-8" strokeWidth={2.5} />
        </div>
        <p className="font-display text-xl font-black uppercase">Your cart is empty</p>
        <p className="max-w-60 text-sm text-midnight/80">
          {live ? "The gang is waiting." : "Purchases open at launch. Join early access to get first dibs."}
        </p>
        <LinkButton href={live ? "/shop" : "/#early-access"} variant="electric" onClick={onNavigate}>
          {live ? "Shop the drop" : "Get early access"}
        </LinkButton>
      </div>
    );
  }

  const freeAt = SITE.shipping.freeShippingThreshold;
  const toFree = freeAt !== null ? freeAt - (totals.subtotal - totals.discountTotal) : null;

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      {toFree !== null && (
        <div className="border-b-2 border-midnight bg-white px-5 py-3 text-sm">
          {toFree > 0 ? (
            <>You&apos;re <strong>{formatMoney(toFree)}</strong> away from free shipping.</>
          ) : (
            <strong>Free shipping unlocked ✦</strong>
          )}
          <div className="mt-2 h-2 overflow-hidden rounded-full border border-midnight bg-cream" aria-hidden>
            <motion.div
              className="h-full bg-electric"
              animate={{ width: `${Math.min(100, ((freeAt! - Math.max(0, toFree)) / freeAt!) * 100)}%` }}
            />
          </div>
        </div>
      )}

      <ul className="flex-1 space-y-3 overflow-y-auto p-5" aria-label="Cart items">
        <AnimatePresence initial={false}>
          {lines.map((line) => (
            <motion.li
              key={`${line.productSlug}-${line.variantId}`}
              layout
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30, height: 0 }}
              className="flex gap-3 rounded-2xl border-2 border-midnight bg-white p-3"
            >
              <Link href={`/products/${line.productSlug}`} onClick={onNavigate} className="relative size-20 shrink-0 overflow-hidden rounded-xl bg-cream">
                <Image src={line.image} alt="" fill sizes="80px" className="object-cover" />
              </Link>
              <div className="flex min-w-0 flex-1 flex-col justify-between gap-2">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <Link href={`/products/${line.productSlug}`} onClick={onNavigate} className="block truncate font-display text-sm font-bold hover:text-electric">
                      {line.name}
                    </Link>
                    <p className="text-xs text-midnight/70">{line.variantName}</p>
                  </div>
                  <p className="font-display text-sm font-bold tabular-nums">{formatMoney(line.lineTotal)}</p>
                </div>
                <div className="flex items-center justify-between">
                  <QuantitySelector
                    size="sm"
                    value={line.quantity}
                    max={line.maxQuantity}
                    onChange={(q) => setQuantity(line.productSlug, line.variantId, q)}
                    label={`Quantity for ${line.name}, ${line.variantName}`}
                  />
                  <button
                    type="button"
                    onClick={() => remove(line.productSlug, line.variantId)}
                    className="rounded-full p-2 text-midnight/60 hover:bg-red-50 hover:text-red-700"
                    aria-label={`Remove ${line.name}, ${line.variantName}`}
                  >
                    <Trash2 className="size-4" />
                  </button>
                </div>
              </div>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>

      <div className="space-y-4 border-t-2 border-midnight bg-white p-5">
        <DiscountForm />
        <dl className="space-y-1 text-sm">
          <div className="flex justify-between">
            <dt>Subtotal</dt>
            <dd className="tabular-nums">{formatMoney(totals.subtotal)}</dd>
          </div>
          {totals.discountTotal > 0 && (
            <div className="flex justify-between text-electric">
              <dt>Discount ({discount?.code})</dt>
              <dd className="tabular-nums">−{formatMoney(totals.discountTotal)}</dd>
            </div>
          )}
          <div className="flex justify-between">
            <dt>Shipping</dt>
            <dd className="tabular-nums">{totals.shipping === 0 ? "Free" : formatMoney(totals.shipping)}</dd>
          </div>
          <div className="flex justify-between border-t border-midnight/20 pt-2 font-display text-base font-black">
            <dt>Total</dt>
            <dd className="tabular-nums" data-testid="cart-total">{formatMoney(totals.total)}</dd>
          </div>
          <p className="text-[11px] text-midnight/60">Taxes, if any, are calculated at checkout.</p>
        </dl>
        <CheckoutButton />
      </div>
    </div>
  );
}
