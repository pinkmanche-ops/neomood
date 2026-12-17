"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, LoaderCircle } from "lucide-react";
import { cn } from "@/lib/cn";
import { IS_STATIC_PREVIEW } from "@/lib/preview";

type State =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; demo: boolean }
  | { status: "error"; message: string };

export function EmailSignupForm({
  tone = "dark",
  source = "website",
  cta = "Get early access",
}: {
  tone?: "dark" | "light";
  source?: string;
  cta?: string;
}) {
  const id = useId();
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [state, setState] = useState<State>({ status: "idle" });
  const dark = tone === "dark";

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setState({ status: "error", message: "Enter a valid email address." });
      return;
    }
    if (!consent) {
      setState({ status: "error", message: "Please tick the box to confirm." });
      return;
    }
    setState({ status: "loading" });
    if (IS_STATIC_PREVIEW) {
      setTimeout(() => setState({ status: "success", demo: true }), 400);
      return;
    }
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, consent, source, company: form.get("company") }),
      });
      const data = (await res.json()) as { ok?: boolean; mode?: string; error?: string };
      if (!res.ok || !data.ok) throw new Error(data.error ?? "Couldn't sign you up. Try again?");
      setState({ status: "success", demo: data.mode === "demo" });
    } catch (err) {
      setState({ status: "error", message: err instanceof Error ? err.message : "Something went wrong." });
    }
  }

  return (
    <AnimatePresence mode="wait" initial={false}>
      {state.status === "success" ? (
        <motion.div
          key="ok"
          role="status"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className={cn("rounded-3xl border-2 p-6", dark ? "border-neon bg-neon text-midnight" : "border-midnight bg-white")}
        >
          <p className="flex items-center gap-2 font-display text-xl font-black uppercase">
            <Check className="size-6" strokeWidth={3} /> You&apos;re on the list
          </p>
          <p className="mt-1 text-sm">We&apos;ll email you before the drop goes live.</p>
          {state.demo && (
            <p className="mt-3 rounded-lg bg-yellow-200 px-3 py-2 text-xs text-midnight">
              {IS_STATIC_PREVIEW ? (
                <><strong>Preview:</strong> this offline version can&apos;t save signups. They&apos;re saved once the full site is deployed with Klaviyo or Mailchimp.</>
              ) : (
                <><strong>Demo mode:</strong> no email provider is connected, so this signup was not saved. Add Klaviyo or Mailchimp keys (see README).</>
              )}
            </p>
          )}
        </motion.div>
      ) : (
        <motion.form key="form" onSubmit={submit} noValidate className="space-y-3" exit={{ opacity: 0 }}>
          {/* Honeypot — hidden from people, bots fill it in */}
          <div aria-hidden className="absolute -left-[9999px] size-px overflow-hidden">
            <label htmlFor={`${id}-company`}>Company</label>
            <input id={`${id}-company`} name="company" tabIndex={-1} autoComplete="off" />
          </div>
          <div
            className={cn(
              "flex flex-col gap-2 rounded-[28px] border-2 p-1.5 sm:flex-row sm:rounded-full",
              dark ? "border-white/25 bg-white/5 focus-within:border-neon" : "border-midnight bg-white",
            )}
          >
            <label htmlFor={`${id}-email`} className="sr-only">Email address</label>
            <input
              id={`${id}-email`}
              type="email"
              inputMode="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@email.com"
              aria-describedby={state.status === "error" ? `${id}-err` : undefined}
              aria-invalid={state.status === "error"}
              className={cn(
                "h-12 min-w-0 flex-1 bg-transparent px-5 text-base outline-none focus-visible:outline-none",
                dark ? "text-white placeholder:text-white/60" : "placeholder:text-midnight/60",
              )}
            />
            <button
              type="submit"
              disabled={state.status === "loading"}
              className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-neon px-6 font-display text-xs font-black uppercase text-midnight transition-transform hover:scale-[1.03] active:scale-95 disabled:opacity-60"
            >
              {state.status === "loading" ? <LoaderCircle className="size-4 animate-spin" /> : null}
              {cta}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" strokeWidth={3} />
            </button>
          </div>
          <label className={cn("flex cursor-pointer items-start gap-3 px-2 text-xs", dark ? "text-white/80" : "text-midnight/80")}>
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="mt-0.5 size-4 shrink-0 accent-[#C1FF00]"
            />
            <span>I&apos;m 13 or older (or a parent/guardian) and I&apos;m OK getting NEOMOOD emails. Unsubscribe any time.</span>
          </label>
          {state.status === "error" && (
            <p id={`${id}-err`} role="alert" className={cn("px-2 text-sm font-bold", dark ? "text-neon" : "text-red-700")}>
              {state.message}
            </p>
          )}
        </motion.form>
      )}
    </AnimatePresence>
  );
}
