"use client";

import { Button } from "@/components/ui";
import { cn } from "@/lib/utils";

type Props = {
  onBack?: () => void;
  onNext: () => void;
  nextLabel: string;
  nextDisabled?: boolean;
  showEnterHint?: boolean;
  finalCTA?: boolean; // step 4 → different icon
};

function ArrowRight() {
  return (
    <svg
      width={16}
      height={16}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
    >
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

function BoltIcon() {
  return (
    <svg
      width={18}
      height={18}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
    </svg>
  );
}

export function StepFooter({
  onBack,
  onNext,
  nextLabel,
  nextDisabled,
  showEnterHint = true,
  finalCTA,
}: Props) {
  return (
    <div className="mt-16 flex items-center gap-5">
      <button
        onClick={onBack}
        disabled={!onBack}
        className={cn(
          "font-sans bg-transparent border-none py-3 text-[13px]",
          onBack
            ? "text-text-secondary cursor-pointer hover:text-text-primary transition-colors duration-fast"
            : "text-text-tertiary cursor-not-allowed",
        )}
      >
        ← 上一步
      </button>
      <Button
        size={finalCTA ? "lg" : "md"}
        onClick={onNext}
        disabled={nextDisabled}
        className={finalCTA ? "shadow-md" : undefined}
      >
        {nextLabel}
        {finalCTA ? <BoltIcon /> : <ArrowRight />}
      </Button>
      {showEnterHint && (
        <div className="font-mono text-[11px] text-text-tertiary ml-2">
          或按 Enter ↵
        </div>
      )}
    </div>
  );
}
