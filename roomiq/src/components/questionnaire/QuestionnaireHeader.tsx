import Link from "next/link";
import { ProgressStep, type Step } from "@/components/ui";

type Props = {
  current: 1 | 2 | 3 | 4;
};

const LABELS = ["坪數", "區域", "風格", "預算"] as const;

export function QuestionnaireHeader({ current }: Props) {
  const steps: Step[] = LABELS.map((label, i) => {
    const idx = i + 1;
    const status =
      idx < current ? "done" : idx === current ? "active" : "inactive";
    return { label, status };
  });

  const pct = current * 25;

  return (
    <div className="px-12 py-5 flex items-center justify-between border-b border-border-subtle bg-bg-elevated">
      <Link
        href="/"
        className="font-serif text-[22px] font-medium text-text-primary"
      >
        Room<span className="text-accent-default">IQ.</span>
      </Link>
      <div className="w-[520px]">
        <ProgressStep steps={steps} />
      </div>
      <div className="font-mono text-[11px] text-text-tertiary tracking-widest">
        {current} / 4 · {pct}%
      </div>
    </div>
  );
}
