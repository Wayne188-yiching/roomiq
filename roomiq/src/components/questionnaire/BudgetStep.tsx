"use client";

import { useQuestionnaire } from "@/lib/questionnaire/store";
import type { AreaKey, StyleKey } from "@/lib/questionnaire/types";
import { QuestionnaireHeader } from "./QuestionnaireHeader";
import { StepShell } from "./StepShell";
import { StepFooter } from "./StepFooter";
import { cn } from "@/lib/utils";

const AREA_LABELS: Record<AreaKey, string> = {
  living: "客廳",
  master: "主臥室",
  kitchen: "廚房",
  bath: "衛浴",
  guest: "客臥",
  study: "書房",
  kids: "小孩房",
  balcony: "陽台 / 玄關",
};

const STYLE_LABELS: Record<StyleKey, string> = {
  japandi: "日式無印",
  nordic: "北歐",
  modern: "現代簡約",
  industrial: "工業風",
};

const PRESETS = [
  { value: 800_000, label: "$ 800K" },
  { value: 1_000_000, label: "$ 1M" },
  { value: 1_200_000, label: "$ 1.2M" },
  { value: 1_500_000, label: "$ 1.5M" },
  { value: 2_000_000, label: "$ 2M" },
];

const MIN = 500_000;
const MAX = 2_500_000;

type Props = { onBack: () => void; onNext: () => void };

