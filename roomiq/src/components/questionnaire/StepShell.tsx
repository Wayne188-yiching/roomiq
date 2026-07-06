import type { ReactNode } from "react";

// Shared bordered frame that wraps a single questionnaire step.
export function StepShell({
  header,
  children,
}: {
  header: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="w-full max-w-[1440px] mx-auto my-10 bg-bg-primary border border-border-default rounded-lg overflow-hidden shadow-sm">
      {header}
      {children}
    </div>
  );
}
