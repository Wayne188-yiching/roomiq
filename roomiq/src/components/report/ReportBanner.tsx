import { Fragment } from "react";
import type { Report } from "@/lib/schemas/report";
import { cn } from "@/lib/utils";

const toneStyles: Record<
  Report["headlineTone"],
  { pill: string; dot: string; hint: string }
> = {
  ok: {
    pill: "bg-[rgba(92,139,107,0.24)] text-[#A4D4B4]",
    dot: "bg-[#A4D4B4]",
    hint: "text-[rgba(247,243,238,0.6)]",
  },
  warning: {
    pill: "bg-[rgba(184,138,62,0.24)] text-[#EACF95]",
    dot: "bg-[#EACF95]",
    hint: "text-[rgba(247,243,238,0.6)]",
  },
  risk: {
    pill: "bg-[rgba(139,92,92,0.24)] text-[#D4A4A4]",
    dot: "bg-[#D4A4A4]",
    hint: "text-[rgba(247,243,238,0.6)]",
  },
};

export function ReportBanner({ report }: { report: Report }) {
  const t = toneStyles[report.headlineTone];
  const totalYouPct = Math.min(
    98,
    Math.max(
      2,
      Math.round(
        ((report.totalEstimate - report.rangeLow) /
          (report.rangeHigh - report.rangeLow)) *
          100,
      ),
    ),
  );
  const capMarkerPct = Math.min(
    98,
    Math.max(
      2,
      Math.round(
        ((report.budgetCap - report.rangeLow) /
          (report.rangeHigh - report.rangeLow)) *
          100,
      ),
    ),
  );

  return (
    <div className="max-w-[1200px] mx-auto mt-8 px-6">
      <div
        className="wood-grain-top relative rounded-xl px-12 py-12 pb-10 text-text-inverse overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #1F1A15 0%, #2C2620 100%)",
          boxShadow: "0 20px 60px rgba(44,38,32,0.16)",
        }}
      >
        {/* Ambient glow */}
        <div
          className="absolute pointer-events-none"
          style={{
            top: "-140px",
            right: "-100px",
            width: "500px",
            height: "500px",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(196,169,138,0.28), transparent 60%)",
          }}
        />

        <div className="relative grid grid-cols-2 gap-10 items-center">
          {/* Left */}
          <div>
            <div className="font-mono text-[11px] text-accent-light tracking-widest mb-3">
              你的裝修估算報告
            </div>
            <div className="flex items-baseline gap-3 mb-2">
              <h1 className="font-serif text-[44px] font-normal leading-[1.05] tracking-tight m-0">
                {report.projectName}
              </h1>
              {report.projectSubtitle && (
                <div className="font-serif text-lg italic text-accent-light">
                  — {report.projectSubtitle}
                </div>
              )}
            </div>
            <div className="flex gap-5 mt-5">
              {[
                { k: "坪數", v: `${report.ping} 坪` },
                { k: "風格", v: report.styleLabel },
                { k: "預算上限", v: `$ ${report.budgetCap.toLocaleString("zh-TW")}` },
                { k: "範圍", v: `${report.areasCount} 個區域` },
              ].map((it, i, arr) => (
                <Fragment key={it.k}>
                  <div>
                    <div className="text-[11px] text-[rgba(247,243,238,0.5)] tracking-wider">
                      {it.k}
                    </div>
                    <div className="font-serif text-[22px] font-normal mt-0.5">
                      {it.v}
                    </div>
                  </div>
                  {i < arr.length - 1 && (
                    <div className="w-px bg-[rgba(247,243,238,0.15)]" />
                  )}
                </Fragment>
              ))}
            </div>
          </div>

          {/* Right */}
          <div className="text-right">
            <div className="font-mono text-[11px] text-accent-light tracking-widest mb-3">
              總預算估算 · TOTAL
            </div>
            <div className="font-serif text-[72px] font-normal leading-none tracking-tight mb-1">
              $ {report.totalEstimate.toLocaleString("zh-TW")}
            </div>
            <div className="flex justify-end items-center gap-2 mb-5">
              <span
                className={cn(
                  "text-[11px] font-semibold px-2.5 py-1 rounded-full tracking-wide inline-flex items-center gap-1.5",
                  t.pill,
                )}
              >
                <span className={cn("w-1 h-1 rounded-full", t.dot)} />
                {report.headline}
              </span>
              <span className={cn("font-mono text-[12px]", t.hint)}>
                ± {report.totalConfidencePct}%
              </span>
            </div>
            <div className="relative h-1.5 bg-white/10 rounded-full mb-1.5">
              <div
                className="absolute top-0 h-full rounded-full"
                style={{
                  left: "8%",
                  right: "30%",
                  background:
                    "linear-gradient(90deg, var(--color-accent-light), var(--color-accent-default))",
                }}
              />
              <div
                className="absolute -top-[3px] w-3 h-3 bg-white rounded-full"
                style={{
                  left: `${totalYouPct}%`,
                  boxShadow: "0 0 0 3px rgba(255,255,255,0.15)",
                }}
              />
              <div
                className="absolute -top-3 -bottom-3 w-0.5 bg-[rgba(247,243,238,0.4)]"
                style={{ left: `${capMarkerPct}%` }}
              />
            </div>
            <div className="flex justify-between font-mono text-[10px] text-[rgba(247,243,238,0.4)]">
              <span>低 $ {(report.rangeLow / 1_000_000).toFixed(2)}M</span>
              <span>你 $ {(report.totalEstimate / 1_000_000).toFixed(2)}M</span>
              <span>你的上限 $ {(report.budgetCap / 1_000_000).toFixed(2)}M</span>
              <span>高 $ {(report.rangeHigh / 1_000_000).toFixed(2)}M</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
