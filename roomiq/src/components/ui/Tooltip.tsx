import { cn } from "@/lib/utils";

type Direction = "top" | "bottom" | "left" | "right";

type Props = {
  step: number;         // 1-indexed current step
  total: number;
  title: string;
  body: string;
  direction?: Direction;
  onNext?: () => void;
  onPrev?: () => void;
  onSkip?: () => void;
  nextLabel?: string;
  isLast?: boolean;
  className?: string;
};

function Arrow({ direction }: { direction: Direction }) {
  // Uses left-50%/top-50% + transform for center alignment on the anchoring edge.
  const base = "absolute w-0 h-0";
  if (direction === "bottom") {
    // arrow points up (tooltip sits BELOW the anchor)
    return (
      <div
        className={cn(base, "left-1/2 -top-2.5 -translate-x-1/2")}
        style={{
          borderLeft: "10px solid transparent",
          borderRight: "10px solid transparent",
          borderBottom: "10px solid var(--color-bg-inverse)",
        }}
      />
    );
  }
  if (direction === "top") {
    return (
      <div
        className={cn(base, "left-1/2 -bottom-2.5 -translate-x-1/2")}
        style={{
          borderLeft: "10px solid transparent",
          borderRight: "10px solid transparent",
          borderTop: "10px solid var(--color-bg-inverse)",
        }}
      />
    );
  }
  if (direction === "right") {
    return (
      <div
        className={cn(base, "-left-2.5 top-8 -translate-y-1/2")}
        style={{
          borderTop: "10px solid transparent",
          borderBottom: "10px solid transparent",
          borderRight: "10px solid var(--color-bg-inverse)",
        }}
      />
    );
  }
  // left
  return (
    <div
      className={cn(base, "-right-2.5 top-8 -translate-y-1/2")}
      style={{
        borderTop: "10px solid transparent",
        borderBottom: "10px solid transparent",
        borderLeft: "10px solid var(--color-bg-inverse)",
      }}
    />
  );
}

export function Tooltip({
  step,
  total,
  title,
  body,
  direction = "bottom",
  onNext,
  onPrev,
  onSkip,
  nextLabel,
  isLast,
  className,
}: Props) {
  return (
    <div className={cn("relative inline-block", className)}>
      <Arrow direction={direction} />
      <div
        className={cn(
          "bg-bg-inverse text-text-inverse rounded-md shadow-lg",
          "px-5 py-4.5 min-w-[260px] max-w-[320px]",
        )}
      >
        <div className="flex justify-between items-center mb-2">
          <div className="font-mono text-[10px] tracking-widest text-accent-light">
            STEP {step} / {total}
          </div>
          {onSkip && (
            <button
              onClick={onSkip}
              className="font-mono text-[10px] text-[rgba(247,243,238,0.5)] cursor-pointer hover:text-text-inverse transition-colors duration-fast"
            >
              跳過
            </button>
          )}
        </div>
        <div className="text-[14px] font-semibold mb-1">{title}</div>
        <div className="text-caption text-[rgba(247,243,238,0.7)] leading-relaxed">
          {body}
        </div>
        <div className="flex gap-1 mt-3.5 items-center">
          {Array.from({ length: total }).map((_, i) => (
            <div
              key={i}
              className={cn(
                "w-5 h-[3px] rounded-[2px]",
                i + 1 === step
                  ? "bg-accent-light"
                  : "bg-[rgba(247,243,238,0.2)]",
              )}
            />
          ))}
          <div className="flex-1" />
          {onPrev && (
            <button
              onClick={onPrev}
              className="bg-transparent text-[rgba(247,243,238,0.6)] px-2.5 py-1.5 font-sans text-caption cursor-pointer hover:text-text-inverse transition-colors duration-fast"
            >
              上一步
            </button>
          )}
          {onNext && (
            <button
              onClick={onNext}
              className="bg-accent-light text-text-primary rounded-sm px-3.5 py-1.5 font-sans text-caption font-semibold cursor-pointer hover:bg-accent-default hover:text-white transition-colors duration-fast"
            >
              {nextLabel ?? (isLast ? "開始" : "下一步")}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
