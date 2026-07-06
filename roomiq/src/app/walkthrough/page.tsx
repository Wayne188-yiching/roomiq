"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Landing } from "@/components/marketing/Landing";
import { cn } from "@/lib/utils";

type StepDef = {
  key: string;
  chip: string;
  title: string;
  body: string;
  spotlight: React.ReactNode;
};

const STEPS: StepDef[] = [
  {
    key: "upload",
    chip: "STEP 1 / 4 · 上傳",
    title: "先把格局圖給我",
    body: "建案 DM 上的平面圖、手繪都可以。我們的 AI 會辨識房間分佈，你不用自己標。",
    spotlight: (
      <>
        <div className="w-14 h-14 bg-accent-pale rounded-full inline-flex items-center justify-center mb-4">
          <svg
            width={26}
            height={26}
            viewBox="0 0 24 24"
            fill="none"
            stroke="#8B6F5C"
            strokeWidth={1.75}
          >
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12" />
          </svg>
        </div>
        <div className="font-serif text-h3 mb-1.5">拖放你的格局圖</div>
        <div className="text-[13px] text-text-tertiary">
          支援 PDF · PNG · JPG · 建案 DM 手繪都行
        </div>
      </>
    ),
  },
  {
    key: "areas",
    chip: "STEP 2 / 4 · 確認坪數",
    title: "確認每個房間的大小",
    body: "AI 抓到的房間比例大概正確，你可以微調成實際坪數，一定會反映到報告裡。",
    spotlight: (
      <>
        <div className="font-serif text-h3 mb-1.5">確認坪數與區域</div>
        <div className="text-[13px] text-text-tertiary">
          客廳 · 主臥 · 廚房 · 衛浴——每一項都可以手動改
        </div>
      </>
    ),
  },
  {
    key: "style",
    chip: "STEP 3 / 4 · 選風格",
    title: "說出你想要的樣子",
    body: "從無印、北歐、工業風、日式中選一個，同時說出預算天花板。",
    spotlight: (
      <>
        <div className="font-serif text-h3 mb-1.5">風格與預算</div>
        <div className="text-[13px] text-text-tertiary">
          選一個最貼近你想法的風格 + 預算上限
        </div>
      </>
    ),
  },
  {
    key: "report",
    chip: "STEP 4 / 4 · 看報告",
    title: "拿到你的估算報告",
    body: "五區塊拆解、附信心區間標示。可以截圖、可以直接發給設計師比對。",
    spotlight: (
      <>
        <div className="font-serif text-h3 mb-1.5">報告 30 秒後上桌</div>
        <div className="text-[13px] text-text-tertiary">
          總預算 · 房間拆解 · 健康度 · 下一步
        </div>
      </>
    ),
  },
];

