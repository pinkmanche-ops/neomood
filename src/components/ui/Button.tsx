import Link from "next/link";
import { cn } from "@/lib/cn";

type Variant = "neon" | "electric" | "dark" | "light" | "ghost";
type Size = "md" | "lg";

const base =
  "group/btn inline-flex items-center justify-center gap-2 rounded-full border-2 border-midnight font-display font-bold uppercase tracking-tight transition-[transform,box-shadow,background-color] duration-150 active:translate-x-[3px] active:translate-y-[3px] active:shadow-none disabled:cursor-not-allowed disabled:opacity-50 disabled:active:translate-x-0 disabled:active:translate-y-0";

const variants: Record<Variant, string> = {
  neon: "bg-neon text-midnight shadow-hard hover:-translate-y-0.5 hover:shadow-hard-lg",
  electric: "bg-electric text-white shadow-hard hover:-translate-y-0.5 hover:shadow-hard-lg",
  dark: "bg-midnight text-white shadow-[6px_6px_0_0_#7B2CFF] hover:-translate-y-0.5",
  light: "bg-white text-midnight shadow-hard hover:-translate-y-0.5 hover:shadow-hard-lg",
  ghost: "border-transparent bg-transparent hover:bg-midnight/5",
};
const sizes: Record<Size, string> = {
  md: "h-11 px-5 text-xs",
  lg: "h-14 px-8 text-sm sm:text-base",
};

export function buttonClasses(variant: Variant = "neon", size: Size = "md", className?: string) {
  return cn(base, variants[variant], sizes[size], className);
}

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; size?: Size };

export function Button({ variant, size, className, type = "button", ...props }: ButtonProps) {
  return <button type={type} className={buttonClasses(variant, size, className)} {...props} />;
}

type LinkButtonProps = React.ComponentProps<typeof Link> & { variant?: Variant; size?: Size };

export function LinkButton({ variant, size, className, ...props }: LinkButtonProps) {
  return <Link className={buttonClasses(variant, size, className)} {...props} />;
}
