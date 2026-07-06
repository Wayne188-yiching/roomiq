"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { QuestionnaireProvider, useQuestionnaire } from "@/lib/questionnaire/store";
import { loadDetection } from "@/lib/detection/storage";
import { generateReport } from "@/lib/report/generate";
import { saveReport } from "@/lib/report/storage";
import { trackEvent } from "@/lib/analytics/events";

// Semantic progress list — every entry has a duration used both for the
// live-progress animation and for advancing the "current step" state.
const STEPS: { label: string; duration: number }[] = [
  { label: "解析你的格局圖與坪數", duration: 2400 },
  { label: "比對台北市 6 個月內的日式無印案例", duration: 4100 },
  { label: "計算每個房間的材料與工資範圍", duration: 5600 },
  { label: "評估你的預算健康度", duration: 2800 },
  { label: "挑選相似案例的風格照片", duration: 2200 },
  { label: "生成你的行動建議", duration: 1900 },
];

const TOTAL_MS = STEPS.reduce((s, x) => s + x.duration, 0);

// Report id generator — 90-day TTL logic lives on the server; for anonymous
// users we still need a stable share url like /r/{id}.
function newReportId(): string {
  // 12-char base36 — enough entropy for MVP, human-friendly length.
  return Array.from({ length: 12 }, () =>
    Math.floor(Math.random() * 36).toString(36),
  ).join("");
}

function CheckIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="#fff"
      strokeWidth={3}
      className="w-3 h-3"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function EllipsisDots() {
  return (
    <>
      <span className="riq-anim-ellipsis inline-block">.</span>
      <span
        className="riq-anim-ellipsis inline-block"
        style={{ animationDelay: "0.2s" }}
      >
        .
      </span>
      <span
        className="riq-anim-ellipsis inline-block"
        style={{ animationDelay: "0.4s" }}
      >
        .
      </span>
    </>
  );
}

