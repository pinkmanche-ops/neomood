import { cn } from "@/lib/cn";

/** Infinite horizontal ticker. Content is duplicated once; the copy is hidden from screen readers. */
export function Marquee({ items, className, separator = "✦" }: { items: string[]; className?: string; separator?: string }) {
  const row = (hidden: boolean) => (
    <div aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {items.map((t, i) => (
        <span key={i} className="flex items-center">
          <span className="px-5">{t}</span>
          <span aria-hidden>{separator}</span>
        </span>
      ))}
    </div>
  );
  return (
    <div className={cn("flex overflow-hidden whitespace-nowrap", className)}>
      <div className="flex animate-marquee motion-reduce:animate-none">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
