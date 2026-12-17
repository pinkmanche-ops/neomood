import { cn } from "@/lib/cn";

/** Big "SOLD OUT" stamp laid over a product image. Shows automatically when stock is 0. */
export function SoldOutStamp({ className, size = "md" }: { className?: string; size?: "sm" | "md" | "lg" }) {
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 z-10 grid place-items-center bg-white/45", className)}>
      <span
        className={cn(
          "-rotate-12 rounded-2xl border-4 border-midnight bg-midnight font-display font-black uppercase tracking-tight text-neon shadow-[6px_6px_0_#7B2CFF]",
          size === "sm" && "px-3 py-1.5 text-lg",
          size === "md" && "px-5 py-2 text-2xl sm:text-3xl",
          size === "lg" && "px-7 py-3 text-4xl sm:text-5xl",
        )}
      >
        Sold out
      </span>
    </div>
  );
}
