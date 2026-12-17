"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useState } from "react";
import { resolveLine } from "@/lib/catalog";
import { computeTotals } from "@/lib/pricing";
import type { AppliedDiscount, CartLine } from "@/lib/types";

const STORAGE_KEY = "neomood-cart-v1";

interface CartState {
  lines: CartLine[];
  discount: AppliedDiscount | null;
}

type Action =
  | { type: "hydrate"; state: CartState }
  | { type: "add"; line: CartLine }
  | { type: "set"; productSlug: string; variantId: string; quantity: number }
  | { type: "remove"; productSlug: string; variantId: string }
  | { type: "discount"; discount: AppliedDiscount | null }
  | { type: "clear" };

const sameLine = (a: CartLine, slug: string, variantId: string) =>
  a.productSlug === slug && a.variantId === variantId;

/** Keep quantities between 1 and available stock; drop lines no longer in the catalog. */
function sanitize(lines: CartLine[]): CartLine[] {
  return lines.flatMap((l) => {
    const r = resolveLine(l.productSlug, l.variantId);
    if (!r || r.variant.stock <= 0) return [];
    const quantity = Math.min(Math.max(1, Math.floor(l.quantity)), r.variant.stock);
    return [{ ...l, quantity }];
  });
}

function reducer(state: CartState, action: Action): CartState {
  switch (action.type) {
    case "hydrate":
      return action.state;
    case "add": {
      const { productSlug, variantId, quantity } = action.line;
      const existing = state.lines.find((l) => sameLine(l, productSlug, variantId));
      const lines = existing
        ? state.lines.map((l) =>
            sameLine(l, productSlug, variantId) ? { ...l, quantity: l.quantity + quantity } : l,
          )
        : [...state.lines, action.line];
      return { ...state, lines: sanitize(lines) };
    }
    case "set":
      return {
        ...state,
        lines: sanitize(
          state.lines.map((l) =>
            sameLine(l, action.productSlug, action.variantId) ? { ...l, quantity: action.quantity } : l,
          ),
        ),
      };
    case "remove":
      return {
        ...state,
        lines: state.lines.filter((l) => !sameLine(l, action.productSlug, action.variantId)),
      };
    case "discount":
      return { ...state, discount: action.discount };
    case "clear":
      return { lines: [], discount: null };
  }
}

export interface DetailedLine extends CartLine {
  name: string;
  variantName: string;
  image: string;
  unitPrice: number;
  lineTotal: number;
  maxQuantity: number;
}

interface CartContextValue {
  hydrated: boolean;
  lines: DetailedLine[];
  count: number;
  discount: AppliedDiscount | null;
  totals: ReturnType<typeof computeTotals>;
  isOpen: boolean;
  open: () => void;
  close: () => void;
  add: (productSlug: string, variantId: string, quantity: number) => void;
  setQuantity: (productSlug: string, variantId: string, quantity: number) => void;
  remove: (productSlug: string, variantId: string) => void;
  setDiscount: (d: AppliedDiscount | null) => void;
  clear: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, { lines: [], discount: null });
  const [hydrated, setHydrated] = useState(false);
  const [isOpen, setOpen] = useState(false);

  // Load from localStorage once on the client
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<CartState>;
        dispatch({
          type: "hydrate",
          state: {
            lines: sanitize(Array.isArray(parsed.lines) ? parsed.lines : []),
            discount: parsed.discount ?? null,
          },
        });
      }
    } catch {
      /* corrupted storage — start fresh */
    }
    setHydrated(true);
  }, []);

  // Persist on change (after hydration so we never overwrite with an empty cart)
  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* storage full / private mode */
    }
  }, [state, hydrated]);

  // Sync between tabs
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key !== STORAGE_KEY) return;
      try {
        const parsed = e.newValue ? (JSON.parse(e.newValue) as CartState) : { lines: [], discount: null };
        dispatch({ type: "hydrate", state: { lines: sanitize(parsed.lines ?? []), discount: parsed.discount ?? null } });
      } catch {}
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const lines = useMemo<DetailedLine[]>(
    () =>
      state.lines.flatMap((l) => {
        const r = resolveLine(l.productSlug, l.variantId);
        if (!r) return [];
        return [
          {
            ...l,
            name: r.product.name,
            variantName: r.variant.name,
            image: r.variant.images[0],
            unitPrice: r.unitPrice,
            lineTotal: r.unitPrice * l.quantity,
            maxQuantity: r.variant.stock,
          },
        ];
      }),
    [state.lines],
  );

  const subtotal = lines.reduce((s, l) => s + l.lineTotal, 0);
  const totals = computeTotals(subtotal, state.discount);
  const count = lines.reduce((s, l) => s + l.quantity, 0);

  const add = useCallback((productSlug: string, variantId: string, quantity: number) => {
    dispatch({ type: "add", line: { productSlug, variantId, quantity } });
    setOpen(true);
  }, []);

  const value: CartContextValue = {
    hydrated,
    lines,
    count,
    discount: state.discount,
    totals,
    isOpen,
    open: () => setOpen(true),
    close: () => setOpen(false),
    add,
    setQuantity: (productSlug, variantId, quantity) =>
      dispatch({ type: "set", productSlug, variantId, quantity }),
    remove: (productSlug, variantId) => dispatch({ type: "remove", productSlug, variantId }),
    setDiscount: (discount) => dispatch({ type: "discount", discount }),
    clear: () => dispatch({ type: "clear" }),
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}
