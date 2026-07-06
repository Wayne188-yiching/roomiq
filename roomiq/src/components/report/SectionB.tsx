import type { Report } from "@/lib/schemas/report";

// Pure-SVG donut chart. Simpler and lighter than pulling in Recharts for a
// single donut. Legend + values on the right.
function Donut({ dist }: { dist: Report["distribution"] }) {
  let offset = 25;    // start at top (rotate -90)
  return (
    <div className="relative w-[220px] h-[220px]">
      <svg width={220} height={220} viewBox="0 0 42 42">
        <circle cx={21} cy={21} r={15.915} fill="#fff" />
        {dist.map((d) => {
          const dash = `${d.pct} ${100 - d.pct}`;
          const dashoffset = offset;
          offset -= d.pct;
          return (
            <circle
              key={d.label}
              cx={21}
              cy={21}
              r={15.915}
              fill="transparent"
              stroke={d.color}
              strokeWidth={9}
              strokeDasharray={dash}
              strokeDashoffset={dashoffset}
              transform="rotate(-90 21 21)"
            />
          );
        })}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <div className="font-mono text-[10px] text-text-tertiary tracking-widest">
          合計
        </div>
        <div className="font-serif text-2xl font-normal">
          {(
            dist.reduce((s, d) => s + d.amount, 0) / 1_000_000
          ).toFixed(2)}
          M
        </div>
        <div className="text-[10px] text-text-tertiary">TWD</div>
      </div>
    </div>
  );
}

export function SectionB({ report }: { report: Report }) {
  return (
    <section className="bg-bg-elevated rounded-lg p-8 border border-border-default shadow-sm">
      <div className="flex items-baseline justify-between mb-6">
        <div>
          <div className="font-mono text-[10px] text-accent-default tracking-widest">
            B · 預算分佈
          </div>
          <h2 className="font-serif text-[26px] font-normal tracking-tight mt-1">
            錢會花在哪
          </h2>
        </div>
        <div className="flex gap-1 bg-bg-surface rounded-md p-1">
          <button className="bg-bg-elevated text-text-primary border-none px-3 py-1.5 rounded-sm text-[11px] font-semibold cursor-pointer shadow-xs">
            按房間
          </button>
          <button className="bg-transparent text-text-secondary border-none px-3 py-1.5 rounded-sm text-[11px] font-medium cursor-pointer hover:text-text-primary transition-colors duration-fast">
            按工種
          </button>
        </div>
      </div>

      <div className="grid grid-cols-[220px_1fr] gap-10 items-center">
        <Donut dist={report.distribution} />
        <div className="flex flex-col gap-2.5">
          {report.distribution.map((d) => (
            <div
              key={d.label}
              className="grid grid-cols-[14px_1fr_auto_auto] gap-3 items-center"
            >
              <div
                className="w-3 h-3 rounded-[3px]"
                style={{ background: d.color }}
              />
              <div className="text-[13px] font-medium">{d.label}</div>
              <div className="font-mono text-[13px] font-medium">
                $ {d.amount.toLocaleString("zh-TW")}
              </div>
              <div className="font-mono text-[11px] text-text-tertiary min-w-11 text-right">
                {d.pct}%
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
