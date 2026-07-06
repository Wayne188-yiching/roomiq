import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg" | "xl";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
};

const base =
  "font-sans inline-flex items-center justify-center gap-2 " +
  "transition-colors duration-fast ease-out cursor-pointer " +
  "disabled:cursor-not-allowed focus-visible:outline-none " +
  "focus-visible:shadow-focus rounded-md whitespace-nowrap";

const variants: Record<Variant, string> = {
  primary:
    "bg-accent-default text-white font-semibold border border-transparent " +
    "hover:bg-accent-hover hover:shadow-md " +
    "active:bg-accent-active active:translate-y-px " +
    "disabled:bg-border-default disabled:text-text-tertiary disabled:hover:shadow-none",
  secondary:
    "bg-transparent text-accent-default font-semibold " +
    "border-[1.5px] border-accent-default " +
    "hover:bg-accent-pale hover:text-accent-hover hover:border-accent-hover " +
    "active:bg-accent-light active:text-white active:border-accent-active " +
    "disabled:text-text-tertiary disabled:border-border-default disabled:bg-transparent",
  ghost:
    "bg-transparent text-text-secondary font-medium border border-transparent " +
    "hover:bg-bg-surface hover:text-text-primary " +
    "active:bg-border-default active:text-text-primary " +
    "disabled:text-text-tertiary disabled:bg-transparent",
};

const sizes: Record<Size, string> = {
  sm: "px-3.5 py-2 text-caption rounded-sm",
  md: "px-4.5 py-3 text-[13px]",
  lg: "px-5.5 py-4 text-[15px]",
  xl: "px-8 py-5 text-[17px]",
};

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...rest
}: Props) {
  return (
    <button
      className={cn(base, variants[variant], sizes[size], className)}
      {...rest}
    >
      {children}
    </button>
  );
}
