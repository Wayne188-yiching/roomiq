import Link from "next/link";
import { Button } from "@/components/ui";
import { SiteNav } from "./SiteNav";
import { SampleReportCard } from "./SampleReportCard";

function CheckMini({ stroke = "#5C8B6B" }: { stroke?: string }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke={stroke}
      strokeWidth={2}
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function ArrowRight({ stroke = "#fff" }: { stroke?: string }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke={stroke}
      strokeWidth={2}
    >
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

function HeroLeft() {
  return (
    <div>
      <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-bg-elevated/70 border border-border-default rounded-full mb-8">
        <span className="w-1.5 h-1.5 bg-success rounded-full" />
        <span className="font-mono text-[11px] tracking-wider text-text-secondary">
          已服務 12,483 位屋主
        </span>
      </div>

      <h1 className="font-serif text-[72px] leading-[1.02] tracking-tight mb-6">
        你的裝修費用，
        <br />
        不再是
        <em className="italic text-accent-default">黑箱</em>。
      </h1>

      <p className="text-lg leading-relaxed text-text-secondary mb-10 max-w-[480px]">
        上傳格局圖、回答四個問題，我們比對{" "}
        <strong className="text-text-primary font-semibold">34,000+ 筆</strong>{" "}
        台灣真實裝修案例，30 秒生成一份你能拿去找設計師的報告。
      </p>

      <div className="flex flex-col gap-3 mb-10 max-w-[460px]">
        {[
          { strong: "告別「先做再說」", rest: " — 拆解到每個房間、每項工程" },
          { strong: "看得懂的信心區間", rest: " — 每筆費用都有 ±% 精準度標示" },
          { strong: "議價時你有底氣", rest: " — 報告可直接帶去比對設計師報價" },
        ].map((p) => (
          <div key={p.strong} className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-accent-pale flex items-center justify-center shrink-0 mt-0.5">
              <CheckMini stroke="#8B6F5C" />
            </div>
            <div className="text-[15px] text-text-primary">
              <strong className="font-semibold">{p.strong}</strong>
              <span className="text-text-secondary">{p.rest}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="flex gap-3 items-center mb-6">
        <Link href="/estimate/questionnaire">
          <Button size="xl">
            開始估算我的房子
            <ArrowRight />
          </Button>
        </Link>
        <Button variant="secondary" size="lg">
          看範例報告
        </Button>
      </div>

      <div className="flex items-center gap-4 text-caption text-text-tertiary">
        <span className="inline-flex items-center gap-1.5">
          <CheckMini />
          免費使用
        </span>
        <span className="inline-flex items-center gap-1.5">
          <CheckMini />
          不用註冊
        </span>
        <span className="inline-flex items-center gap-1.5">
          <CheckMini />
          30 秒完成
        </span>
      </div>
    </div>
  );
}

function HeroRight() {
  return (
    <div className="relative">
      {/* Floating pill: budget health */}
      <div
        className="absolute -top-5 -left-6 bg-bg-elevated px-3.5 py-2.5 rounded-full text-caption font-semibold flex items-center gap-2 z-30"
        style={{ boxShadow: "var(--shadow-md)" }}
      >
        <span className="w-2 h-2 bg-success rounded-full" />
        預算充裕 · 剩餘 12%
      </div>
      {/* Floating pill: 30s */}
      <div
        className="absolute right-[-32px] top-[40%] bg-accent-default text-white px-3.5 py-2.5 rounded-full text-caption font-semibold flex items-center gap-2 z-30"
        style={{ boxShadow: "var(--shadow-md)" }}
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#fff"
          strokeWidth="2"
        >
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
        30 秒生成
      </div>

      <SampleReportCard />

      {/* Bottom-left floating pill */}
      <div
        className="absolute -bottom-5 left-8 bg-bg-elevated rounded-lg px-4 py-3 text-caption flex items-center gap-3 z-30"
        style={{ boxShadow: "var(--shadow-md)" }}
      >
        <div className="w-8 h-8 bg-success-bg rounded-full flex items-center justify-center">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#5C8B6B"
            strokeWidth="2.5"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <div>
          <div className="font-semibold text-[13px]">已比對 342 筆同區案例</div>
          <div className="text-[11px] text-text-tertiary">
            來源：台北市 6 個月內裝修行情
          </div>
        </div>
      </div>
    </div>
  );
}

function SocialProof() {
  return (
    <section className="relative max-w-[1296px] mx-auto mt-12 px-12 py-10 border-t border-border-default">
      <div className="text-center font-mono text-[11px] tracking-widest text-text-tertiary uppercase mb-8">
        被以下媒體與設計師社群認可
      </div>
      <div className="grid grid-cols-5 gap-10 items-center justify-items-center opacity-55">
        <div className="font-serif text-xl font-medium tracking-tight">
          數位時代
        </div>
        <div className="font-sans text-lg font-bold tracking-wide">
          100室內設計
        </div>
        <div className="font-serif italic text-[22px]">TechCrunch</div>
        <div className="font-sans text-lg font-bold tracking-tight">
          Bella 儂儂
        </div>
        <div className="font-mono text-base font-medium tracking-tight">
          /dcard 居家板
        </div>
      </div>

      {/* Stats */}
      <div className="mt-14 grid grid-cols-4 bg-bg-elevated border border-border-default rounded-lg overflow-hidden">
        {[
          { value: "12,483", label: "已服務屋主" },
          { value: "34,182", label: "案例資料庫" },
          { value: "±8", suffix: "%", label: "平均估算誤差" },
          { value: "4.8", suffix: " / 5", label: "用戶滿意度" },
        ].map((s, i) => (
          <div
            key={s.label}
            className={
              "py-7 px-8" +
              (i < 3 ? " border-r border-border-subtle" : "")
            }
          >
            <div className="font-serif text-[40px] font-normal tracking-tight">
              {s.value}
              {s.suffix && (
                <span className="text-xl text-text-tertiary">{s.suffix}</span>
              )}
            </div>
            <div className="text-caption text-text-tertiary mt-0.5">
              {s.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    {
      n: "01",
      title: "上傳格局圖",
      body: "建案給的 PDF、手繪也可以。AI 會辨識房間分佈。",
    },
    {
      n: "02",
      title: "確認坪數",
      body: "每個房間的坪數確認一下，AI 抓不準可以手動改。",
    },
    {
      n: "03",
      title: "選風格與預算",
      body: "從無印、北歐、工業風選一個，說出你的預算天花板。",
    },
    {
      n: "04",
      title: "拿到你的報告",
      body: "五區塊詳細估算，能截圖傳給家人、能帶去找設計師。",
      dark: true,
    },
  ];

  return (
    <section className="relative max-w-[1296px] mx-auto px-12 pt-24 pb-20">
      <div className="text-center mb-16">
        <div className="font-mono text-[11px] tracking-widest text-accent-default uppercase mb-3">
          怎麼運作
        </div>
        <h2 className="font-serif text-[44px] tracking-tight mb-3">
          四個步驟，一份報告
        </h2>
        <p className="text-base text-text-secondary max-w-[480px] mx-auto">
          從上傳到出報告，中間只有你會想回答的問題。
        </p>
      </div>

      <div className="grid grid-cols-4 gap-5">
        {steps.map((s) => (
          <div
            key={s.n}
            className={
              "rounded-lg p-7 border relative " +
              (s.dark
                ? "bg-text-primary text-text-inverse border-transparent"
                : "bg-bg-elevated border-border-default")
            }
          >
            <div className="font-serif text-[40px] font-normal text-accent-light leading-none mb-4">
              {s.n}
            </div>
            <div className="text-base font-semibold mb-2">{s.title}</div>
            <div
              className={
                "text-[13px] leading-relaxed " +
                (s.dark ? "text-[rgba(247,243,238,0.7)]" : "text-text-secondary")
              }
            >
              {s.body}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function CtaFooter() {
  return (
    <section className="relative mt-10">
      <div
        className="max-w-[1200px] mx-auto mb-20 px-18 py-20 bg-text-primary text-text-inverse rounded-xl text-center relative overflow-hidden"
        style={{
          padding: "80px 72px",
        }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at top, rgba(196,169,138,0.24), transparent 60%)",
          }}
        />
        <div className="relative">
          <h2 className="font-serif text-[48px] tracking-tight mb-4">
            你的下一步
            <em className="italic text-accent-light">，比想像更清楚</em>
          </h2>
          <p className="text-base text-[rgba(247,243,238,0.7)] max-w-[480px] mx-auto mb-8">
            30 秒後你會拿到一份能截圖分享、能帶去比稿的估算報告。
          </p>
          <Link href="/estimate/questionnaire">
            <button
              className="font-sans bg-accent-light text-text-primary border-none px-8 py-5 rounded-md text-base font-semibold cursor-pointer inline-flex items-center gap-2.5"
              style={{ boxShadow: "var(--shadow-md)" }}
            >
              開始估算我的房子
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#2C2620"
                strokeWidth="2"
              >
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </button>
          </Link>
          <div className="font-mono text-[11px] text-[rgba(247,243,238,0.4)] mt-5 tracking-wider">
            免費 · 不用註冊 · 30 秒
          </div>
        </div>
      </div>
    </section>
  );
}

export function Landing() {
  return (
    <div className="relative min-h-screen bg-bg-primary text-text-primary overflow-hidden">
      {/* Ambient wood texture */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at top right, rgba(196,169,138,0.18), transparent 55%), radial-gradient(ellipse at bottom left, rgba(139,111,92,0.08), transparent 60%)",
        }}
      />
      <SiteNav />

      {/* Hero */}
      <section className="relative max-w-[1296px] mx-auto px-12 pt-10 pb-20 grid grid-cols-[1fr_1.05fr] gap-18 items-center">
        <HeroLeft />
        <HeroRight />
      </section>

      <SocialProof />
      <HowItWorks />
      <CtaFooter />
    </div>
  );
}