function LoadingInner() {
  const router = useRouter();
  const { state } = useQuestionnaire();

  const [elapsed, setElapsed] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);
  const reportId = useMemo(() => newReportId(), []);

  // Generate + save the report on mount so /r/[id] can read it back once the
  // step animation completes. In the LIVE path this would POST to /api/estimate
  // and store the response in Supabase (Q4 → b). For now: mock generator +
  // localStorage with 90-day expiresAt.
  useEffect(() => {
    const detection = loadDetection();
    const report = generateReport({
      id: reportId,
      questionnaire: state,
      detection,
    });
    saveReport(report);
    trackEvent("report_generated", {
      reportId: report.id,
      ping: report.ping,
      style: report.styleLabel,
      budgetCap: report.budgetCap,
      totalEstimate: report.totalEstimate,
      headlineTone: report.headlineTone,
    });
  }, [reportId, state]);

  useEffect(() => {
    let raf = 0;
    const started = performance.now();
    const tick = (now: number) => {
      const e = now - started;
      setElapsed(e);

      let acc = 0;
      let step = STEPS.length;
      for (let i = 0; i < STEPS.length; i++) {
        acc += STEPS[i].duration;
        if (e < acc) {
          step = i;
          break;
        }
      }
      setCurrentStep(step);

      if (e < TOTAL_MS) {
        raf = requestAnimationFrame(tick);
      } else {
        router.push(`/r/${reportId}`);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reportId, router]);

  const progressPct = Math.min(100, Math.round((elapsed / TOTAL_MS) * 100));
  const remainingSec = Math.max(0, Math.round((TOTAL_MS - elapsed) / 1000));

  return (
    <div className="relative min-h-screen bg-bg-primary overflow-hidden">
      {/* Ambient warm gradient blobs */}
      <div
        className="riq-anim-drift absolute pointer-events-none"
        style={{
          top: "-200px",
          left: "-100px",
          width: "700px",
          height: "700px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(196,169,138,0.35), transparent 60%)",
        }}
      />
      <div
        className="riq-anim-drift-2 absolute pointer-events-none"
        style={{
          bottom: "-180px",
          right: "-120px",
          width: "800px",
          height: "800px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(139,111,92,0.28), transparent 60%)",
        }}
      />
      <div
        className="riq-anim-drift-3 absolute pointer-events-none"
        style={{
          top: "40%",
          left: "30%",
          width: "500px",
          height: "500px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(240,232,220,0.6), transparent 55%)",
        }}
      />

      {/* Nav */}
      <nav className="relative z-10 px-12 py-6 flex items-center justify-between">
        <Link href="/" className="font-serif text-[22px] font-medium">
          Room<span className="text-accent-default">IQ.</span>
        </Link>
        <div className="font-mono text-[11px] text-text-tertiary tracking-widest">
          生成中 · 請稍候
        </div>
      </nav>

      {/* Center */}
      <div className="relative z-10 h-[calc(100vh-96px)] flex flex-col items-center justify-center px-12">
        {/* Orb */}
        <div className="relative mb-12">
          <div
            className="riq-anim-pulse absolute rounded-full"
            style={{
              inset: "-32px",
              background:
                "radial-gradient(circle, rgba(196,169,138,0.5), transparent 70%)",
            }}
          />
          <div
            className="riq-anim-pulse absolute rounded-full"
            style={{
              inset: "-16px",
              background:
                "radial-gradient(circle, rgba(139,111,92,0.4), transparent 65%)",
              animationDelay: "0.3s",
            }}
          />
          <div
            className="relative w-24 h-24 rounded-full flex items-center justify-center"
            style={{
              background:
                "linear-gradient(135deg, var(--color-accent-light) 0%, var(--color-accent-default) 60%, var(--color-accent-active) 100%)",
              boxShadow:
                "0 20px 40px rgba(139,111,92,0.35), inset 0 -8px 20px rgba(92,71,56,0.4)",
            }}
          >
            <svg
              width={40}
              height={40}
              viewBox="0 0 24 24"
              fill="none"
              stroke="#F7F3EE"
              strokeWidth={1.5}
            >
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              <path d="M9 22V12h6v10" />
            </svg>
          </div>
        </div>

        <div className="font-mono text-[11px] text-accent-default tracking-widest mb-4">
          RoomIQ · 分析引擎
        </div>

        <h1 className="font-serif text-[52px] font-normal leading-[1.1] tracking-tight text-center mb-4 max-w-[720px]">
          正在整理你的
          <em className="italic text-accent-default">專屬報告</em>
          <EllipsisDots />
        </h1>
        <p className="text-base text-text-secondary text-center max-w-[480px] mb-14">
          別關掉頁面。這通常需要 30 秒左右，我們在比對 342 筆同區案例。
        </p>

        {/* Progress bar */}
        <div className="w-[640px] max-w-full mb-10">
          <div className="flex justify-between items-baseline mb-2.5">
            <div className="font-mono text-[11px] text-text-secondary tracking-wider">
              整體進度
            </div>
            <div className="font-mono text-[13px] font-semibold text-accent-default">
              {progressPct}%
            </div>
          </div>
          <div
            className="relative h-2 rounded-full overflow-hidden"
            style={{
              background: "rgba(255,255,255,0.6)",
              border: "1px solid var(--color-border-subtle)",
            }}
          >
            <div
              className="absolute left-0 top-0 h-full rounded-full transition-[width] duration-150"
              style={{
                width: `${progressPct}%`,
                background:
                  "linear-gradient(90deg, var(--color-accent-light), var(--color-accent-default))",
                boxShadow: "0 0 12px rgba(139,111,92,0.3)",
              }}
            />
          </div>
        </div>

        {/* Step list */}
        <div
          className="w-[640px] max-w-full rounded-lg px-7 py-6 shadow-sm"
          style={{
            background: "rgba(255,255,255,0.6)",
            backdropFilter: "blur(12px)",
            WebkitBackdropFilter: "blur(12px)",
            border: "1px solid var(--color-border-subtle)",
          }}
        >
          <div className="flex flex-col gap-3.5">
            {STEPS.map((s, i) => {
              const done = i < currentStep;
              const active = i === currentStep;
              return (
                <div
                  key={s.label}
                  className={cn(
                    "flex items-center gap-3.5",
                    done && "riq-anim-check-in",
                    !done && !active && "opacity-50",
                  )}
                >
                  {done ? (
                    <div className="w-5.5 h-5.5 bg-success rounded-full flex items-center justify-center shrink-0">
                      <CheckIcon />
                    </div>
                  ) : active ? (
                    <div
                      className="w-5.5 h-5.5 bg-accent-default rounded-full flex items-center justify-center shrink-0"
                      style={{
                        boxShadow: "0 0 0 4px rgba(139,111,92,0.16)",
                      }}
                    >
                      <div className="riq-anim-pulse w-2 h-2 bg-white rounded-full" />
                    </div>
                  ) : (
                    <div className="w-5.5 h-5.5 rounded-full shrink-0 border-[1.5px] border-border-default" />
                  )}
                  <div className="flex-1">
                    <div
                      className={cn(
                        "text-[14px]",
                        active ? "font-semibold" : "font-medium",
                        active
                          ? "text-text-primary"
                          : done
                            ? "text-text-primary"
                            : "text-text-secondary",
                      )}
                    >
                      {s.label}
                      {active && <EllipsisDots />}
                    </div>
                    {active && (
                      <div className="text-[11px] text-text-tertiary mt-0.5">
                        剩約 {remainingSec} 秒
                      </div>
                    )}
                  </div>
                  <div
                    className={cn(
                      "font-mono text-[11px]",
                      done
                        ? "text-text-tertiary"
                        : active
                          ? "text-accent-default font-semibold"
                          : "text-text-tertiary",
                    )}
                  >
                    {done
                      ? `${(s.duration / 1000).toFixed(1)}s`
                      : active
                        ? "進行中"
                        : ""}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Fun fact */}
        <div className="mt-10 max-w-[540px] text-center">
          <div className="font-mono text-[10px] text-text-tertiary tracking-widest mb-2">
            你知道嗎
          </div>
          <div className="font-serif italic text-lg font-normal leading-normal text-text-secondary">
            「台北市 25–30 坪的日式無印案例，2026 年上半年平均落在{" "}
            <span className="not-italic font-semibold text-accent-default">
              115 萬
            </span>
            ，比去年略降 4%。」
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LoadingPage() {
  return (
    <QuestionnaireProvider>
      <LoadingInner />
    </QuestionnaireProvider>
  );
}
