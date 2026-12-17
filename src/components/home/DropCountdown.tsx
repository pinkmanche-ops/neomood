"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SITE, isLive } from "@/config/site";
import { LinkButton } from "@/components/ui/Button";

function diff(target: number, now: number) {
  const ms = Math.max(0, target - now);
  return {
    done: ms === 0,
    parts: [
      ["Days", Math.floor(ms / 86_400_000)],
      ["Hours", Math.floor(ms / 3_600_000) % 24],
      ["Mins", Math.floor(ms / 60_000) % 60],
      ["Secs", Math.floor(ms / 1000) % 60],
    ] as [string, number][],
  };
}

export function DropCountdown() {
  const target = Date.parse(SITE.drop.launchDate);
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  if (Number.isNaN(target)) return null;
  // Once the store is switched to live, the drop is out: show "It's here" instead of a countdown.
  const d = isLive() ? { done: true, parts: [] } : now === null ? null : diff(target, now);
  const dateLabel = new Intl.DateTimeFormat(SITE.locale, {
    weekday: "long", month: "long", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit",
    timeZone: SITE.drop.timeZone, timeZoneName: "short",
  }).format(target);

  return (
    <section aria-labelledby="countdown-title" className="border-y-2 border-midnight bg-neon">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-8 px-4 py-16 text-center sm:px-6 lg:flex-row lg:justify-between lg:text-left lg:px-8">
        <div className="space-y-2">
          <p className="font-display text-xs font-black uppercase tracking-widest">{isLive() ? "Out now" : "Next drop"}</p>
          <h2 id="countdown-title" className="font-display-tight text-4xl font-black uppercase sm:text-5xl">
            {SITE.drop.name}
          </h2>
          {!isLive() && (
            <p className="text-sm font-semibold">
              <time dateTime={SITE.drop.launchDate}>{dateLabel}</time>
            </p>
          )}
        </div>

        {d?.done ? (
          <div className="flex flex-col items-center gap-4 lg:items-end">
            <p className="font-display text-3xl font-black uppercase">It&apos;s here.</p>
            <LinkButton href="/shop" variant="dark" size="lg">Shop the drop</LinkButton>
          </div>
        ) : (
          <div role="timer" aria-live="off" aria-label="Time until launch" className="flex gap-2 sm:gap-4" data-testid="countdown">
            {(d?.parts ?? [["Days", -1], ["Hours", -1], ["Mins", -1], ["Secs", -1]]).map(([label, value]) => (
              <div key={label} className="flex flex-col items-center gap-2">
                <div className="relative grid h-20 w-16 place-items-center overflow-hidden rounded-2xl border-2 border-midnight bg-midnight text-neon shadow-[4px_4px_0_0_#7B2CFF] sm:h-28 sm:w-24">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                      key={value}
                      initial={{ y: "-110%" }}
                      animate={{ y: 0 }}
                      exit={{ y: "110%" }}
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      className="font-display text-3xl font-black tabular-nums sm:text-5xl"
                    >
                      {value < 0 ? "--" : String(value).padStart(2, "0")}
                    </motion.span>
                  </AnimatePresence>
                </div>
                <span className="font-display text-[10px] font-black uppercase tracking-widest">{label}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
