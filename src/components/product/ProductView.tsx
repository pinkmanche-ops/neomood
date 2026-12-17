"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Check, Package, RotateCcw, ShoppingBag, Truck } from "lucide-react";
import type { Product } from "@/lib/types";
import { canPurchase, variantPrice, availability } from "@/lib/catalog";
import { formatMoney } from "@/lib/money";
import { SITE, isLive } from "@/config/site";
import { useCart } from "@/components/cart/CartProvider";
import { Button } from "@/components/ui/Button";
import { Sticker } from "@/components/ui/Sticker";
import { ProductGallery } from "@/components/product/ProductGallery";
import { QuantitySelector } from "@/components/product/QuantitySelector";
import { AvailabilityBadge } from "@/components/product/AvailabilityBadge";
import { EmailSignupForm } from "@/components/forms/EmailSignupForm";
import { TONES } from "@/components/product/tones";
import { cn } from "@/lib/cn";

export function ProductView({ product, collectionName }: { product: Product; collectionName?: string }) {
  const { add, lines, hydrated } = useCart();
  const firstAvailable = product.variants.find((v) => v.stock > 0) ?? product.variants[0];
  const [variantId, setVariantId] = useState(firstAvailable.id);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const variant = product.variants.find((v) => v.id === variantId)!;
  const price = variantPrice(product, variant);
  const inCart = hydrated ? lines.find((l) => l.productSlug === product.slug && l.variantId === variant.id)?.quantity ?? 0 : 0;
  const remaining = Math.max(0, variant.stock - inCart);
  const purchasable = canPurchase(product, variant) && remaining > 0;
  const live = isLive();
  const a = availability(product, variant);
  const images = useMemo(() => variant.images, [variant]);
  const { shipping, returns } = SITE;

  function choose(id: string) {
    setVariantId(id);
    setQty(1);
  }

  function addToCart() {
    add(product.slug, variant.id, Math.min(qty, remaining));
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
    setQty(1);
  }

  return (
    <div className="mx-auto grid max-w-7xl gap-10 px-4 py-8 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-14">
      <ProductGallery images={images} alt={`${product.name}, ${variant.name}`} toneClass={TONES[product.tone].tile} photo={product.imageStyle !== "cutout"} soldOut={a === "sold-out"} />

      <div className="space-y-8">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            {collectionName && <Sticker tone="electric" rotate={-3}>{collectionName}</Sticker>}
            <AvailabilityBadge product={product} variant={variant} />
          </div>
          <h1 className="font-display-tight text-5xl font-black uppercase sm:text-6xl">{product.name}</h1>
          <p className="font-display text-lg font-bold text-electric">{product.tagline}</p>
          <p className="flex items-baseline gap-3 font-display text-3xl font-black tabular-nums" data-testid="product-price">
            {formatMoney(price)}
            {product.compareAtPrice && product.compareAtPrice > price && (
              <s className="text-lg font-bold text-midnight/60">
                <span className="sr-only">Was </span>
                {formatMoney(product.compareAtPrice)}
              </s>
            )}
          </p>
        </div>

        <div className="space-y-4 text-base leading-relaxed text-midnight/85">
          {product.description.map((p, i) => <p key={i}>{p}</p>)}
        </div>

        {product.variants.length > 1 && (
          <fieldset>
            <legend className="mb-3 font-display text-xs font-black uppercase tracking-wider">
              Colour: <span className="text-electric">{variant.name}</span>
            </legend>
            <div className="flex flex-wrap gap-2">
              {product.variants.map((v) => {
                const selected = v.id === variant.id;
                const out = v.stock <= 0;
                return (
                  <label
                    key={v.id}
                    className={cn(
                      "relative flex cursor-pointer items-center gap-2 rounded-full border-2 border-midnight py-1.5 pl-1.5 pr-4 text-sm font-bold transition-all has-[:focus-visible]:outline has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-electric",
                      selected ? "bg-midnight text-white shadow-[3px_3px_0_0_#7B2CFF]" : "bg-white hover:-translate-y-0.5",
                      out && "opacity-60",
                    )}
                  >
                    <input type="radio" name="variant" value={v.id} checked={selected} onChange={() => choose(v.id)} className="sr-only" />
                    <span className="size-7 rounded-full border-2 border-midnight" style={{ background: v.swatch }} aria-hidden />
                    <span className={cn(out && "line-through")}>{v.name}</span>
                    {out && <span className="sr-only">(sold out)</span>}
                  </label>
                );
              })}
            </div>
          </fieldset>
        )}

        {live && product.status === "active" ? (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              <QuantitySelector value={qty} onChange={setQty} max={Math.max(1, remaining)} disabled={!purchasable} />
              <Button
                variant="electric"
                size="lg"
                className="min-w-0 flex-1"
                onClick={addToCart}
                disabled={!purchasable}
                data-testid="add-to-cart"
              >
                {added ? <Check className="size-5" strokeWidth={3} /> : <ShoppingBag className="size-5" strokeWidth={2.5} />}
                {a === "sold-out" ? "Sold out" : remaining === 0 ? "All in your cart" : added ? "Added!" : `Add to cart · ${formatMoney(price * qty)}`}
              </Button>
            </div>
            <p className="text-sm text-midnight/75" aria-live="polite">
              {variant.stock > 0 ? `${variant.stock} available${inCart ? ` · ${inCart} in your cart` : ""}` : "This colour is sold out."}
            </p>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="on-dark space-y-4 rounded-[28px] border-2 border-midnight bg-midnight p-6 text-white shadow-[8px_8px_0_0_#7B2CFF]"
            id="notify"
          >
            <div>
              <p className="font-display text-xl font-black uppercase">
                Dropping soon<span className="text-neon">.</span>
              </p>
              <p className="mt-1 text-sm text-white/80">
                Purchases open at launch. Join early access and we&apos;ll email you before it goes live.
              </p>
            </div>
            <EmailSignupForm source={`product:${product.slug}`} cta="Notify me" />
          </motion.div>
        )}

        {product.details && product.details.length > 0 && (
          <dl className="grid grid-cols-2 gap-3">
            {product.details.map((d) => (
              <div key={d.label} className="rounded-2xl border-2 border-midnight bg-white p-3">
                <dt className="text-[11px] font-extrabold uppercase tracking-wider text-midnight/60">{d.label}</dt>
                <dd className="font-display text-sm font-bold">{d.value}</dd>
              </div>
            ))}
          </dl>
        )}

        <div className="divide-y-2 divide-midnight overflow-hidden rounded-[24px] border-2 border-midnight bg-white">
          <details className="group" open>
            <summary className="flex cursor-pointer list-none items-center gap-3 px-5 py-4 font-display text-sm font-black uppercase [&::-webkit-details-marker]:hidden">
              <Truck className="size-5 text-electric" strokeWidth={2.5} /> Shipping
              <span className="ml-auto transition-transform group-open:rotate-45" aria-hidden>+</span>
            </summary>
            <div className="space-y-1 px-5 pb-5 text-sm text-midnight/85">
              <p>
                {shipping.freeShippingThreshold !== null
                  ? `Free shipping on orders ${formatMoney(shipping.freeShippingThreshold)}+. Otherwise ${formatMoney(shipping.flatRate)} flat rate.`
                  : `${formatMoney(shipping.flatRate)} flat rate.`}
              </p>
              <p>{shipping.processingTime} Delivery usually takes {shipping.deliveryEstimate.minDays}–{shipping.deliveryEstimate.maxDays} business days after that.</p>
              <p>Currently shipping to: {shipping.allowedCountries.join(", ")}.</p>
            </div>
          </details>
          <details className="group">
            <summary className="flex cursor-pointer list-none items-center gap-3 px-5 py-4 font-display text-sm font-black uppercase [&::-webkit-details-marker]:hidden">
              <RotateCcw className="size-5 text-electric" strokeWidth={2.5} /> Returns
              <span className="ml-auto transition-transform group-open:rotate-45" aria-hidden>+</span>
            </summary>
            <p className="px-5 pb-5 text-sm text-midnight/85">{returns.summary}</p>
          </details>
          <details className="group">
            <summary className="flex cursor-pointer list-none items-center gap-3 px-5 py-4 font-display text-sm font-black uppercase [&::-webkit-details-marker]:hidden">
              <Package className="size-5 text-electric" strokeWidth={2.5} /> Secure checkout
              <span className="ml-auto transition-transform group-open:rotate-45" aria-hidden>+</span>
            </summary>
            <p className="px-5 pb-5 text-sm text-midnight/85">Payments are handled by Stripe. We never see or store your card details.</p>
          </details>
        </div>
      </div>
    </div>
  );
}
