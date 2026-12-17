import Image from "next/image";
import { SITE } from "@/config/site";
import { cn } from "@/lib/cn";

/**
 * Shows your logo file once SITE.logo.src is set; otherwise a typeset wordmark.
 * `onDark` picks SITE.logo.srcOnDark if you have a light version for dark backgrounds.
 */
export function Logo({ className, onDark = false }: { className?: string; onDark?: boolean }) {
  const src = (onDark && SITE.logo.srcOnDark) || SITE.logo.src;
  if (src) {
    return (
      <Image
        src={src}
        alt={SITE.name}
        width={SITE.logo.width}
        height={SITE.logo.height}
        priority
        className={cn("h-11 w-auto sm:h-14", className)}
      />
    );
  }
  return (
    <span className={cn("font-display text-xl font-black tracking-[-0.06em] sm:text-2xl", className)}>
      NEO<span className={onDark ? "text-neon" : "text-electric"}>MOOD</span>
    </span>
  );
}
