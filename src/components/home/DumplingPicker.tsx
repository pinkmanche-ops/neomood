"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Plus, ShoppingBag, X } from "lucide-react";
import { getVisibleProducts, variantPrice, LOW_STOCK_THRESHOLD } from "@/lib/catalog";
import { formatMoney } from "@/lib/money";
import { isLive } from "@/config/site";
import { useCart } from "@/components/cart/CartProvider";
import { QuantitySelector } from "@/components/product/QuantitySelector";
import { Button, LinkButton } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { SoldOutStamp } from "@/components/product/SoldOutStamp";

/**
 * "Pick your dumplings": every buyable product colour as a photo tile.
 * Tap to select, set quantities, add everything to the cart at once.
 * Built from src/data/products.ts — new products/colours show up here automatically.
 */
export function DumplingPicker() {
  const { add, lines, hydrated } = useCart();
  const live = isLive();
  const [qty, setQty] = useState<Record<string, number>>({});

  const tiles = useMemo(
    () =>
      getVisibleProducts().flatMap((product) =>
        product.variants.map((variant) => ({
          key: `${product.slug}:${variant.id}`,
          product,
          variant,
          price: variantPrice(product, variant),
          label: product.variants.length > 1 ? `${product.name} — ${variant.name}` : product.name,
        })),
      ),
    [],
  );

  const inCart = (key: string) =>
    hydrated ? lines.find((l) => `${l.productSlug}:${l.variantId}` === key)?.quantity ?? 0 : 0;
  const available = (t: (typeof tiles)[number]) =>
    t.product.status === "active" ? Math.max(0, t.variant.stock - inCart(t.key)) : 0;

  const picked = tiles.filter((t) => (qty[t.key] ?? 0) > 0);
  const count = picked.reduce((s, t) => s + qty[t.key], 0);
  const total = picked.reduce((s, t) => s + qty[t.key] * t.price, 0);

  const set = (key: string, n: number, max: number) =>
    setQty((q) => ({ ...q, [key]: Math.max(0, Math.min(n, max)) }));

  function addAll() {
    for (const t of picked) add(t.product.slug, t.variant.id, Math.min(qty[t.key], available(t)));
    setQty({});
  }

  if (!tiles.length) return null;

  return (
    <section id="pick" aria-labelledby="pick-title" className="scroll-mt-24 border-y-2 border-midnight bg-white">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="mb-10 max-w-2xl space-y-3">
          <p className="font-display text-xs font-black uppercase tracking-widest text-electric">
            {live ? "Build your gang" : "Preview the gang"}
          </p>
          <h2 id="pick-title" className="font-display-tight text-5xl font-black uppercase sm:text-6xl">
            Pick your <span className="text-electric">dumplings</span>
          </h2>
          <p className="text-lg text-midnight/80">
            {live
              ? "Tap the ones you want, set how many, and add them all to your cart in one go."
              : "Purchases open at launch. Here's who's coming."}
          </p>
        </div>

        <ul className={cn("grid gap-5 sm:grid-cols-2", tiles.length >= 7 ? "lg:grid-cols-3 xl:grid-cols-4" : tiles.length >= 3 ? "lg:grid-cols-3" : "lg:max-w-4xl")}>
          {tiles.map((t) => {
            const max = available(t);
            const n = qty[t.key] ?? 0;
            const selected = n > 0;
            const soldOut = live && t.variant.stock <= 0;
            const allInCart = live && !soldOut && max === 0;
            const photo = t.product.imageStyle !== "cutout";
            const canPick = live && max > 0;
            return (
              <li key={t.key}>
                <motion.div
                  layout
                  className={cn(
                    "group relative flex h-full flex-col overflow-hidden rounded-[28px] border-2 border-midnight bg-cream transition-shadow",
                    selected ? "shadow-[8px_8px_0_0_#7B2CFF]" : "shadow-hard",
                  )}
                  animate={{ y: selected ? -4 : 0 }}
                >
                  <button
                    type="button"
                    disabled={!canPick}
                    onClick={() => set(t.key, selected ? 0 : 1, max)}
                    aria-pressed={canPick ? selected : undefined}
                    aria-label={canPick ? `${selected ? "Unselect" : "Select"} ${t.label}` : t.label}
                    className="relative block aspect-square w-full overflow-hidden border-b-2 border-midnight disabled:cursor-default"
                  >
                    <Image
                      src={t.variant.images[0]}
                      alt={t.label}
                      fill
                      sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                      className={cn(
                        "transition duration-500 group-hover:scale-105",
                        photo ? "object-cover" : "object-contain p-8",
                        t.variant.images[1] && "group-hover:opacity-0",
                        soldOut && "grayscale",
                      )}
                    />
                    {t.variant.images[1] && !soldOut && (
                      <Image
                        src={t.variant.images[1]}
                        alt=""
                        fill
                        sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                        className={cn("opacity-0 transition duration-500 group-hover:scale-105 group-hover:opacity-100", photo ? "object-cover" : "object-contain p-8")}
                      />
                    )}
                    {canPick && (
                      <span
                        aria-hidden
                        className={cn(
                          "absolute right-4 top-4 grid size-12 place-items-center rounded-full border-2 border-midnight transition-all",
                          selected ? "scale-110 bg-neon" : "bg-white/90 group-hover:bg-white",
                        )}
                      >
                        {selected ? <Check className="size-6" strokeWidth={3.5} /> : <Plus className="size-6" strokeWidth={3} />}
                      </span>
                    )}
                    {soldOut && <SoldOutStamp />}
                    {!live && (
                      <span className="absolute left-4 top-4 rounded-full border-2 border-midnight bg-midnight px-3 py-1 font-display text-[11px] font-black uppercase text-neon">
                        Coming soon
                      </span>
                    )}
                  </button>

                  <div className="flex flex-1 flex-col gap-3 p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-display text-lg font-black uppercase leading-tight">{t.product.name}</h3>
                        <p className="text-sm text-midnight/70">
                          {t.product.variants.length > 1 ? t.variant.name : t.product.tagline}
                        </p>
                      </div>
                      <p className="font-display text-lg font-black tabular-nums">{formatMoney(t.price)}</p>
                    </div>
                    <div className="mt-auto flex flex-wrap items-center justify-between gap-2">
                      {canPick ? (
                        <QuantitySelector
                          size="sm"
                          min={0}
                          value={n}
                          max={max}
                          onChange={(v) => set(t.key, v, max)}
                          label={`How many ${t.label}`}
                        />
                      ) : (
                        <span className="text-sm font-semibold text-midnight/70">
                          {allInCart ? "All available ones are in your cart" : soldOut ? "Sold out" : "Available at launch"}
                        </span>
                      )}
                      <Link href={`/products/${t.product.slug}`} className="text-sm font-bold underline underline-offset-4 hover:text-electric">
                        Details
                      </Link>
                    </div>
                    {live && t.variant.stock > 0 && t.variant.stock <= LOW_STOCK_THRESHOLD && (
                      <p className="text-xs font-bold text-electric">Only {t.variant.stock} left</p>
                    )}
                  </div>
                </motion.div>
              </li>
            );
          })}
          {(tiles.length < 3 || (tiles.length >= 7 && tiles.length % 4 !== 0)) && (
            <li>
              <Link
                href="/#early-access"
                className="flex h-full min-h-72 flex-col items-center justify-center gap-3 rounded-[28px] border-2 border-dashed border-midnight p-6 text-center transition-colors hover:bg-neon"
              >
                <span className="font-display text-lg font-black uppercase">More dumplings<br />on the way</span>
                <span className="text-sm text-midnight/75">Join the list to hear first.</span>
              </Link>
            </li>
          )}
        </ul>

        {/* Selection bar */}
        <div className="sticky bottom-4 z-30 mt-8">
          <AnimatePresence>
            {live && count > 0 && (
              <motion.div
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 40, opacity: 0 }}
                className="on-dark mx-auto flex max-w-2xl flex-nowrap items-center justify-between gap-2 rounded-full border-2 border-midnight bg-midnight py-1.5 pl-5 pr-1.5 text-white shadow-[6px_6px_0_0_#C1FF00] sm:gap-3 sm:py-2 sm:pl-6 sm:pr-2"
                role="status"
              >
                <p className="whitespace-nowrap font-display text-xs font-black uppercase sm:text-sm">
                  {count}<span className="hidden min-[400px]:inline"> picked</span> · <span className="text-neon tabular-nums">{formatMoney(total)}</span>
                </p>
                <div className="flex shrink-0 items-center gap-1 sm:gap-2">
                  <button type="button" onClick={() => setQty({})} className="grid size-10 sm:size-11 place-items-center rounded-full text-white/80 hover:text-neon" aria-label="Clear selection">
                    <X className="size-5" strokeWidth={3} />
                  </button>
                  <Button variant="neon" onClick={addAll} data-testid="picker-add">
                    <ShoppingBag className="size-4" strokeWidth={2.5} /> Add to cart
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          {!live && (
            <div className="flex justify-center">
              <LinkButton href="/#early-access" variant="electric">Get early access</LinkButton>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
