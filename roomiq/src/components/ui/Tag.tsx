import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

// ── Phase Tag — for phase categories (拆除/水電/木作/油漆) ──
type PhaseTone = "accent" | "info" | "warning" | "success";

const phaseTones: Record<PhaseTone, string> = {
  accent: "bg-accent-pale text-accent-default",
  info: "bg-info-bg text-info",
  warning: "bg-warning-bg text-warning",
  success: "bg-success-bg text-success",
};

export function PhaseTag({
  tone,
  children,
}: {
  tone: PhaseTone;
  children: ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full text-[11px] font-semibold px-2.5 py-1",
        phaseTones[tone],
      )}
    >
      {children}
    </span>
  );
}

// ── Status Tag — with leading dot ──
type StatusTone = "success" | "accent" | "neutral" | "error";

const statusTones: Record<StatusTone, { pill: string; dot: string }> = {
  success: { pill: "bg-success-bg text-success", dot: "bg-success" },
  accent: { pill: "bg-accent-pale text-accent-default", dot: "bg-accent-default" },
  neutral: { pill: "bg-bg-surface text-text-tertiary", dot: "bg-text-tertiary" },
  error: { pill: "bg-error-bg text-error", dot: "bg-error" },
};

export function StatusTag({
  tone,
  children,
}: {
  tone: StatusTone;
  children: ReactNode;
}) {
  const t = statusTones[tone];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full text-[11px] font-semibold px-2.5 py-1",
        t.pill,
      )}
    >
      <span className={cn("w-1.5 h-1.5 rounded-full", t.dot)} />
      {children}
    </span>
  );
}

// ── Confidence Tag — inline next to price ──
type ConfidenceLevel = "high" | "med" | "low";

const confidenceMeta: Record<
  ConfidenceLevel,
  { pill: string; label: string; range: string }
> = {
  high: {
    pill: "bg-success-bg text-success",
    label: "HIGH",
    range: "±5%",
  },
  med: {
    pill: "bg-warning-bg text-warning",
    label: "MED",
    range: "±15%",
  },
  low: {
    pill: "bg-error-bg text-error",
    label: "LOW",
    range: "±30%",
  },
};

export function ConfidenceTag({
  level,
  showRange = true,
}: {
  level: ConfidenceLevel;
  showRange?: boolean;
}) {
  const m = confidenceMeta[level];
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full text-[10px] font-bold tracking-wider px-1.5 py-0.5",
        m.pill,
      )}
    >
      {m.label}
      {showRange && ` · ${m.range}`}
    </span>
  );
}
