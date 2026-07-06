"use client";

import { useQuestionnaire } from "@/lib/questionnaire/store";
import type { StyleKey } from "@/lib/questionnaire/types";
import { QuestionnaireHeader } from "./QuestionnaireHeader";
import { StepShell } from "./StepShell";
import { StepFooter } from "./StepFooter";
import { cn } from "@/lib/utils";

type StyleCard = {
  key: StyleKey;
  label: string;
  desc: string;
  price: string;
  preview: React.CSSProperties;
  detail: React.ReactNode;
};

const STYLES: StyleCard[] = [
  {
    key: "japandi",
    label: "日式無印",
    desc: "木質、白牆、留白。簡單但講究材質。",
    price: "$3.8—4.5萬/坪",
    preview: {
      background:
        "linear-gradient(180deg, #F0E8DC 0%, #F0E8DC 55%, #C4A98A 55%, #8B6F5C 100%)",
    },
    detail: (
      <>
        <div className="absolute" style={{ left: "20%", top: "25%", width: "40%", height: "50%", background: "linear-gradient(180deg, #F7F3EE, #EDE8E0)", border: "1px solid rgba(0,0,0,0.05)" }} />
        <div className="absolute" style={{ left: "25%", top: "55%", width: "30%", height: "12%", background: "rgba(196,169,138,0.6)", borderRadius: "2px" }} />
        <div className="absolute" style={{ right: "15%", top: "40%", width: "8%", height: "40%", background: "rgba(92,71,56,0.4)" }} />
      </>
    ),
  },
  {
    key: "nordic",
    label: "北歐",
    desc: "明亮通透、淺色木、綠植點綴。",
    price: "$3.5—4.2萬/坪",
    preview: {
      background:
        "linear-gradient(180deg, #F7F3EE 0%, #F7F3EE 55%, #E4DBCC 55%, #C4A98A 100%)",
    },
    detail: (
      <>
        <div className="absolute" style={{ left: "15%", top: "30%", width: "25%", height: "40%", background: "#DDE6DE", borderRadius: "2px" }} />
        <div className="absolute" style={{ right: "15%", top: "20%", width: "30%", height: "60%", background: "#F7F3EE", border: "1px solid rgba(0,0,0,0.05)" }} />
        <div className="absolute" style={{ right: "25%", top: "50%", width: "10%", height: "20%", background: "#A89E90", borderRadius: "50% 50% 0 0" }} />
      </>
    ),
  },
  {
    key: "modern",
    label: "現代簡約",
    desc: "俐落線條、灰階為主、機能導向。",
    price: "$4.0—5.0萬/坪",
    preview: {
      background:
        "linear-gradient(180deg, #EDE8E0 0%, #EDE8E0 50%, #A89E90 50%, #6B5F55 100%)",
    },
    detail: (
      <>
        <div className="absolute" style={{ left: "10%", top: "25%", width: "80%", height: "6%", background: "#2C2620" }} />
        <div className="absolute" style={{ left: "20%", top: "42%", width: "60%", height: "12%", background: "rgba(31,26,21,0.4)", borderRadius: "3px" }} />
        <div className="absolute" style={{ right: "10%", top: "20%", width: "15%", height: "8%", background: "rgba(196,169,138,0.6)", borderRadius: "50%" }} />
      </>
    ),
  },
  {
    key: "industrial",
    label: "工業風",
    desc: "水泥、金屬、外露管線。粗獷有味道。",
    price: "$3.2—4.0萬/坪",
    preview: {
      background:
        "linear-gradient(180deg, #6B5F55 0%, #6B5F55 40%, #A89E90 40%, #8B6F5C 100%)",
    },
    detail: (
      <>
        <div className="absolute" style={{ left: "5%", top: "15%", width: "90%", height: "20%", background: "repeating-linear-gradient(90deg, rgba(0,0,0,0.15), rgba(0,0,0,0.15) 2px, transparent 2px, transparent 20px)" }} />
        <div className="absolute" style={{ left: "25%", top: "45%", width: "20%", height: "30%", background: "#2C2620" }} />
        <div className="absolute" style={{ right: "20%", top: "40%", width: "8%", height: "35%", background: "#C4A98A" }} />
      </>
    ),
  },
];

type Props = { onBack: () => void; onNext: () => void };

export function StyleStep({ onBack, onNext }: Props) {
  const { state, dispatch } = useQuestionnaire();
  const style = state.style;

  return (
    <StepShell header={<QuestionnaireHeader current={3} />}>
      <div className="px-24 py-16 min-h-[700px]">
        <div className="max-w-[1100px] mx-auto">
          <div className="font-mono text-[11px] text-accent-default tracking-widest mb-5">
            問題 03 · 空間氣氛
          </div>
          <h1 className="font-serif text-[56px] font-normal leading-[1.08] tracking-tight mb-4">
            你的家想要<em className="italic text-accent-default">什麼氣氛</em>？
          </h1>
          <p className="text-[15px] text-text-secondary leading-relaxed mb-10 max-w-[560px]">
            先選一個主風格，我們會用它比對相似案例的實際花費。細節可以在報告出來後再微調。
          </p>

          <div className="grid grid-cols-4 gap-4">
            {STYLES.map((s) => {
              const isSelected = style === s.key;
              return (
                <button
                  key={s.key}
                  type="button"
                  onClick={() => dispatch({ type: "SET_STYLE", value: s.key })}
                  className={cn(
                    "relative bg-bg-elevated rounded-lg overflow-hidden text-left cursor-pointer transition-all duration-fast",
                    isSelected
                      ? "border-2 border-accent-default shadow-md"
                      : "border-[1.5px] border-border-default hover:border-accent-light hover:shadow-sm",
                  )}
                >
                  {isSelected && (
                    <div className="absolute top-3 right-3 z-10 bg-accent-default text-white text-[11px] font-bold px-2.5 py-1 rounded-full">
                      已選
                    </div>
                  )}
                  <div className="h-[220px] relative" style={s.preview}>
                    {s.detail}
                  </div>
                  <div className="px-4.5 py-4">
                    <div className="font-serif text-xl font-normal">{s.label}</div>
                    <div className="text-caption text-text-secondary mt-1 leading-normal">
                      {s.desc}
                    </div>
                    <div className="mt-2.5 flex gap-1.5 items-center">
                      <span className="font-mono text-[10px] text-text-tertiary">
                        參考預算
                      </span>
                      <span className="font-mono text-caption font-semibold">
                        {s.price}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <StepFooter
            onBack={onBack}
            onNext={onNext}
            nextLabel="下一步 · 設定預算"
            nextDisabled={!style}
            showEnterHint={false}
          />
        </div>
      </div>
    </StepShell>
  );
}
