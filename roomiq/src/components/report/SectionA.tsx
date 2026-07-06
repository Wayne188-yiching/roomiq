import type { Group, Report } from "@/lib/schemas/report";
import { ConfidenceTag } from "@/components/ui";
import { cn } from "@/lib/utils";

const groupHeaderBg: Record<Group["kind"], string> = {
  living: "bg-accent-pale",
  master: "bg-bg-surface",
  kitchen: "bg-bg-surface",
  bath: "bg-bg-surface",
  bedroom: "bg-bg-surface",
  study: "bg-bg-surface",
  other: "bg-bg-surface",
};

function GroupHeader({ group }: { group: Group }) {
  return (
    <div
      className={cn(
        "px-8 py-3.5 flex items-center justify-between border-t border-b border-border-subtle",
        groupHeaderBg[group.kind],
      )}
    >
      <div className="flex items-center gap-2.5">
        <div
          className="w-1.5 h-5 rounded-[2px]"
          style={{ background: group.swatch }}
        />
        <div className="font-serif text-lg font-medium">{group.title}</div>
        <div className="text-[11px] text-text-secondary">
          {group.ping > 0 && `${group.ping} 坪 · `}
          {group.itemCount} 個項目
          {group.requiresSiteMeasure && (
            <>
              {" · "}
              <span className="text-warning font-semibold">建議現場丈量</span>
            </>
          )}
        </div>
      </div>
      <div className="font-mono text-[15px] font-semibold">
        $ {group.subtotal.toLocaleString("zh-TW")}
      </div>
    </div>
  );
}

export function SectionA({ report }: { report: Report }) {
  return (
    <section className="bg-bg-elevated rounded-lg border border-border-default shadow-sm overflow-hidden">
      <div className="px-8 pt-7 pb-5">
        <div className="font-mono text-[10px] text-accent-default tracking-widest">
          A · 費用明細
        </div>
        <h2 className="font-serif text-[26px] font-normal tracking-tight mt-1 mb-1.5">
          拆到每個房間、每項工程
        </h2>
        <p className="text-[13px] text-text-secondary">
          每筆費用旁邊都有 <strong className="font-semibold">信心區間</strong>——
          我們對數字有多有把握。信心低的部分建議現場丈量。
        </p>
      </div>

      {/* Header row */}
      <div className="px-8 py-3 bg-bg-surface grid grid-cols-[32px_2fr_1.5fr_1fr_100px_90px] gap-4 items-center font-mono text-[10px] text-text-tertiary tracking-widest uppercase">
        <div />
        <div>區域 · 項目</div>
        <div>材料 / 說明</div>
        <div>單價</div>
        <div className="text-right">小計</div>
        <div className="text-center">信心</div>
      </div>

      {report.groups.map((group) => (
        <div key={group.kind}>
          <GroupHeader group={group} />
          {group.items.map((item, i) => (
            <div
              key={item.id}
              className={cn(
                "px-8 py-3.5 grid grid-cols-[32px_2fr_1.5fr_1fr_100px_90px] gap-4 items-center",
                i < group.items.length - 1 &&
                  "border-b border-dashed border-border-subtle",
              )}
            >
              <div className="w-5 h-5 bg-bg-surface rounded-sm" />
              <div>
                <div className="text-[13px] font-semibold">{item.title}</div>
                {item.hint && (
                  <div className="text-[11px] text-text-tertiary">
                    {item.hint}
                  </div>
                )}
              </div>
              <div className="text-[12px] text-text-secondary">
                {item.material ?? "—"}
              </div>
              <div className="font-mono text-[12px] text-text-secondary">
                {item.unitPrice ?? "—"}
              </div>
              <div className="font-mono text-[14px] font-medium text-right">
                $ {item.subtotal.toLocaleString("zh-TW")}
              </div>
              <div className="text-center">
                <ConfidenceTag level={item.confidence} showRange={false} />
              </div>
            </div>
          ))}
        </div>
      ))}

      {/* Total */}
      <div className="px-8 py-5 bg-bg-inverse text-text-inverse flex justify-between items-baseline">
        <div>
          <div className="font-mono text-[10px] text-[rgba(247,243,238,0.5)] tracking-widest">
            全部合計 · {report.totalItemCount} 個項目
          </div>
          <div className="text-caption text-[rgba(247,243,238,0.7)] mt-0.5">
            整體信心 · 高 ({report.confidenceMix.high} 項) · 中 (
            {report.confidenceMix.med} 項) · 低 ({report.confidenceMix.low} 項)
          </div>
        </div>
        <div className="font-serif text-[36px] font-normal tracking-tight">
          $ {report.totalEstimate.toLocaleString("zh-TW")}
        </div>
      </div>
    </section>
  );
}
