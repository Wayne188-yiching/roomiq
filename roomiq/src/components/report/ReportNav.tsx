"use client";

import Link from "next/link";
import type { Report } from "@/lib/schemas/report";

type Props = {
  report: Report;
  onSave: () => void;
  onShare: () => void;
  onPrint: () => void;
};

function PrintIcon() {
  return (
    <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <polyline points="6 9 6 2 18 2 18 9" />
      <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
      <rect x={6} y={14} width={12} height={8} />
    </svg>
  );
}

function ShareIcon() {
  return (
    <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
      <polyline points="16 6 12 2 8 6" />
      <line x1={12} y1={2} x2={12} y2={15} />
    </svg>
  );
}

export function ReportNav({ report, onSave, onShare, onPrint }: Props) {
  const createdDate = new Date(report.createdAt).toISOString().slice(0, 10).replace(/-/g, ".");
  return (
    <nav className="report-nav bg-bg-primary px-12 py-4.5 flex items-center justify-between border-b border-border-subtle">
      <div className="flex items-center gap-8">
        <Link href="/" className="font-serif text-[22px] font-medium">
          Room<span className="text-accent-default">IQ.</span>
        </Link>
        <div className="font-mono text-[11px] text-text-tertiary tracking-widest">
          {report.id.toUpperCase().slice(0, 12)} · {createdDate} 生成
        </div>
      </div>
      <div className="flex items-center gap-3">
        <button
          onClick={onPrint}
          className="bg-transparent border border-border-default text-text-secondary px-3.5 py-2 rounded-md text-caption font-medium cursor-pointer inline-flex items-center gap-1.5 hover:text-text-primary hover:border-border-strong transition-colors duration-fast"
        >
          <PrintIcon />
          列印
        </button>
        <button
          onClick={onShare}
          className="bg-transparent border border-border-default text-text-secondary px-3.5 py-2 rounded-md text-caption font-medium cursor-pointer inline-flex items-center gap-1.5 hover:text-text-primary hover:border-border-strong transition-colors duration-fast"
        >
          <ShareIcon />
          分享
        </button>
        <button
          onClick={onSave}
          className="bg-text-primary text-white border-none px-4 py-2 rounded-md text-caption font-semibold cursor-pointer hover:bg-text-primary/90 transition-colors duration-fast"
        >
          儲存到我的帳號
        </button>
      </div>
    </nav>
  );
}