function ArrowRight() {
  return (
    <svg
      width={14}
      height={14}
      viewBox="0 0 24 24"
      fill="none"
      stroke="#2C2620"
      strokeWidth={2.5}
    >
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

export default function WalkthroughPage() {
  const router = useRouter();
  const [i, setI] = useState(0);
  const step = STEPS[i];
  const total = STEPS.length;
  const isLast = i === total - 1;

  const skip = () => router.push("/");
  const next = () => {
    if (isLast) router.push("/estimate/questionnaire");
    else setI((v) => v + 1);
  };
  const prev = () => setI((v) => Math.max(0, v - 1));

  return (
    <div className="relative min-h-screen">
      {/* Blurred landing behind */}
      <div
        className="pointer-events-none select-none"
        style={{ filter: "blur(3px)", opacity: 0.85 }}
      >
        <Landing />
      </div>

      {/* Dim overlay */}
      <div
        className="fixed inset-0"
        style={{
          background: "rgba(31, 26, 21, 0.55)",
          backdropFilter: "blur(2px)",
          WebkitBackdropFilter: "blur(2px)",
        }}
      />

      {/* Spotlight card (mimics upload zone / focus area for the step) */}
      <div
        className="fixed left-1/2 -translate-x-1/2 z-30"
        style={{ top: "260px", width: "640px" }}
      >
        <div
          className="bg-bg-elevated rounded-lg text-center"
          style={{
            border: "2px dashed var(--color-accent-light)",
            padding: "40px",
            boxShadow:
              "0 0 0 6px rgba(196,169,138,0.24), 0 24px 60px rgba(0,0,0,0.35)",
          }}
        >
          {step.spotlight}
        </div>

        {/* Tooltip below spotlight */}
        <div className="relative mt-6 ml-auto mr-10 max-w-[380px]">
          <div
            className="absolute right-[60px] w-0 h-0"
            style={{
              top: "-10px",
              borderLeft: "10px solid transparent",
              borderRight: "10px solid transparent",
              borderBottom: "10px solid var(--color-bg-inverse)",
            }}
          />
          <div
            className="bg-bg-inverse text-text-inverse rounded-lg px-6 py-6"
            style={{ boxShadow: "var(--shadow-lg)" }}
          >
            <div className="flex justify-between items-center mb-3">
              <div className="font-mono text-[11px] tracking-widest text-accent-light">
                {step.chip}
              </div>
              <button
                onClick={skip}
                className="font-mono text-[11px] text-[rgba(247,243,238,0.5)] cursor-pointer hover:text-text-inverse transition-colors duration-fast"
              >
                跳過導覽 ×
              </button>
            </div>
            <div className="font-serif text-h3 tracking-tight mb-2">
              {step.title}
            </div>
            <div className="text-[13.5px] text-[rgba(247,243,238,0.78)] leading-relaxed mb-5">
              {step.body}
            </div>
            <div className="flex gap-1.5 items-center">
              {STEPS.map((_, idx) => (
                <div
                  key={idx}
                  className={cn(
                    "w-6 h-[3px] rounded-[2px]",
                    idx === i
                      ? "bg-accent-light"
                      : "bg-[rgba(247,243,238,0.2)]",
                  )}
                />
              ))}
              <div className="flex-1" />
              {i > 0 && (
                <button
                  onClick={prev}
                  className="bg-transparent text-[rgba(247,243,238,0.6)] text-caption cursor-pointer px-2 py-1.5 hover:text-text-inverse transition-colors duration-fast"
                >
                  上一步
                </button>
              )}
              <button
                onClick={next}
                className="bg-accent-light text-text-primary rounded-md px-5 py-2.5 font-sans text-[13px] font-semibold cursor-pointer inline-flex items-center gap-1.5 hover:bg-accent-default hover:text-white transition-colors duration-fast"
              >
                {isLast ? "開始" : "下一步"}
                <ArrowRight />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Top-right skip button */}
      <div className="fixed top-6 right-12 z-40 flex gap-2">
        <button
          onClick={skip}
          className="font-sans text-text-inverse text-[13px] font-medium px-4 py-2.5 rounded-full cursor-pointer transition-colors duration-fast"
          style={{
            background: "rgba(255,255,255,0.12)",
            border: "1px solid rgba(255,255,255,0.2)",
            backdropFilter: "blur(8px)",
            WebkitBackdropFilter: "blur(8px)",
          }}
        >
          跳過導覽
        </button>
      </div>

      {/* Bottom step indicator bar */}
      <div
        className="fixed left-1/2 -translate-x-1/2 bottom-10 z-40 flex items-center gap-5 px-5 py-3 rounded-full"
        style={{
          background: "rgba(31,26,21,0.9)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          border: "1px solid rgba(255,255,255,0.08)",
          boxShadow: "var(--shadow-lg)",
        }}
      >
        <div className="font-mono text-[11px] tracking-widest text-[rgba(247,243,238,0.5)]">
          導覽
        </div>
        <div className="flex items-center gap-3.5">
          {["上傳格局圖", "確認坪數", "選風格", "看報告"].map((label, idx) => (
            <div key={label} className="flex items-center gap-3.5">
              <button
                onClick={() => setI(idx)}
                className="flex items-center gap-1.5 cursor-pointer"
              >
                <div
                  className={cn(
                    "w-6 h-6 rounded-full flex items-center justify-center font-mono text-[11px] font-bold transition-all duration-fast",
                    idx === i
                      ? "bg-accent-light text-text-primary"
                      : "bg-transparent text-[rgba(247,243,238,0.5)] border border-[rgba(247,243,238,0.25)]",
                  )}
                  style={
                    idx === i
                      ? { boxShadow: "0 0 0 3px rgba(196,169,138,0.28)" }
                      : undefined
                  }
                >
                  {idx + 1}
                </div>
                <div
                  className={cn(
                    "text-caption",
                    idx === i
                      ? "text-text-inverse font-semibold"
                      : "text-[rgba(247,243,238,0.5)]",
                  )}
                >
                  {label}
                </div>
              </button>
              {idx < 3 && (
                <div className="w-6 h-px bg-[rgba(247,243,238,0.15)]" />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Fallback link kept for keyboard/screen-reader users */}
      <Link
        href="/"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        回首頁
      </Link>
    </div>
  );
}
