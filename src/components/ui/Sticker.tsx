import { cn } from "@/lib/cn";

export function Sticker({
  children,
  className,
  tone = "neon",
  rotate = -6,
}: {
  children: React.ReactNode;
  className?: string;
  tone?: "neon" | "electric" | "dark" | "white";
  rotate?: number;
}) {
  const tones = {
    neon: "bg-neon text-midnight",
    electric: "bg-electric text-white",
    dark: "bg-midnight text-neon",
    white: "bg-white text-midnight",
  };
  return (
    <span
      className={cn(
        "inline-block rounded-full border-2 border-midnight px-3 py-1 font-display text-[10px] font-black uppercase tracking-wider sm:text-xs",
        tones[tone],
        className,
      )}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      {children}
    </span>
  );
}
