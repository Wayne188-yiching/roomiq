"use client";

import { useQuestionnaire } from "@/lib/questionnaire/store";
import type { AreaKey } from "@/lib/questionnaire/types";
import { QuestionnaireHeader } from "./QuestionnaireHeader";
import { StepShell } from "./StepShell";
import { StepFooter } from "./StepFooter";
import { cn } from "@/lib/utils";

const AREAS: {
  key: AreaKey;
  label: string;
  detail: string;
  icon: React.ReactNode;
}[] = [
  {
    key: "living",
    label: "客廳",
    detail: "電視牆 · 天花板 · 地板",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#8B6F5C" strokeWidth="1.75">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
  },
  {
    key: "master",
    label: "主臥室",
    detail: "系統櫃 · 木作 · 油漆",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#8B6F5C" strokeWidth="1.75">
        <path d="M2 4v16M22 4v16M2 12h20M2 4h20M6 12v8" />
      </svg>
    ),
  },
  {
    key: "kitchen",
    label: "廚房",
    detail: "系統廚具 · 檯面 · 水電",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#8B6F5C" strokeWidth="1.75">
        <path d="M6 2v6M18 2v6M6 22V10M18 22V10M2 8h20" />
      </svg>
    ),
  },
  {
    key: "bath",
    label: "衛浴 × 2",
    detail: "磁磚 · 衛浴設備 · 防水",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#8B6F5C" strokeWidth="1.75">
        <path d="M4 12h16v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" />
        <path d="M8 12V6a3 3 0 1 1 6 0" />
      </svg>
    ),
  },
  {
    key: "guest",
    label: "客臥",
    detail: "床架 · 衣櫃 · 油漆",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#8B6F5C" strokeWidth="1.75">
        <rect x="3" y="8" width="18" height="10" rx="1.5" />
        <path d="M3 14h18" />
      </svg>
    ),
  },
  {
    key: "study",
    label: "書房",
    detail: "書櫃 · 書桌 · 燈具",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#8B6F5C" strokeWidth="1.75">
        <path d="M4 19V5a1 1 0 0 1 1-1h6v16H5a1 1 0 0 1-1-1z" />
        <path d="M20 19V5a1 1 0 0 0-1-1h-6v16h6a1 1 0 0 0 1-1z" />
      </svg>
    ),
  },
  {
    key: "kids",
    label: "小孩房",
    detail: "系統櫃 · 書桌 · 塗鴉牆",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#8B6F5C" strokeWidth="1.75">
        <circle cx="12" cy="8" r="3" />
        <path d="M6 21a6 6 0 0 1 12 0" />
      </svg>
    ),
  },
  {
    key: "balcony",
    label: "陽台 / 玄關",
    detail: "收納 · 玄關櫃 · 洗衣區",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#8B6F5C" strokeWidth="1.75">
        <rect x="3" y="4" width="18" height="16" rx="1.5" />
        <path d="M3 14h18M12 4v10" />
      </svg>
    ),
  },
];

type Props = { onBack: () => void; onNext: () => void };

export function AreasStep({ onBack, onNext }: Props) {
  const { state, dispatch } = useQuestionnaire();
  const selected = state.areas;
  const total = AREAS.length;
  const areaPct = Math.round((selected.length / total) * 100);
  const allSelected = selected.length === total;

  return (
    <StepShell header={<QuestionnaireHeader current={2} />}>
      <div className="px-24 py-18 min-h-[700px]">
        <div className="max-w-[1000px] mx-auto">
          <div className="font-mono text-[11px] text-accent-default tracking-widest mb-5">
            問題 02 · 裝修範圍
          </div>
          <h1 className="font-serif text-[56px] font-normal leading-[1.08] tracking-tight mb-4">
            想裝修
            <em className="italic text-accent-default">哪些區域</em>？
          </h1>
          <p className="text-[15px] text-text-secondary leading-relaxed mb-12 max-w-[560px]">
            可以複選。如果整屋翻新選「全部」；如果只做局部更新，選需要的區域就好。
          </p>

          <div className="grid grid-cols-4 gap-4 mb-6">
            {AREAS.map((a) => {
              const isSelected = selected.includes(a.key);
              return (
                <button
                  key={a.key}
                  type="button"
                  onClick={() => dispatch({ type: "TOGGLE_AREA", value: a.key })}
                  className={cn(
                    "relative bg-bg-elevated rounded-lg p-6 text-left transition-all duration-fast cursor-pointer",
                    isSelected
                      ? "border-2 border-accent-default shadow-sm"
                      : "border-[1.5px] border-border-default hover:border-accent-light hover:shadow-sm",
                  )}
                >
                  {isSelected && (
                    <div className="absolute top-3 right-3 w-5.5 h-5.5 bg-accent-default rounded-full flex items-center justify-center">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </div>
                  )}
                  <div className="w-11 h-11 bg-accent-pale rounded-md flex items-center justify-center mb-4">
                    {a.icon}
                  </div>
                  <div className="font-serif text-xl font-normal">{a.label}</div>
                  <div className="text-caption text-text-secondary mt-0.5">
                    {a.detail}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Summary bar */}
          <div className="flex items-center justify-between py-4 px-5 bg-info-bg border border-info/20 rounded-md mb-2">
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 bg-info rounded-full flex items-center justify-center">
                <span className="text-white text-[11px] font-bold">
                  {selected.length}
                </span>
              </div>
              <div className="text-[13px] font-semibold text-info">
                已選擇 {selected.length} 個區域 · 佔全屋 {areaPct}%
              </div>
            </div>
            <button
              type="button"
              onClick={() =>
                dispatch({
                  type: "SELECT_ALL_AREAS",
                  all: allSelected ? [] : AREAS.map((a) => a.key),
                })
              }
              className="bg-transparent border border-info text-info px-3 py-1.5 rounded-full text-caption font-semibold cursor-pointer hover:bg-info hover:text-white transition-colors duration-fast"
            >
              {allSelected ? "取消全選" : `全選 ${total} 個區域`}
            </button>
          </div>

          <StepFooter
            onBack={onBack}
            onNext={onNext}
            nextLabel="下一步 · 選風格"
            nextDisabled={selected.length === 0}
            showEnterHint={false}
          />
        </div>
      </div>
    </StepShell>
  );
}
