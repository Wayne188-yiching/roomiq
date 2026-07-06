"use client";

import type { Report } from "@/lib/schemas/report";

// Compact 390px-wide report designed for screenshot-and-share. Three blocks:
// hero total · budget health · distribution donut. Footer carries the RoomIQ
// watermark so a naive screenshot still surfaces the brand.

function MiniDonut({ dist }: { dist: Report["distribution"] }) {
  let offset = 25;
  return (
    <div className="relative w-32 h-32 shrink-0">
      <svg width={128} height={128} viewBox="0 0 42 42">
        <circle cx={21} cy={21} r={15.915} fill="#fff" />
        {dist.map((d) => {
          const dash = `${d.pct} ${100 - d.pct}`;
          const dashoffset = offset;
          offset -= d.pct;
          return (
            <circle
              key={d.label}
              cx={21}
              cy={21}
              r={15.915}
              fill="transparent"
              stroke={d.color}
              strokeWidth={9}
              strokeDasharray={dash}
              strokeDashoffset={dashoffset}
              transform="rotate(-90 21 21)"
            />
          );
        })}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <div className="font-mono text-[9px] text-text-tertiary tracking-wider">合計</div>
        <div className="font-serif text-lg font-normal">
          {(dist.reduce((s, d) => s + d.amount, 0) / 1_000_000).toFixed(2)}M
        </div>
      </div>
    </div>
  );
}

