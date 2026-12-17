"use client";

import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/cn";

export function QuantitySelector({
  value,
  onChange,
  min = 1,
  max,
  label = "Quantity",
  size = "md",
  disabled,
}: {
  value: number;
  onChange: (n: number) => void;
  min?: number;
  max: number;
  label?: string;
  size?: "sm" | "md";
  disabled?: boolean;
}) {
  const btn = cn(
    "grid place-items-center rounded-full transition-colors hover:bg-midnight hover:text-neon disabled:pointer-events-none disabled:opacity-30",
    size === "sm" ? "size-8" : "size-11",
  );
  return (
    <div
      role="group"
      aria-label={label}
      className={cn(
        "inline-flex items-center rounded-full border-2 border-midnight bg-white",
        size === "sm" ? "p-0.5" : "p-1",
      )}
    >
      <button type="button" className={btn} onClick={() => onChange(value - 1)} disabled={disabled || value <= min} aria-label="Decrease quantity">
        <Minus className={size === "sm" ? "size-3.5" : "size-4"} strokeWidth={3} />
      </button>
      <output aria-live="polite" aria-label={label} className={cn("text-center font-display font-bold tabular-nums", size === "sm" ? "w-7 text-sm" : "w-10")}>
        {value}
      </output>
      <button type="button" className={btn} onClick={() => onChange(value + 1)} disabled={disabled || value >= max} aria-label="Increase quantity">
        <Plus className={size === "sm" ? "size-3.5" : "size-4"} strokeWidth={3} />
      </button>
    </div>
  );
}