export function BudgetStep({ onBack, onNext }: Props) {
  const { state, dispatch } = useQuestionnaire();
  const { size, areas, style, budget } = state;
  const pct = ((budget - MIN) / (MAX - MIN)) * 100;
  const perPing = size > 0 ? Math.round(budget / size) : 0;

  return (
    <StepShell header={<QuestionnaireHeader current={4} />}>
      <div className="grid grid-cols-[1fr_480px] min-h-[700px]">
        {/* LEFT — budget input */}
        <div className="px-24 py-22 flex flex-col justify-center">
          <div className="font-mono text-[11px] text-accent-default tracking-widest mb-5">
            問題 04 · 預算上限
          </div>
          <h1 className="font-serif text-[56px] font-normal leading-[1.08] tracking-tight mb-4">
            你能接受的
            <br />
            預算<em className="italic text-accent-default">天花板</em>？
          </h1>
          <p className="text-[15px] text-text-secondary leading-relaxed mb-10 max-w-[480px]">
            誠實的數字才能給你誠實的建議。這個數字只會用來評估「你的預算會不會壓到」，不會外流。
          </p>

          <div className="max-w-[520px]">
            <div className="flex items-baseline gap-1.5 mb-6">
              <div className="text-[22px] text-text-secondary">$</div>
              <input
                type="text"
                inputMode="numeric"
                value={budget.toLocaleString("zh-TW")}
                onChange={(e) => {
                  const raw = e.target.value.replace(/[^0-9]/g, "");
                  const n = Number(raw) || 0;
                  dispatch({
                    type: "SET_BUDGET",
                    value: Math.max(MIN, Math.min(MAX, n)),
                  });
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter") onNext();
                }}
                className="w-[240px] font-serif text-[48px] bg-transparent border-none outline-none text-text-primary"
                style={{ borderBottom: "2px solid var(--color-accent-default)" }}
              />
              <div className="text-[15px] text-text-secondary ml-1">
                / 全屋 · TWD
              </div>
            </div>

            <div
              className="relative h-2 rounded-full mb-4 bg-bg-elevated"
              style={{ border: "1px solid var(--color-border-subtle)" }}
            >
              <div
                className="absolute inset-0 rounded-full"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(139,92,92,0.25) 0%, rgba(184,138,62,0.25) 30%, rgba(92,139,107,0.25) 55%, rgba(92,139,107,0.25) 100%)",
                }}
              />
              <div
                className="absolute left-0 top-0 h-full bg-accent-default rounded-full"
                style={{ width: `${pct}%` }}
              />
              <div
                className="absolute top-1/2 w-6 h-6 bg-bg-elevated rounded-full shadow-md -translate-x-1/2 -translate-y-1/2"
                style={{
                  left: `${pct}%`,
                  border: "3px solid var(--color-accent-default)",
                }}
              />
              <input
                type="range"
                min={MIN}
                max={MAX}
                step={50_000}
                value={budget}
                onChange={(e) =>
                  dispatch({
                    type: "SET_BUDGET",
                    value: Number(e.target.value),
                  })
                }
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                aria-label="預算上限"
              />
            </div>
            <div className="flex justify-between font-mono text-[10px] text-text-tertiary mb-6">
              <span>$ 500K</span>
              <span>$ 1M</span>
              <span>$ 1.5M</span>
              <span>$ 2M+</span>
            </div>

            <div className="flex gap-2 flex-wrap">
              {PRESETS.map((p) => {
                const active = p.value === budget;
                return (
                  <button
                    key={p.value}
                    onClick={() =>
                      dispatch({ type: "SET_BUDGET", value: p.value })
                    }
                    className={cn(
                      "font-sans px-4 py-2.5 rounded-full text-[13px] cursor-pointer transition-colors duration-fast",
                      active
                        ? "bg-accent-default text-white border border-accent-default font-semibold"
                        : "bg-transparent text-text-secondary border border-border-default font-medium hover:border-accent-light hover:text-text-primary",
                    )}
                  >
                    {p.label}
                  </button>
                );
              })}
            </div>
          </div>

          <StepFooter
            onBack={onBack}
            onNext={onNext}
            nextLabel="下一步 · 上傳格局圖"
            showEnterHint={false}
            finalCTA
          />
        </div>

        {/* RIGHT — summary card */}
        <div className="bg-bg-surface px-10 py-12 flex items-center">
          <div className="relative bg-bg-elevated rounded-lg p-8 w-full shadow-sm overflow-hidden">
            <div
              className="absolute top-0 left-0 right-0 h-[3px]"
              style={{
                background:
                  "linear-gradient(90deg, #C4A98A, #8B6F5C, #C4A98A)",
              }}
            />
            <div className="font-mono text-[10px] text-accent-default tracking-widest mb-5">
              你的問卷 · 摘要
            </div>

            <div className="flex flex-col gap-5">
              <div className="flex justify-between pb-4 border-b border-dashed border-border-default">
                <div>
                  <div className="text-[11px] text-text-tertiary tracking-wider mb-0.5">
                    坪數
                  </div>
                  <div className="font-serif text-[22px] font-normal">
                    {size} 坪
                  </div>
                </div>
              </div>
              <div className="flex justify-between pb-4 border-b border-dashed border-border-default">
                <div>
                  <div className="text-[11px] text-text-tertiary tracking-wider mb-0.5">
                    區域
                  </div>
                  <div className="text-[15px] font-medium leading-relaxed">
                    {areas.length > 0
                      ? areas.map((a) => AREA_LABELS[a]).join(" · ")
                      : "尚未選擇"}
                  </div>
                </div>
              </div>
              <div className="flex justify-between pb-4 border-b border-dashed border-border-default">
                <div>
                  <div className="text-[11px] text-text-tertiary tracking-wider mb-0.5">
                    風格
                  </div>
                  <div className="font-serif text-[22px] font-normal">
                    {style ? STYLE_LABELS[style] : "尚未選擇"}
                  </div>
                </div>
              </div>
              <div>
                <div className="text-[11px] text-text-tertiary tracking-wider mb-0.5">
                  預算上限
                </div>
                <div className="font-serif text-[30px] font-normal text-accent-default">
                  $ {budget.toLocaleString("zh-TW")}
                </div>
                <div className="text-caption text-text-secondary mt-1">
                  相當於 $ {perPing.toLocaleString("zh-TW")} / 坪
                </div>
              </div>
            </div>

            <div className="mt-6 p-3.5 bg-success-bg rounded-md flex gap-2.5 items-start">
              <div className="w-5 h-5 bg-success rounded-full flex items-center justify-center shrink-0 mt-0.5">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <div>
                <div className="text-caption font-semibold text-success">
                  預算落在合理區間
                </div>
                <div className="text-[11px] text-text-secondary mt-0.5 leading-normal">
                  你的預算比同類型案例中位數高 12%，做完應該還有餘裕。
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </StepShell>
  );
}
