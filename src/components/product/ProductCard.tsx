"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "@/lib/types";
import { formatMoney } from "@/lib/money";
import { Sticker } from "@/components/ui/Sticker";
import { AvailabilityBadge } from "@/components/product/AvailabilityBadge";
import { TONES } from "@/components/product/tones";
import { cn } from "@/lib/cn";
import { availability } from "@/lib/catalog";
import { SoldOutStamp } from "@/components/product/SoldOutStamp";

export function ProductCard({ product, index = 0, priority = false }: { product: Product; index?: number; priority?: boolean }) {
  const tone = TONES[product.tone];
  const main = product.variants[0].images[0];
  const alt = product.variants[0].images[1];
  const minPrice = Math.min(...product.variants.map((v) => v.price ?? product.price));
  const tilt = index % 2 === 0 ? -1.5 : 1.5;
  const photo = product.imageStyle !== "cutout";
  const soldOut = availability(product) === "sold-out";
  const sizes = "(min-width: 1024px) 25vw, (min-width: 640px) 45vw, 90vw";

  return (
    <motion.article
      initial="rest"
      animate="rest"
      whileHover="hover"
      whileTap="tap"
      variants={{ rest: { rotate: 0, y: 0 }, hover: { rotate: tilt, y: -6 } }}
      transition={{ type: "spring", stiffness: 300, damping: 18 }}
      className="group relative"
      data-testid="product-card"
    >
      <Link
        href={`/products/${product.slug}`}
        className="block rounded-[28px] border-2 border-midnight bg-white shadow-hard transition-shadow duration-200 group-hover:shadow-hard-lg"
      >
        <div className={cn("relative aspect-[4/5] overflow-hidden rounded-t-[26px] border-b-2 border-midnight", tone.tile)}>
          {/* dotted texture (cut-outs only) */}
          {!photo && <div
            aria-hidden
            className={cn("absolute inset-0 opacity-20", tone.dark ? "text-white" : "text-midnight")}
            style={{ backgroundImage: "radial-gradient(currentColor 1.5px, transparent 1.5px)", backgroundSize: "18px 18px" }}
          />}
          {product.badge && (
            <Sticker className="absolute left-4 top-4 z-10" tone={tone.dark ? "neon" : "dark"} rotate={-8}>
              {product.badge}
            </Sticker>
          )}
          <motion.div
            className={cn("absolute origin-bottom", photo ? "inset-0" : "inset-[8%]")}
            variants={
              photo
                ? { rest: { scale: 1 }, hover: { scale: 1.06 }, tap: { scale: 1.02 } }
                : { rest: { scaleX: 1, scaleY: 1 }, hover: { scaleX: 1.06, scaleY: 0.94 }, tap: { scaleX: 1.18, scaleY: 0.78 } }
            }
            transition={{ type: "spring", stiffness: photo ? 200 : 500, damping: photo ? 24 : 12 }}
          >
            <Image
              src={main}
              alt={`${product.name} — ${product.variants[0].name}`}
              fill
              priority={priority}
              sizes={sizes}
              className={cn(
                "transition-opacity duration-300",
                photo ? "object-cover" : "object-contain drop-shadow-[0_12px_0_rgba(21,21,21,0.15)]",
                alt && !soldOut && "group-hover:opacity-0",
                soldOut && "grayscale",
              )}
            />
            {alt && !soldOut && (
              <Image
                src={alt}
                alt=""
                fill
                sizes={sizes}
                className={cn("opacity-0 transition-opacity duration-300 group-hover:opacity-100", photo ? "object-cover" : "object-contain")}
              />
            )}
          </motion.div>
          {soldOut && <SoldOutStamp />}
          <span
            aria-hidden
            className="absolute bottom-4 right-4 grid size-12 translate-y-3 place-items-center rounded-full border-2 border-midnight bg-neon opacity-0 transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:opacity-100"
          >
            <ArrowUpRight className="size-5" strokeWidth={3} />
          </span>
        </div>
        <div className="space-y-2 p-4 sm:p-5">
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-display text-base font-black uppercase leading-tight tracking-tight sm:text-lg">{product.name}</h3>
            <p className="font-display text-base font-bold tabular-nums">
              {product.variants.some((v) => v.price && v.price !== minPrice) ? "From " : ""}
              {formatMoney(minPrice)}
            </p>
          </div>
          <p className="text-sm text-midnight/75">{product.tagline}</p>
          <div className="flex items-center justify-between pt-1">
            <ul className="flex -space-x-1.5" aria-label={`${product.variants.length} colours`}>
              {product.variants.map((v) => (
                <li key={v.id} title={v.name} className="size-5 rounded-full border-2 border-midnight" style={{ background: v.swatch }}>
                  <span className="sr-only">{v.name}</span>
                </li>
              ))}
            </ul>
            <AvailabilityBadge product={product} />
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
