import type { Product } from "@/lib/types";

export const TONES: Record<Product["tone"], { tile: string; text: string; muted: string; dark: boolean }> = {
  purple: { tile: "bg-electric", text: "text-white", muted: "text-white/80", dark: true },
  lime: { tile: "bg-neon", text: "text-midnight", muted: "text-midnight/75", dark: false },
  black: { tile: "bg-midnight", text: "text-white", muted: "text-white/75", dark: true },
  white: { tile: "bg-white", text: "text-midnight", muted: "text-midnight/75", dark: false },
};
