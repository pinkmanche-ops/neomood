"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { LinkButton } from "@/components/ui/Button";
import { Sticker } from "@/components/ui/Sticker";
import { SITE, isLive } from "@/config/site";

/**
 * Hero photography. Both files are your lifestyle shot with the purple backdrop
 * extended so the headline has room: "wide" for desktop (product on the right),
 * "tall" for phones (product at the bottom).
 */
const HERO = {
  wide: "/brand/hero-wide.webp",
  tall: "/brand/hero-tall.webp",
  alt: "NEOMOOD dumpling squishy on a lime platform next to its NEOMOOD pouch",
};

export function Hero() {
  const live = isLive();

  return (
    <section
      aria-labelledby="hero-title"
      className="on-dark relative isolate overflow-hidden border-b-2 border-midnight bg-[#8a2ad6] text-white"
    >
      <motion.div className="absolute inset-0 -z-10" initial={{ scale: 1.05, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>
        <Image
          src={HERO.tall}
          alt={HERO.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-bottom lg:hidden"
        />
        <Image
          src={HERO.wide}
          alt=""
          fill
          priority
          sizes="100vw"
          className="hidden object-cover object-right lg:block"
        />
      </motion.div>

      <div className="mx-auto flex max-w-7xl flex-col px-4 pb-[94vw] pt-10 sm:px-6 lg:min-h-[calc(100svh-7rem)] lg:justify-center lg:pb-16 lg:pt-16 lg:px-8">
        <div className="relative z-10 max-w-xl space-y-6 lg:max-w-[52%]">
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
            <Sticker tone="neon" rotate={-4}>{SITE.drop.name}</Sticker>
          </motion.div>
          <h1 id="hero-title" className="font-display-tight text-[14vw] font-black uppercase drop-shadow-[4px_4px_0_#151515] sm:text-[11vw] lg:text-[6.2vw] 2xl:text-[6.8rem]">
            {["Squeeze", "Your", "Mood."].map((word, i) => (
              <motion.span
                key={word}
                className={i === 0 ? "block" : i === 1 ? "block stroke-text text-neon" : "block text-neon"}
                initial={{ opacity: 0, y: 60, rotate: -4 }}
                animate={{ opacity: 1, y: 0, rotate: 0 }}
                transition={{ type: "spring", stiffness: 120, damping: 14, delay: 0.1 + i * 0.1 }}
              >
                {word}
              </motion.span>
            ))}
          </h1>
          <motion.p
            className="max-w-sm text-lg font-semibold text-white"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            Meet the Dumpling Gang: collectible squishies with questionable manners.
          </motion.p>
          <motion.div
            className="flex flex-wrap gap-3"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <LinkButton href="/#pick" variant="neon" size="lg">
              Shop the drop <ArrowRight className="size-5 transition-transform group-hover/btn:translate-x-1" strokeWidth={3} />
            </LinkButton>
            {!live && (
              <LinkButton href="#early-access" variant="dark" size="lg" className="shadow-[6px_6px_0_0_#C1FF00]">
                Get early access
              </LinkButton>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
