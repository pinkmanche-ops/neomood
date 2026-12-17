import "server-only";
import type { AppliedDiscount } from "@/lib/types";

/**
 * DISCOUNT CODES — server-only, so codes are never shipped to the browser.
 * Codes are case-insensitive. Remove the examples before launch.
 *
 *  kind "percent": value = 1–100
 *  kind "fixed":   value in cents (500 = $5 off)
 *  expiresAt:      optional ISO date
 */
type DiscountRule = Omit<AppliedDiscount, "code"> & { active: boolean; expiresAt?: string };

export const DISCOUNT_CODES: Record<string, DiscountRule> = {
  SQUEEZE10: { kind: "percent", value: 10, label: "10% off", active: true },
  EARLYGANG: { kind: "fixed", value: 500, minSubtotal: 2500, label: "$5 off orders $25+", active: true },
};

export function findDiscount(input: string): AppliedDiscount | null {
  const code = input.trim().toUpperCase();
  const rule = DISCOUNT_CODES[code];
  if (!rule || !rule.active) return null;
  if (rule.expiresAt && Date.now() > Date.parse(rule.expiresAt)) return null;
  const { active: _a, expiresAt: _e, ...rest } = rule;
  return { code, ...rest };
}
