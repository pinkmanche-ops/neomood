"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useCart } from "@/components/cart/CartProvider";
import { CartContents } from "@/components/cart/CartContents";

export function CartDrawer() {
  const { isOpen, close, count } = useCart();
  const panelRef = useRef<HTMLDivElement>(null);
  const restoreFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    restoreFocus.current = document.activeElement as HTMLElement;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "Tab" && panelRef.current) {
        // Simple focus trap
        const f = panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      restoreFocus.current?.focus?.();
    };
  }, [isOpen, close]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50">
          <motion.div
            className="absolute inset-0 bg-midnight/60 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            aria-hidden
          />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-title"
            data-testid="cart-drawer"
            className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col border-l-2 border-midnight bg-cream"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 34 }}
          >
            <div className="flex items-center justify-between border-b-2 border-midnight bg-midnight px-5 py-4 text-white">
              <h2 id="cart-title" className="font-display text-lg font-black uppercase">
                Cart <span className="text-neon">({count})</span>
              </h2>
              <button
                type="button"
                autoFocus
                onClick={close}
                className="on-dark grid size-10 place-items-center rounded-full border-2 border-white/30 hover:border-neon hover:text-neon"
                aria-label="Close cart"
              >
                <X className="size-5" strokeWidth={2.5} />
              </button>
            </div>
            <CartContents onNavigate={close} />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
