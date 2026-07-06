import type { RefCase, Report } from "@/lib/schemas/report";

// Purely-CSS placeholder illustrations mimicking Unsplash-style rooms.
// Different per case index so the three cards don't look identical.
function CaseIllustration({ index, gradient }: { index: number; gradient: string }) {
  return (
    <div
      className="aspect-[4/3] relative overflow-hidden"
      style={{ background: gradient }}
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, transparent 55%, rgba(139,111,92,0.45) 100%)",
        }}
      />
      {index === 0 && (
        <>
          <div
            className="absolute bg-[#FEFCF9]"
            style={{
              left: "18%",
              top: "12%",
              width: "32%",
              height: "45%",
              border: "1px solid #C4A98A",
            }}
          />
          <div
            className="absolute bg-[#EDE8E0]"
            style={{
              left: "12%",
              bottom: "18%",
              width: "55%",
              height: "20%",
              borderRadius: "4px 4px 0 0",
            }}
          />
          <div
            className="absolute"
            style={{
              right: "20%",
              top: "20%",
              width: "6%",
              height: "22%",
              background:
                "linear-gradient(180deg, transparent 0%, transparent 70%, #A89E90 70%)",
              borderRadius: "0 0 50% 50%",
            }}
          />
        </>
      )}
      {index === 1 && (
        <>
          <div
            className="absolute bg-[#FEFCF9]"
            style={{
              left: "10%",
              right: "10%",
              top: "20%",
              height: "40%",
              border: "1px solid #A89E90",
              borderRadius: "2px",
            }}
          />
          <div
            className="absolute"
            style={{
              left: "15%",
              top: "30%",
              width: "25%",
              height: "20%",
              background: "linear-gradient(180deg, #6B5F55, #2C2620)",
              borderRadius: "3px",
            }}
          />
          <div
            className="absolute bg-[#F7F3EE]"
            style={{
              left: "15%",
              right: "15%",
              bottom: "12%",
              height: "20%",
              border: "1px solid #C4A98A",
            }}
          />
        </>
      )}
      {index === 2 && (
        <>
          <div
            className="absolute bg-[#F7F3EE]"
            style={{
              left: "8%",
              right: "8%",
              top: "45%",
              height: "8%",
              border: "1px solid rgba(0,0,0,0.05)",
            }}
          />
          <div
            className="absolute"
            style={{
              left: "8%",
              right: "8%",
              top: "53%",
              bottom: "15%",
              background: "linear-gradient(180deg, #8B6F5C, #5C4738)",
            }}
          />
          <div
            className="absolute"
            style={{
              left: "20%",
              top: "20%",
              width: "20%",
              height: "18%",
              background: "rgba(196,169,138,0.5)",
              border: "1px solid rgba(139,111,92,0.3)",
            }}
          />
        </>
      )}
    </div>
  );
}

function CaseCard({ ref, index }: { ref: RefCase; index: number }) {
  return (
    <div className="rounded-md overflow-hidden border border-border-default">
      <CaseIllustration index={index} gradient={ref.gradient} />
      <div className="p-4">
        <div className="flex justify-between items-baseline mb-1">
          <div className="font-serif text-lg font-medium">{ref.name}</div>
          <div className="font-mono text-[11px] text-accent-default font-semibold">
            $ {(ref.budget / 1_000_000).toFixed(2)}M
          </div>
        </div>
        <div className="text-[11px] text-text-tertiary mb-2.5">
          {ref.ping} 坪 · {ref.bedrooms} · {ref.styleLabel}
        </div>
        <div className="flex gap-1.5 flex-wrap">
          {ref.tags.map((t) => (
            <span
              key={t}
              className="bg-accent-pale text-accent-default text-[10px] font-semibold px-2 py-0.5 rounded-full"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function SectionD({ report }: { report: Report }) {
  return (
    <section className="bg-bg-elevated rounded-lg p-8 border border-border-default shadow-sm">
      <div className="mb-6">
        <div className="font-mono text-[10px] text-accent-default tracking-widest">
          D · 風格參考
        </div>
        <h2 className="font-serif text-[26px] font-normal tracking-tight mt-1 mb-1.5">
          你選的{report.styleLabel}，長這樣
        </h2>
        <p className="text-[13px] text-text-secondary">
          從我們資料庫裡挑出 {report.refCases.length}{" "}
          個坪數與風格相近的案例。可以帶去給設計師當溝通參考。
        </p>
      </div>
      <div className="grid grid-cols-3 gap-4">
        {report.refCases.map((r, i) => (
          <CaseCard key={r.name} ref={r} index={i} />
        ))}
      </div>
    </section>
  );
}
