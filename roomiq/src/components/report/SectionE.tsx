import type { Report } from "@/lib/schemas/report";

export function SectionE({ report }: { report: Report }) {
  return (
    <section
      className="rounded-lg p-8 border border-border-default shadow-sm"
      style={{
        background: "linear-gradient(135deg, #F0E8DC 0%, #EDE8E0 100%)",
      }}
    >
      <div className="mb-6">
        <div className="font-mono text-[10px] text-accent-default tracking-widest">
          E · 下一步建議
        </div>
        <h2 className="font-serif text-[26px] font-normal tracking-tight mt-1 mb-1.5">
          拿到這份報告後，可以⋯
        </h2>
        <p className="text-[13px] text-text-secondary">
          從最小步驟開始。這些不需要花錢，但能大幅降低你被亂報價的機率。
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {report.nextActions.map((a) => (
          <div
            key={a.step}
            className="bg-bg-elevated rounded-md p-5 flex gap-4 items-start"
          >
            <div className="w-10 h-10 bg-accent-default rounded-full flex items-center justify-center text-white font-serif text-lg font-medium shrink-0">
              {a.step}
            </div>
            <div>
              <div className="text-[14px] font-semibold mb-1">{a.title}</div>
              <div className="text-caption text-text-secondary leading-relaxed">
                {a.body}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 p-5 bg-bg-inverse text-text-inverse rounded-md flex justify-between items-center">
        <div>
          <div className="font-serif text-lg font-normal">
            {report.outroCta.title}
          </div>
          <div className="text-caption text-[rgba(247,243,238,0.6)] mt-0.5">
            {report.outroCta.body}
          </div>
        </div>
        <button className="bg-accent-light text-text-primary border-none px-5 py-3 rounded-md font-sans text-[13px] font-semibold cursor-pointer hover:bg-white transition-colors duration-fast">
          {report.outroCta.action}
        </button>
      </div>
    </section>
  );
}
