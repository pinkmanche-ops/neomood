"use client";

import { useState } from "react";
import { Wrench, X } from "lucide-react";
import { useIntegrations } from "@/components/IntegrationContext";
import { getStoreMode } from "@/config/site";

/**
 * Owner-facing status panel: what's real and what's a placeholder.
 * Visible in `next dev`, or in production when NEXT_PUBLIC_SHOW_SETUP_BADGE=true.
 */
export function SetupBadge() {
  const s = useIntegrations();
  const [open, setOpen] = useState(false);
  const mode = getStoreMode();

  const rows: [string, string, "ok" | "warn" | "off"][] = [
    ["Store mode", mode === "live" ? "LIVE — purchases on" : "PRE-LAUNCH — purchases off", mode === "live" ? "ok" : "warn"],
    [
      "Stripe checkout",
      { test: "Connected (test mode)", live: "Connected (LIVE keys)", "live-blocked": "Live key refused — set ALLOW_LIVE_STRIPE", missing: "Not connected — add STRIPE_SECRET_KEY" }[s.stripe],
      s.checkoutReady ? "ok" : "off",
    ],
    ["Stripe webhook", s.webhook ? "Secret set" : "Not set — orders won't be logged", s.webhook ? "ok" : "off"],
    ["Email signup", s.email === "demo" ? "Demo — signups are NOT saved" : `Connected (${s.email})`, s.email === "demo" ? "off" : "ok"],
    ["Inventory", "From products.ts — auto-decrement needs a DB", "warn"],
    ["Product images", "Real photos ✓ · logo ✓", "ok"],
  ];
  const dot = { ok: "bg-neon", warn: "bg-yellow-400", off: "bg-red-500" };

  return (
    <div className="fixed bottom-4 left-4 z-[60] font-sans text-xs">
      {open ? (
        <div role="dialog" aria-label="Setup status" className="w-72 rounded-2xl border-2 border-midnight bg-white p-4 shadow-hard">
          <div className="mb-3 flex items-center justify-between">
            <p className="font-display text-[11px] font-black uppercase">Setup status</p>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close setup status" className="rounded-full p-1 hover:bg-midnight/10">
              <X className="size-4" />
            </button>
          </div>
          <ul className="space-y-2">
            {rows.map(([k, v, state]) => (
              <li key={k} className="flex gap-2">
                <span className={`mt-1 size-2.5 shrink-0 rounded-full ${dot[state]}`} aria-hidden />
                <span>
                  <strong className="block">{k}</strong>
                  {v}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-[10px] text-midnight/60">Only you see this (dev mode). See README → “Going live”.</p>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex items-center gap-1.5 rounded-full border-2 border-midnight bg-white px-3 py-1.5 font-bold shadow-[3px_3px_0_0_#151515]"
        >
          <Wrench className="size-3.5" /> Setup
        </button>
      )}
    </div>
  );
}
