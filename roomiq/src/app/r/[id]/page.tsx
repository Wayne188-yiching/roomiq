"use client";

import Link from "next/link";
import { use, useEffect, useState } from "react";
import type { Report } from "@/lib/schemas/report";
import { loadReport } from "@/lib/report/storage";
import { ReportNav } from "@/components/report/ReportNav";
import { ReportBanner } from "@/components/report/ReportBanner";
import { SectionB } from "@/components/report/SectionB";
import { SectionA } from "@/components/report/SectionA";
import { SectionD } from "@/components/report/SectionD";
import { SectionE } from "@/components/report/SectionE";
import { Sidebar } from "@/components/report/Sidebar";
import { LoginPromptModal } from "@/components/report/LoginPromptModal";
import { MobileReport } from "@/components/report/MobileReport";
import { trackEvent } from "@/lib/analytics/events";

type Params = { id: string };

const MOBILE_BREAKPOINT = 768;

// Next.js 16 breaking change: `params` is now a Promise. Unwrap with React `use`.
export default function ReportPage({ params }: { params: Promise<Params> }) {
  const { id } = use(params);

  const [report, setReport] = useState<Report | null | "missing">(null);
  const [saveOpen, setSaveOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const r = loadReport(id);
    setReport(r ?? "missing");
  }, [id]);

  useEffect(() => {
    const check = () =>
      setIsMobile(window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`).matches);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const onShare = async () => {
    if (!report || report === "missing") return;
    const url = typeof window !== "undefined" ? window.location.href : "";
    try {
      if (navigator.share) {
        await navigator.share({
          title: `${report.projectName} · RoomIQ 估算報告`,
          text: `總預算估算 $ ${report.totalEstimate.toLocaleString("zh-TW")}`,
          url,
        });
        trackEvent("report_shared", { reportId: report.id, method: "web-share" });
      } else {
        await navigator.clipboard.writeText(url);
        trackEvent("report_shared", { reportId: report.id, method: "clipboard" });
        alert("連結已複製");
      }
    } catch {
      // user cancelled — no-op
    }
  };
  const onSave = () => {
    if (!report || report === "missing") return;
    setSaveOpen(true);
    trackEvent("login_prompt_shown", { reportId: report.id, trigger: "cta" });
  };
  const onSaveClose = (
    reason: "close-button" | "backdrop" | "cta-later" | "esc",
  ) => {
    if (report && report !== "missing") {
      trackEvent("login_prompt_dismissed", {
        reportId: report.id,
        dismissedBy: reason,
      });
    }
    setSaveOpen(false);
  };
  const onPrint = () => window.print();

  if (report === null) {
    return (
      <div className="min-h-screen bg-bg-primary grid place-items-center">
        <div className="font-mono text-caption text-text-tertiary tracking-widest">
          載入報告中⋯
        </div>
      </div>
    );
  }
  if (report === "missing") {
    return (
      <div className="min-h-screen bg-bg-primary grid place-items-center">
        <div className="text-center max-w-md px-6">
          <div className="font-mono text-[11px] text-text-tertiary tracking-widest mb-3">
            REPORT NOT FOUND
          </div>
          <h1 className="font-serif text-h1 font-normal tracking-tight mb-3">
            找不到這份報告
          </h1>
          <p className="text-body text-text-secondary mb-6">
            報告連結可能已超過 90
            天有效期，或這份報告只儲存在原本用戶的瀏覽器中。你可以重新產出一份新的估算。
          </p>
          <Link
            href="/estimate/questionnaire"
            className="inline-flex items-center gap-2 bg-accent-default text-white px-5 py-3 rounded-md font-sans text-caption font-semibold"
          >
            開始新的估算 →
          </Link>
        </div>
      </div>
    );
  }

  // Mobile — screenshot-optimized condensed view.
  if (isMobile) {
    return (
      <div className="min-h-screen bg-bg-surface">
        <MobileReport report={report} onSave={onSave} onShare={onShare} />
        <LoginPromptModal open={saveOpen} onClose={() => onSaveClose("close-button")} />
      </div>
    );
  }

  // Desktop.
  return (
    <div className="min-h-screen bg-bg-surface">
      <ReportNav
        report={report}
        onSave={onSave}
        onShare={onShare}
        onPrint={onPrint}
      />
      <ReportBanner report={report} />

      <div className="max-w-[1200px] mx-auto mt-6 pb-24 px-6 grid grid-cols-[1fr_320px] gap-6 items-start report-grid">
        <div className="flex flex-col gap-6 min-w-0">
          <SectionB report={report} />
          <SectionA report={report} />
          <SectionD report={report} />
          <SectionE report={report} />

          <div className="text-center pt-8 text-[11px] text-text-tertiary leading-relaxed">
            {report.footerNote}
            <br />
            報告連結有效期 90 天 ·{" "}
            <a href="#" className="text-accent-default underline cursor-pointer">
              下載 PDF 版本
            </a>
            {" · "}
            <a href="#" className="text-accent-default underline cursor-pointer">
              回報估算偏差
            </a>
          </div>
        </div>

        <Sidebar report={report} onSave={onSave} onShare={onShare} />
      </div>

      <LoginPromptModal open={saveOpen} onClose={() => onSaveClose("close-button")} />
    </div>
  );
}
