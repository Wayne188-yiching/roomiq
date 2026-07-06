"use client";

import { useQuestionnaire } from "@/lib/questionnaire/store";
import { QuestionnaireHeader } from "./QuestionnaireHeader";
import { StepShell } from "./StepShell";
import { StepFooter } from "./StepFooter";
import { cn } from "@/lib/utils";

const PRESETS = [15, 22, 28, 35, 45];
const MIN = 10;
const MAX = 60;

type Props = { onNext: () => void };

export function SizeStep({ onNext }: Props) {
  const { state, dispatch } = useQuestionnaire();
  const { size } = state;
  const pct = ((size - MIN) / (MAX - MIN)) * 100;

  return (
    <StepShell header={<QuestionnaireHeader current={1} />}>
      <div className="grid grid-cols-2 min-h-[700px]">
        {/* LEFT — question */}
        <div className="px-24 py-22 flex flex-col justify-center">
          <div className="font-mono text-[11px] text-accent-default tracking-widest mb-5">
            問題 01 · 空間規模
          </div>
          <h1 className="font-serif text-[56px] font-normal leading-[1.08] tracking-tight mb-4">
            這個房子
            <br />
            大約幾坪？
          </h1>
          <p className="text-[15px] text-text-secondary leading-relaxed mb-12 max-w-[380px]">
            如果你已經上傳過格局圖，我們已經自動幫你抓好了。不確定的話可以參考權狀或建案 DM。
          </p>

          <div className="max-w-[460px]">
            <div className="flex justify-between items-baseline mb-5">
              <label className="text-caption font-semibold text-text-secondary tracking-wider">
                室內實坪
              </label>
              <div className="flex items-baseline gap-2">
                <input
                  type="number"
                  min={MIN}
                  max={MAX}
                  value={size}
                  onChange={(e) =>
                    dispatch({
                      type: "SET_SIZE",
                      value: Math.max(
                        MIN,
                        Math.min(MAX, Number(e.target.value) || MIN),
                      ),
                    })
                  }
                  onKeyDown={(e) => {
                    if (e.key === "Enter") onNext();
                  }}
                  className="w-[72px] font-serif text-[44px] text-right bg-transparent border-none border-b-2 border-accent-default outline-none text-text-primary"
                  style={{ borderBottom: "2px solid var(--color-accent-default)" }}
                />
                <div className="text-lg text-text-secondary">坪</div>
              </div>
            </div>

            <div
              className="relative h-2 bg-bg-elevated rounded-full"
              style={{ border: "1px solid var(--color-border-subtle)" }}
            >
              <div
                className="absolute left-0 top-0 bottom-0 rounded-full"
                style={{
                  width: `${pct}%`,
                  background:
                    "linear-gradient(90deg, var(--color-accent-light), var(--color-accent-default))",
                }}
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
                value={size}
                onChange={(e) =>
                  dispatch({ type: "SET_SIZE", value: Number(e.target.value) })
                }
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                aria-label="室內實坪"
              />
            </div>
            <div className="flex justify-between mt-2.5 font-mono text-[11px] text-text-tertiary">
              <span>10 坪</span>
              <span>30 坪</span>
              <span>60 坪</span>
            </div>

            <div className="mt-6 flex gap-2">
              {PRESETS.map((p) => (
                <button
                  key={p}
                  onClick={() => dispatch({ type: "SET_SIZE", value: p })}
                  className={cn(
                    "font-sans px-3.5 py-2 rounded-full text-caption transition-colors duration-fast cursor-pointer",
                    p === size
                      ? "bg-accent-default text-white border border-accent-default font-semibold"
                      : "bg-transparent text-text-secondary border border-border-default font-medium hover:border-accent-light hover:text-text-primary",
                  )}
                >
                  {p} 坪
                </button>
              ))}
            </div>
          </div>

          <StepFooter
            onNext={onNext}
            nextLabel="下一步 · 選擇區域"
            showEnterHint
          />
        </div>

        {/* RIGHT — ambient blueprint */}
        <div
          className="relative overflow-hidden"
          style={{
            background:
              "linear-gradient(135deg, var(--color-accent-pale) 0%, var(--color-bg-surface) 100%)",
          }}
        >
          <div
            className="absolute inset-24 rounded-lg backdrop-blur-md"
            style={{
              border: "1.5px solid var(--color-accent-light)",
              background: "rgba(255,255,255,0.4)",
            }}
          >
            <div className="absolute top-5 left-5 right-5 flex justify-between items-baseline pb-3 border-b border-dashed border-accent-light">
              <div className="font-mono text-[10px] text-accent-hover tracking-widest">
                你的空間 · {size} 坪
              </div>
              <div className="font-mono text-[10px] text-accent-hover">
                {(size * 3.30579).toFixed(1)} m²
              </div>
            </div>
            <div className="absolute top-16 inset-x-8 bottom-8 grid grid-cols-[1.4fr_1fr] grid-rows-[1.4fr_1fr] gap-2">
              <div
                className="rounded-md p-3"
                style={{
                  background: "rgba(255,255,255,0.7)",
                  border: "1px solid var(--color-accent-light)",
                }}
              >
                <div className="font-serif text-xl">客廳</div>
                <div className="font-mono text-[11px] text-accent-hover">
                  {(size * 0.3).toFixed(1)} 坪
                </div>
              </div>
              <div
                className="rounded-md p-3 row-span-2"
                style={{
                  background: "rgba(255,255,255,0.7)",
                  border: "1px solid var(--color-accent-light)",
                }}
              >
                <div className="font-serif text-xl">主臥</div>
                <div className="font-mono text-[11px] text-accent-hover">
                  {(size * 0.22).toFixed(1)} 坪
                </div>
                <div
                  className="mt-[60%] rounded-sm p-2"
                  style={{
                    background: "rgba(255,255,255,0.6)",
                    border: "1px dashed var(--color-accent-light)",
                  }}
                >
                  <div className="font-serif text-base">主浴</div>
                  <div className="font-mono text-[10px] text-accent-hover">
                    {(size * 0.06).toFixed(1)} 坪
                  </div>
                </div>
              </div>
              <div
                className="rounded-md p-2.5"
                style={{
                  background: "rgba(255,255,255,0.55)",
                  border: "1px dashed var(--color-accent-light)",
                }}
              >
                <div className="font-serif text-base">廚房</div>
                <div className="font-mono text-[10px] text-accent-hover">
                  {(size * 0.11).toFixed(1)} 坪
                </div>
              </div>
            </div>
          </div>
          <div className="absolute bottom-10 right-10 font-mono text-[10px] text-accent-hover tracking-widest">
            SCALE 1 : 100
          </div>
        </div>
      </div>
    </StepShell>
  );
}
