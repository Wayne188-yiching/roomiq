"use client";

import { useEffect, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "center" | "bottom-sheet";

type Props = {
  open: boolean;
  onClose: () => void;
  variant?: Variant;
  ariaLabel?: string;
  children: ReactNode;
  className?: string;
};

export function Modal({
  open,
  onClose,
  variant = "center",
  ariaLabel,
  children,
  className,
}: Props) {
  // ESC to close
  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open, onClose]);

  // Prevent body scroll while open
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={ariaLabel}
      className={cn(
        "fixed inset-0 z-50",
        variant === "center"
          ? "flex items-center justify-center"
          : "flex items-end justify-center",
      )}
    >
      {/* Backdrop */}
      <button
        aria-label="關閉"
        onClick={onClose}
        className={cn(
          "absolute inset-0 cursor-default",
          "bg-bg-inverse/40 backdrop-blur-sm",
          "animate-in fade-in",
        )}
      />

      {variant === "center" ? (
        <div
          className={cn(
            "relative bg-bg-elevated rounded-lg p-8 w-full max-w-sm shadow-lg",
            "mx-4",
            className,
          )}
        >
          <button
            onClick={onClose}
            aria-label="關閉"
            className={cn(
              "absolute top-4 right-4 w-7 h-7 flex items-center justify-center",
              "text-text-tertiary hover:text-text-primary cursor-pointer",
              "transition-colors duration-fast text-xl leading-none",
            )}
          >
            ×
          </button>
          {children}
        </div>
      ) : (
        <div
          className={cn(
            "relative bg-bg-elevated w-full shadow-lg",
            "rounded-t-lg p-6",
            className,
          )}
          role="document"
        >
          {/* Grabber handle */}
          <div className="w-10 h-1 bg-border-default rounded-full mx-auto mb-4" />
          {children}
        </div>
      )}
    </div>
  );
}
