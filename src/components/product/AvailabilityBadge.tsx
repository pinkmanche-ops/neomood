import { availability } from "@/lib/catalog";
import type { Product, ProductVariant } from "@/lib/types";
import { cn } from "@/lib/cn";

export function AvailabilityBadge({ product, variant, className }: { product: Product; variant?: ProductVariant; className?: string }) {
  const a = availability(product, variant);
  const map = {
    prelaunch: { text: "Coming soon", cls: "bg-white text-midnight" },
    upcoming: { text: "Coming soon", cls: "bg-white text-midnight" },
    "sold-out": { text: "Sold out", cls: "bg-midnight text-white" },
    low: { text: variant ? `Only ${variant.stock} left` : "Almost gone", cls: "bg-neon text-midnight" },
    "in-stock": { text: "In stock", cls: "bg-white text-midnight" },
  }[a];
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full border-2 border-midnight px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wide", map.cls, className)}>
      <span
        aria-hidden
        className={cn(
          "size-1.5 rounded-full",
          a === "in-stock" ? "bg-green-600" : a === "low" ? "bg-electric animate-pulse" : a === "sold-out" ? "bg-red-500" : "bg-electric",
        )}
      />
      {map.text}
    </span>
  );
}
