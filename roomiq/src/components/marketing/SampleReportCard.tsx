// Perspective-tilted sample report card that anchors the Landing hero.
// Used both in Landing (right side) and as reference for Report Desktop.

const rooms = [
  {
    name: "客廳 + 餐廳",
    detail: "電視牆 · 天花板 · 木地板",
    amount: "$ 420,000",
    conf: "high" as const,
    swatch: "bg-accent-default",
  },
  {
    name: "主臥室",
    detail: "系統櫃 · 木作 · 油漆",
    amount: "$ 285,000",
    conf: "high" as const,
    swatch: "bg-accent-light",
  },
  {
    name: "廚房",
    detail: "系統廚具 · 檯面 · 水電",
    amount: "$ 240,000",
    conf: "med" as const,
    swatch: "bg-accent-pale border border-accent-light",
  },
  {
    name: "衛浴 × 2",
    detail: "磁磚 · 衛浴設備 · 防水",
    amount: "$ 156,000",
    conf: "high" as const,
    swatch: "bg-info-bg border border-info",
  },
];

const confMeta = {
  high: "bg-success-bg text-success",
  med: "bg-warning-bg text-warning",
} as const;

export function SampleReportCard() {
  return (
    <div
      className="relative bg-bg-elevated rounded-[20px] overflow-hidden"
      style={{
        boxShadow:
          "0 40px 80px rgba(44,38,32,0.14), 0 12px 24px rgba(44,38,32,0.06)",
        transform: "perspective(1600px) rotateY(-6deg) rotateX(2deg)",
      }}
    >
      {/* Wood grain top ribbon */}
      <div
        className="h-1.5"
        style={{
          background:
            "linear-gradient(90deg, #C4A98A 0%, #8B6F5C 25%, #5C4738 50%, #8B6F5C 75%, #C4A98A 100%)",
        }}
      />

      {/* Header */}
      <div className="px-8 pt-6 pb-5 border-b border-border-subtle">
        <div className="flex justify-between items-baseline mb-2">
          <div className="font-mono text-[10px] tracking-widest text-accent-default">
            ROOMIQ · 估算報告
          </div>
          <div className="font-mono text-[10px] text-text-tertiary">
            RE-2026-11284
          </div>
        </div>
        <div className="font-serif text-[26px] font-normal tracking-tight">
          林小姐的家 · 28 坪
        </div>
        <div className="text-caption text-text-secondary mt-0.5">
          台北市 · 日式無印風 · 全屋翻新
        </div>
      </div>

      {/* Total budget */}
      <div
        className="px-8 py-6"
        style={{
          background:
            "linear-gradient(180deg, rgba(240,232,220,0.4), transparent)",
        }}
      >
        <div className="font-mono text-[10px] tracking-widest text-text-tertiary mb-1.5">
          總預算估算 · TOTAL
        </div>
        <div className="flex items-baseline gap-3">
          <div className="font-serif text-[44px] font-normal tracking-tight text-text-primary">
            $ 1,180,000
          </div>
          <div className="text-caption text-text-tertiary">± 8%</div>
        </div>
        {/* Range bar */}
        <div className="mt-3.5 relative h-2 bg-bg-surface rounded-full">
          <div
            className="absolute top-0 h-full rounded-full"
            style={{
              left: "12%",
              right: "22%",
              background:
                "linear-gradient(90deg, var(--color-accent-light), var(--color-accent-default))",
            }}
          />
          <div
            className="absolute -top-0.5 w-3.5 h-3.5 bg-bg-elevated rounded-full shadow-sm"
            style={{
              left: "34%",
              border: "2px solid var(--color-accent-default)",
            }}
          />
        </div>
        <div className="flex justify-between mt-1.5 font-mono text-[10px] text-text-tertiary">
          <span>$ 1.05M</span>
          <span>$ 1.30M</span>
        </div>
      </div>

      {/* Rooms */}
      <div className="px-8 py-5 flex flex-col gap-3">
        {rooms.map((r) => (
          <div
            key={r.name}
            className="grid grid-cols-[20px_1fr_auto_auto] gap-3 items-center"
          >
            <div className={`w-2 h-2 rounded-sm ${r.swatch}`} />
            <div>
              <div className="text-[13px] font-semibold">{r.name}</div>
              <div className="text-[11px] text-text-tertiary">{r.detail}</div>
            </div>
            <div className="font-mono text-[14px] font-medium">{r.amount}</div>
            <div
              className={`text-[9px] font-bold tracking-wider px-1.5 py-0.5 rounded-full ${confMeta[r.conf]}`}
            >
              {r.conf.toUpperCase()}
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="px-8 py-4 bg-bg-primary flex justify-between items-center border-t border-border-subtle">
        <div className="font-mono text-[10px] tracking-widest text-text-tertiary">
          SAMPLE · 你的可能不一樣
        </div>
        <div className="font-serif text-[14px] font-medium text-accent-default">
          RoomIQ.tw
        </div>
      </div>
    </div>
  );
}
