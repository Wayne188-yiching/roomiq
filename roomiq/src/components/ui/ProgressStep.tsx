import { cn } from "@/lib/utils";

type Status = "done" | "active" | "inactive";

export type Step = {
  label: string;
  status: Status;
  hint?: string;
};

type Props = {
  steps: Step[];
  orientation?: "horizontal" | "vertical";
};

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={3}
      className={cn("w-3.5 h-3.5", className)}
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function Dot({
  status,
  index,
  size = "md",
}: {
  status: Status;
  index: number;
  size?: "sm" | "md";
}) {
  const dim = size === "sm" ? "w-6 h-6 text-[10px]" : "w-8 h-8 text-[13px]";

  if (status === "done") {
    return (
      <div
        className={cn(
          dim,
          "bg-success rounded-full flex items-center justify-center text-white shrink-0",
        )}
      >
        <CheckIcon className={size === "sm" ? "w-3 h-3" : "w-3.5 h-3.5"} />
      </div>
    );
  }
  if (status === "active") {
    return (
      <div
        className={cn(
          dim,
          "bg-accent-default rounded-full flex items-center justify-center",
          "text-white font-mono font-bold shrink-0",
          "shadow-[0_0_0_4px_rgba(139,111,92,0.16)]",
        )}
      >
        {size === "sm" ? (
          <div className="w-2 h-2 bg-white rounded-full" />
        ) : (
          index + 1
        )}
      </div>
    );
  }
  return (
    <div
      className={cn(
        dim,
        "bg-bg-elevated border-[1.5px] border-border-default rounded-full",
        "flex items-center justify-center text-text-tertiary font-mono font-bold shrink-0",
      )}
    >
      {size === "sm" ? null : index + 1}
    </div>
  );
}

export function ProgressStep({ steps, orientation = "horizontal" }: Props) {
  if (orientation === "vertical") {
    return (
      <div className="relative flex flex-col gap-5">
        <div className="absolute left-[11px] top-6 bottom-6 w-0.5 bg-border-subtle -z-0" />
        {steps.map((s, i) => (
          <div key={i} className="flex gap-3.5 relative z-10">
            <Dot status={s.status} index={i} size="sm" />
            <div>
              <div
                className={cn(
                  "text-[13px]",
                  s.status === "active"
                    ? "font-bold text-accent-default"
                    : s.status === "done"
                      ? "font-semibold text-text-primary"
                      : "font-medium text-text-tertiary",
                )}
              >
                {s.label}
              </div>
              {s.hint && (
                <div
                  className={cn(
                    "text-label mt-0.5",
                    s.status === "active"
                      ? "text-text-secondary"
                      : "text-text-tertiary",
                  )}
                >
                  {s.hint}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    );
  }

  // Horizontal
  return (
    <div className="flex items-start">
      {steps.map((s, i) => (
        <div key={i} className="flex items-start flex-1 min-w-0">
          <div className="flex flex-col items-center gap-2 w-full">
            <Dot status={s.status} index={i} size="md" />
            <div
              className={cn(
                "text-caption",
                s.status === "active"
                  ? "font-bold text-accent-default"
                  : s.status === "done"
                    ? "font-semibold text-text-primary"
                    : "font-medium text-text-tertiary",
              )}
            >
              {s.label}
            </div>
          </div>
          {i < steps.length - 1 && (
            <div
              className={cn(
                "flex-1 h-0.5 mt-4 -mx-1 self-start",
                s.status === "done"
                  ? "bg-success"
                  : s.status === "active"
                    ? "bg-accent-default"
                    : "bg-border-default",
              )}
            />
          )}
        </div>
      ))}
    </div>
  );
}
