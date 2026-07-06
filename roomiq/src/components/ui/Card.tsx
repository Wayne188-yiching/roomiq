import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "default" | "highlighted" | "report";

type Props = HTMLAttributes<HTMLDivElement> & {
  variant?: Variant;
  children: ReactNode;
};

const base = "bg-bg-elevated rounded-lg border border-border-default";

const variants: Record<Variant, string> = {
  default: "p-6",
  highlighted:
    "p-6 border-l-4 border-l-accent-default shadow-sm",
  // Report variant applies wood-grain top ribbon via ::before pseudo — see globals.css
  report:
    "wood-grain-top p-6 shadow-md relative overflow-hidden " +
    "bg-gradient-to-b from-accent-pale/40 to-transparent",
};

export function Card({
  variant = "default",
  className,
  children,
  ...rest
}: Props) {
  return (
    <div className={cn(base, variants[variant], className)} {...rest}>
      {children}
    </div>
  );
}
