"use client";

import type { Report } from "@/lib/schemas/report";

// Semi-circular gauge with a needle rotating based on the health score.
function HealthGauge({ score }: { score: number }) {
  // Needle sweeps from 20,100 (angle 180deg) to 180,100 (angle 0deg).
  // Score → angle mapping.
  const angle = 180 - (score / 100) * 180;
  const rad = (angle * Math.PI) / 180;
  const x2 = 100 + 60 * Math.cos(rad);
  const y2 = 100 - 60 * Math.sin(rad);
  return (
    <div className="relative w-full aspect-[2/1] mb-3">
      <svg viewBox="0 0 200 110" className="w-full h-full">
        <path
          d="M 20 100 A 80 80 0 0 1 180 100"
          fill="none"
          stroke="#EDE8E0"
          strokeWidth={14}
          strokeLinecap="round"
        />
        <path
          d="M 20 100 A 80 80 0 0 1 55 30"
          fill="none"
          stroke="#8B5C5C"
          strokeWidth={14}
          strokeLinecap="round"
        />
        <path
          d="M 55 30 A 80 80 0 0 1 100 20"
          fill="none"
          stroke="#B88A3E"
          strokeWidth={14}
          strokeLinecap="round"
        />
        <path
          d="M 100 20 A 80 80 0 0 1 180 100"
          fill="none"
          stroke="#5C8B6B"
          strokeWidth={14}
          strokeLinecap="round"
        />
        <line
          x1={100}
          y1={100}
          x2={x2}
          y2={y2}
          stroke="#2C2620"
          strokeWidth={3}
          strokeLinecap="round"
        />
        <circle cx={100} cy={100} r={8} fill="#2C2620" />
        <circle cx={100} cy={100} r={3} fill="#F7F3EE" />
      </svg>
      <div className="absolute bottom-1 left-0 right-0 text-center">
        <div className="font-serif text-[32px] font-normal text-success leading-none">
          {score}
        </div>
        <div className="text-[10px] text-text-tertiary tracking-widest">
          健康分數 · / 100
        </div>
      </div>
    </div>
  );
}

type Props = {
  report: Report;
  onSave: () => void;
  onShare: () => void;
};

export function Sidebar({ report, onSave, onShare }: Props) {
  const expiresDate = new Date(report.expiresAt).toISOString().slice(0, 10).replace(/-/g, ".");

  return (
    <aside
      className="sticky top-6 flex flex-col gap-4 report-sidebar"
      style={{ position: "sticky" }}
    >
      {/* Health */}
      <div className="wood-grain-top relative bg-bg-elevated rounded-lg p-6 border border-border-default shadow-sm overflow-hidden">
        <div className="font-mono text-[10px] text-accent-default tracking-widest mt-1.5">
          C · 預算健康度
        </div>
        <h3 className="font-serif text-[22px] font-normal tracking-tight m-0 mb-5">
          整體評估
        </h3>

        <HealthGauge score={report.health.score} />

        <div className="bg-success-bg border-l-[3px] border-success rounded-r-sm px-4 py-3.5 mt-5">
          <div className="text-[13px] font-bold text-success mb-1.5">
            {report.health.label}
          </div>
          <div className="text-caption text-text-secondary leading-relaxed">
            {report.health.body}
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2.5">
          <div className="p-3 bg-bg-primary rounded-sm">
            <div className="text-[10px] text-text-tertiary tracking-wider">
              每坪均價
            </div>
            <div className="font-serif text-lg mt-0.5">
              {report.health.perPingLabel}
            </div>
            <div className="text-[10px] text-success mt-0.5">
              {report.health.perPingDeltaLabel}
            </div>
          </div>
          <div className="p-3 bg-bg-primary rounded-sm">
            <div className="text-[10px] text-text-tertiary tracking-wider">
              預估工期
            </div>
            <div className="font-serif text-lg mt-0.5">
              {report.health.projectDays} 天
            </div>
            <div className="text-[10px] text-text-tertiary mt-0.5">
              依裝修複雜度
            </div>
          </div>
        </div>
      </div>

      {/* Sticky CTA */}
      <div
        className="bg-text-primary text-text-inverse rounded-lg p-5"
        style={{ boxShadow: "var(--shadow-md)" }}
      >
        <div className="font-serif text-lg font-normal mb-1">保存這份報告</div>
        <div className="text-[11px] text-[rgba(247,243,238,0.6)] leading-relaxed mb-4">
          連結 90 天內有效。登入可永久保存並在手機隨時查看。
        </div>
        <button
          onClick={onSave}
          className="w-full bg-accent-light text-text-primary border-none py-3.5 rounded-md font-sans text-[14px] font-semibold cursor-pointer hover:bg-white transition-colors duration-fast"
          style={{ boxShadow: "var(--shadow-sm)" }}
        >
          儲存到我的帳號
        </button>
        <button
          onClick={onShare}
          className="w-full mt-2 bg-transparent text-text-inverse border border-[rgba(247,243,238,0.2)] py-3 rounded-md font-sans text-[13px] font-medium cursor-pointer inline-flex items-center justify-center gap-2 hover:bg-[rgba(247,243,238,0.05)] transition-colors duration-fast"
        >
          <svg
            width={14}
            height={14}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
            <polyline points="16 6 12 2 8 6" />
            <line x1={12} y1={2} x2={12} y2={15} />
          </svg>
          分享給家人
        </button>
        <div className="mt-4 pt-4 border-t border-[rgba(247,243,238,0.1)] flex items-center gap-2 text-[10px] text-[rgba(247,243,238,0.5)]">
          <svg
            width={12}
            height={12}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
          >
            <circle cx={12} cy={12} r={10} />
            <polyline points="12 6 12 12 16 14" />
          </svg>
          報告有效期至 {expiresDate}
        </div>
      </div>

      {/* Compare */}
      <div
        className="rounded-lg p-5 bg-info-bg"
        style={{ border: "1px solid rgba(92,107,139,0.24)" }}
      >
        <div className="flex items-center gap-2.5 mb-2.5">
          <div className="w-8 h-8 bg-bg-elevated rounded-full flex items-center justify-center">
            <svg
              width={16}
              height={16}
              viewBox="0 0 24 24"
              fill="none"
              stroke="#5C6B8B"
              strokeWidth={2}
            >
              <line x1={18} y1={20} x2={18} y2={10} />
              <line x1={12} y1={20} x2={12} y2={4} />
              <line x1={6} y1={20} x2={6} y2={14} />
            </svg>
          </div>
          <div className="text-[13px] font-semibold text-info">
            同區行情比較
          </div>
        </div>
        <div className="text-[12px] text-text-secondary leading-relaxed">
          {report.compareBody}
        </div>
      </div>
    </aside>
  );
}