export function MobileReport({ report, onSave, onShare }: {
  report: Report;
  onSave: () => void;
  onShare: () => void;
}) {
  const scorePct = Math.min(100, Math.max(0, report.health.score));

  return (
    <div className="mx-auto w-full max-w-[390px] bg-bg-primary min-h-screen pb-6 print:bg-bg-primary">
      {/* App header */}
      <div className="px-6 pt-4 pb-2 flex items-center justify-between">
        <div className="font-serif text-xl font-medium">
          Room<span className="text-accent-default">IQ.</span>
        </div>
        <button
          onClick={onShare}
          aria-label="分享"
          className="bg-bg-surface border-none w-9 h-9 rounded-full flex items-center justify-center cursor-pointer hover:bg-border-default transition-colors duration-fast"
        >
          <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="#2C2620" strokeWidth={2}>
            <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
            <polyline points="16 6 12 2 8 6" />
            <line x1={12} y1={2} x2={12} y2={15} />
          </svg>
        </button>
      </div>

      {/* HERO · TOTAL */}
      <div className="mx-5 mt-2 rounded-lg text-text-inverse relative overflow-hidden wood-grain-top"
        style={{ background: "linear-gradient(160deg, #1F1A15 0%, #2C2620 100%)" }}
      >
        <div
          className="absolute pointer-events-none"
          style={{
            top: "-80px",
            right: "-60px",
            width: "240px",
            height: "240px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(196,169,138,0.24), transparent 60%)",
          }}
        />
        <div className="relative px-5.5 pt-6 pb-5">
          <div className="font-mono text-[10px] text-accent-light tracking-widest mb-1">
            你的裝修估算
          </div>
          <div className="font-serif text-lg font-normal mb-5">
            {report.ping} 坪 · {report.styleLabel} · 台北
          </div>

          <div className="font-mono text-[10px] text-[rgba(247,243,238,0.5)] tracking-widest mb-1">
            預計總花費
          </div>
          <div className="font-serif text-[52px] font-normal leading-none tracking-tight mb-1.5">
            $ {report.totalEstimate.toLocaleString("zh-TW")}
          </div>
          <div className="flex items-center gap-2 mb-5">
            <span className="bg-[rgba(92,139,107,0.24)] text-[#A4D4B4] text-[10px] font-bold tracking-wider px-2 py-0.5 rounded-full inline-flex items-center gap-1">
              <span className="w-1 h-1 bg-[#A4D4B4] rounded-full" />
              {report.headlineTone === "ok" ? "預算充裕" : report.headlineTone === "warning" ? "預算緊繃" : "預算不足"}
            </span>
            <span className="font-mono text-[11px] text-[rgba(247,243,238,0.6)]">
              ± {report.totalConfidencePct}%
            </span>
          </div>

          <div className="relative h-[5px] bg-white/10 rounded-full mb-1.5">
            <div
              className="absolute top-0 h-full rounded-full"
              style={{
                left: "10%",
                right: "30%",
                background:
                  "linear-gradient(90deg, var(--color-accent-light), var(--color-accent-default))",
              }}
            />
            <div
              className="absolute -top-[2.5px] w-2.5 h-2.5 bg-white rounded-full"
              style={{ left: "30%" }}
            />
          </div>
          <div className="flex justify-between font-mono text-[9px] text-[rgba(247,243,238,0.45)]">
            <span>$ {(report.rangeLow / 1_000_000).toFixed(2)}M 低</span>
            <span>$ {(report.rangeHigh / 1_000_000).toFixed(2)}M 高</span>
          </div>
        </div>
      </div>

      {/* HEALTH */}
      <div className="mx-5 mt-3 bg-bg-elevated border border-border-default rounded-lg px-5.5 py-5">
        <div className="flex items-baseline justify-between mb-3.5">
          <div>
            <div className="font-mono text-[9px] text-accent-default tracking-widest">
              預算健康度
            </div>
            <div className="font-serif text-xl font-normal mt-0.5">整體評估</div>
          </div>
          <div className="text-right">
            <div className="font-serif text-[32px] font-normal leading-none text-success">
              {report.health.score}
            </div>
            <div className="font-mono text-[9px] text-text-tertiary tracking-wider mt-0.5">
              / 100
            </div>
          </div>
        </div>

        {/* Gauge bar */}
        <div
          className="relative h-2.5 rounded-full mb-2"
          style={{
            background:
              "linear-gradient(90deg, #8B5C5C 0%, #B88A3E 30%, #5C8B6B 55%, #5C8B6B 100%)",
          }}
        >
          <div
            className="absolute -top-[3px] -bottom-[3px] w-[3px] bg-text-primary rounded-sm"
            style={{ left: `${scorePct}%` }}
          />
          <div
            className="absolute -top-3.5 -translate-x-1/2 bg-text-primary text-white font-mono text-[9px] font-semibold px-1.5 py-0.5 rounded-sm"
            style={{ left: `${scorePct}%` }}
          >
            你
          </div>
        </div>
        <div className="flex justify-between text-[9px] text-text-tertiary mb-3.5">
          <span>超支風險</span>
          <span>略緊</span>
          <span>充裕</span>
        </div>

        <div className="bg-success-bg border-l-[3px] border-success rounded-r-sm px-3.5 py-3">
          <div className="text-[13px] font-bold text-success mb-1">
            {report.health.label}
          </div>
          <div className="text-caption text-text-secondary leading-relaxed">
            {report.health.body}
          </div>
        </div>
      </div>

      {/* DISTRIBUTION */}
      <div className="mx-5 mt-3 bg-bg-elevated border border-border-default rounded-lg px-5.5 py-5">
        <div className="mb-4">
          <div className="font-mono text-[9px] text-accent-default tracking-widest">
            錢會花在哪
          </div>
          <div className="font-serif text-xl font-normal mt-0.5">費用分佈</div>
        </div>

        <div className="flex gap-5 items-center">
          <MiniDonut dist={report.distribution} />
          <div className="flex-1 flex flex-col gap-2">
            {report.distribution.map((d) => (
              <div key={d.label} className="flex justify-between items-center gap-2">
                <div className="flex items-center gap-2 min-w-0 flex-1">
                  <div
                    className="w-2 h-2 rounded-sm shrink-0"
                    style={{ background: d.color }}
                  />
                  <div className="text-[11.5px] font-medium whitespace-nowrap">
                    {d.label.replace(/ · 拆除清運 · 設計費$/, "")}
                  </div>
                </div>
                <div className="font-mono text-[11px] text-text-secondary font-medium">
                  {Math.round(d.pct)}%
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-3.5 pt-3 border-t border-dashed border-border-subtle flex justify-between items-center">
          <div className="text-[11px] text-text-tertiary">每坪均價</div>
          <div className="font-serif text-base">
            {report.health.perPingLabel}{" "}
            <span className="text-[10px] text-success">
              {report.health.perPingDeltaLabel}
            </span>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="mx-5 mt-3">
        <button
          onClick={onSave}
          className="block w-full py-3.5 px-4.5 bg-accent-default text-white border-none rounded-md text-center text-[13px] font-semibold cursor-pointer hover:bg-accent-hover transition-colors duration-fast"
          style={{ boxShadow: "var(--shadow-sm)" }}
        >
          儲存到我的帳號 →
        </button>
      </div>

      {/* WATERMARK / FOOTER — key for screenshot sharing */}
      <div className="mx-5 mt-5 mb-6 px-5 py-4 bg-bg-surface rounded-md flex justify-between items-center">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 bg-text-primary rounded-md flex items-center justify-center text-white font-serif text-base font-medium">
            R
          </div>
          <div>
            <div className="font-serif text-[14px] font-medium">
              RoomIQ<span className="text-accent-default">.</span>
            </div>
            <div className="font-mono text-[9px] text-text-tertiary tracking-wider">
              你的裝修，透明估算
            </div>
          </div>
        </div>
        <div className="text-right">
          <div className="font-mono text-[10px] font-semibold text-accent-default">
            roomiq.tw
          </div>
          <div className="font-mono text-[9px] text-text-tertiary">
            /r/{report.id.slice(0, 6)}
          </div>
        </div>
      </div>
    </div>
  );
}
