"use client";

import { useState } from "react";
import {
  Button,
  Card,
  Input,
  Slider,
  ProgressStep,
  PhaseTag,
  StatusTag,
  ConfidenceTag,
  UploadZone,
  Tooltip,
  Modal,
} from "@/components/ui";

// Dev-only component showcase. Not linked from Landing.
// Verifies every 8 components render every documented state.

function SectionShell({
  title,
  meta,
  children,
}: {
  title: string;
  meta: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-bg-elevated border border-border-default rounded-lg p-8 mb-4">
      <div className="flex items-baseline justify-between mb-6">
        <div className="font-sans font-semibold text-lg">{title}</div>
        <div className="font-mono text-[11px] text-text-tertiary">{meta}</div>
      </div>
      {children}
    </div>
  );
}

function StateLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="font-mono text-[10px] text-text-tertiary tracking-widest uppercase">
      {children}
    </div>
  );
}

export default function UIShowcasePage() {
  const [ping, setPing] = useState(28);
  const [budget, setBudget] = useState(1200);
  const [modalCenter, setModalCenter] = useState(false);
  const [modalSheet, setModalSheet] = useState(false);

  return (
    <main className="min-h-screen bg-bg-primary text-text-primary">
      <div className="max-w-[1296px] mx-auto px-12 py-16">
        <div className="mb-4 font-mono text-label uppercase tracking-widest text-accent-default">
          RoomIQ · Design System · Dev showcase
        </div>
        <h1 className="mb-4 font-serif text-h1 font-normal leading-none tracking-tight">
          8 個核心元件 · <em className="italic text-accent-default">所有 State</em>
        </h1>
        <p className="mb-12 max-w-xl text-body text-text-secondary">
          此頁面僅供開發 QA 使用，不會在正式 flow 中露出。用來 diff 每個元件是否貼近
          00 Design System.dc.html 的視覺基準。
        </p>

        {/* BUTTON */}
        <SectionShell
          title="Button"
          meta="Primary / Secondary / Ghost × Default · Hover · Active · Disabled"
        >
          <div className="grid grid-cols-[120px_repeat(4,1fr)] gap-5 items-center pb-3 border-b border-border-subtle mb-5">
            <div />
            <StateLabel>Default</StateLabel>
            <StateLabel>Hover (force)</StateLabel>
            <StateLabel>Active (force)</StateLabel>
            <StateLabel>Disabled</StateLabel>
          </div>
          {(["primary", "secondary", "ghost"] as const).map((variant) => (
            <div
              key={variant}
              className="grid grid-cols-[120px_repeat(4,1fr)] gap-5 items-center mb-5"
            >
              <div className="text-[13px] font-semibold capitalize">
                {variant}
              </div>
              <Button variant={variant}>開始估算</Button>
              {/* Simulate hover via className override — showcase only */}
              <Button variant={variant} className="[&]:bg-accent-hover">
                開始估算
              </Button>
              <Button variant={variant} className="translate-y-px">
                開始估算
              </Button>
              <Button variant={variant} disabled>
                開始估算
              </Button>
            </div>
          ))}
          <div className="mt-6 pt-5 border-t border-border-subtle flex gap-4 items-center">
            <StateLabel>Sizes</StateLabel>
            <Button size="sm">SM</Button>
            <Button size="md">MD</Button>
            <Button size="lg">LG</Button>
            <Button size="xl">XL · CTA</Button>
          </div>
        </SectionShell>

        {/* CARD */}
        <SectionShell
          title="Card"
          meta="Default · Highlighted · Report (wood-grain)"
        >
          <div className="grid grid-cols-3 gap-5">
            <Card>
              <StateLabel>DEFAULT</StateLabel>
              <div className="font-serif text-h3 mt-3 mb-1.5">主臥室</div>
              <div className="text-caption text-text-secondary">
                木地板 · 系統櫃 · 油漆
              </div>
              <div className="mt-4 font-mono text-xl font-medium">
                $ 285,000
              </div>
            </Card>
            <Card variant="highlighted">
              <div className="font-mono text-[10px] text-accent-default tracking-widest uppercase">
                HIGHLIGHTED · 選取中
              </div>
              <div className="font-serif text-h3 mt-3 mb-1.5">客廳</div>
              <div className="text-caption text-text-secondary">
                電視牆 · 天花板 · 燈具
              </div>
              <div className="mt-4 font-mono text-xl font-medium text-accent-default">
                $ 420,000
              </div>
            </Card>
            <Card variant="report">
              <div className="font-mono text-[10px] text-accent-default tracking-widest uppercase mt-1">
                REPORT · 木紋質感
              </div>
              <div className="font-serif text-h3 mt-3 mb-1.5">總預算估算</div>
              <div className="text-caption text-text-secondary">
                28 坪 · 日式無印 · 全屋翻新
              </div>
              <div className="mt-4 font-serif text-[28px]">$ 1,180,000</div>
            </Card>
          </div>
        </SectionShell>

        {/* INPUT */}
        <SectionShell
          title="Input · Text"
          meta="Default / Focus / Error / Disabled"
        >
          <div className="grid grid-cols-4 gap-5">
            <Input label="房子坪數" defaultValue="28" hint="Default" />
            <Input
              label="房子坪數"
              defaultValue="28"
              hint="Focus (autoFocus)"
              autoFocus
            />
            <Input
              label="房子坪數"
              defaultValue="0"
              error="請輸入大於 0 的數字"
            />
            <Input
              label="房子坪數"
              defaultValue="28"
              disabled
              hint="Disabled"
            />
          </div>
          <div className="mt-8 pt-6 border-t border-border-subtle grid grid-cols-2 gap-8">
            <Slider
              label="預算上限"
              value={budget}
              min={300}
              max={2000}
              onChange={setBudget}
              format={(v) => `$ ${(v * 1000).toLocaleString("zh-TW")}`}
              minLabel="$ 300k"
              maxLabel="$ 2,000k"
            />
            <Slider
              label="坪數"
              value={ping}
              min={10}
              max={60}
              onChange={setPing}
              format={(v) => `${v} 坪`}
              minLabel="10 坪"
              maxLabel="60 坪"
            />
          </div>
        </SectionShell>

        {/* UPLOAD ZONE */}
        <SectionShell
          title="Upload Zone"
          meta="Idle · Drag-over · Uploading · Success"
        >
          <div className="grid grid-cols-4 gap-4">
            <div>
              <UploadZone />
              <StateLabel>
                <div className="text-center mt-2">IDLE (拖檔進來 → dragover)</div>
              </StateLabel>
            </div>
            <div>
              <UploadZone status="dragover" />
              <StateLabel>
                <div className="text-center mt-2">DRAG-OVER</div>
              </StateLabel>
            </div>
            <div>
              <UploadZone
                status="uploading"
                progress={62}
                fileName="格局圖-建案A.pdf"
                fileSize="3.4 MB"
                fileType="PDF"
                eta="約 4 秒"
              />
              <StateLabel>
                <div className="text-center mt-2">UPLOADING</div>
              </StateLabel>
            </div>
            <div>
              <UploadZone status="success" successHint="上傳成功 · 已辨識 5 個房間" />
              <StateLabel>
                <div className="text-center mt-2">SUCCESS</div>
              </StateLabel>
            </div>
          </div>
        </SectionShell>

        {/* PROGRESS STEP */}
        <SectionShell
          title="Progress Step"
          meta="Done · Active · Inactive — Horizontal + Vertical"
        >
          <div className="pb-6 border-b border-border-subtle mb-6">
            <ProgressStep
              steps={[
                { label: "坪數", status: "done" },
                { label: "區域", status: "done" },
                { label: "風格", status: "active" },
                { label: "預算", status: "inactive" },
              ]}
            />
          </div>
          <div className="grid grid-cols-[300px_1fr] gap-10">
            <ProgressStep
              orientation="vertical"
              steps={[
                { label: "上傳平面圖", status: "done", hint: "已完成 · 5 個房間" },
                {
                  label: "確認坪數與區域",
                  status: "active",
                  hint: "進行中",
                },
                { label: "選擇風格與預算", status: "inactive" },
                { label: "查看估算報告", status: "inactive" },
              ]}
            />
          </div>
        </SectionShell>

        {/* TAG / BADGE */}
        <SectionShell title="Tag & Badge" meta="Phase · Status · Confidence">
          <div className="grid grid-cols-3 gap-6">
            <div>
              <StateLabel>PHASE</StateLabel>
              <div className="flex flex-col gap-2 items-start mt-3">
                <PhaseTag tone="accent">拆除</PhaseTag>
                <PhaseTag tone="info">水電</PhaseTag>
                <PhaseTag tone="warning">木作</PhaseTag>
                <PhaseTag tone="success">油漆</PhaseTag>
              </div>
            </div>
            <div>
              <StateLabel>STATUS</StateLabel>
              <div className="flex flex-col gap-2 items-start mt-3">
                <StatusTag tone="success">已完成</StatusTag>
                <StatusTag tone="accent">進行中</StatusTag>
                <StatusTag tone="neutral">未開始</StatusTag>
                <StatusTag tone="error">需注意</StatusTag>
              </div>
            </div>
            <div>
              <StateLabel>CONFIDENCE · 信心區間</StateLabel>
              <div className="flex flex-col gap-2.5 mt-3">
                <div className="flex items-baseline gap-2.5">
                  <span className="font-mono text-[15px] font-medium">
                    $ 285,000
                  </span>
                  <ConfidenceTag level="high" />
                </div>
                <div className="flex items-baseline gap-2.5">
                  <span className="font-mono text-[15px] font-medium">
                    $ 148,000
                  </span>
                  <ConfidenceTag level="med" />
                </div>
                <div className="flex items-baseline gap-2.5">
                  <span className="font-mono text-[15px] font-medium">
                    $ 62,000
                  </span>
                  <ConfidenceTag level="low" />
                </div>
              </div>
            </div>
          </div>
        </SectionShell>

        {/* TOOLTIP */}
        <SectionShell
          title="Tooltip · Walkthrough"
          meta="Bottom · Top · Right — 帶步驟指示"
        >
          <div className="grid grid-cols-3 gap-8 p-10 bg-bg-primary rounded-md">
            <div className="pt-10">
              <Tooltip
                step={1}
                total={4}
                direction="bottom"
                title="先上傳平面圖"
                body="拖曳建案格局圖到虛線框，我們會自動辨識房間分佈。"
                onNext={() => {}}
                onSkip={() => {}}
              />
            </div>
            <div className="pb-10 self-end">
              <Tooltip
                step={2}
                total={4}
                direction="top"
                title="確認坪數"
                body="如果 AI 辨識結果不準，可以手動調整每個房間的坪數。"
                onNext={() => {}}
                onPrev={() => {}}
                onSkip={() => {}}
              />
            </div>
            <div className="pl-5">
              <Tooltip
                step={4}
                total={4}
                direction="right"
                title="看你的報告"
                body="大約 30 秒後你會收到一份可分享的估算報告。"
                onNext={() => {}}
                onSkip={() => {}}
                isLast
              />
            </div>
          </div>
        </SectionShell>

        {/* MODAL */}
        <SectionShell
          title="Modal · Bottom Sheet"
          meta="Center · Bottom slide-in"
        >
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-bg-primary rounded-md p-10 flex items-center justify-center">
              <Button onClick={() => setModalCenter(true)}>開啟 Center Modal</Button>
            </div>
            <div className="bg-bg-primary rounded-md p-10 flex items-center justify-center">
              <Button variant="secondary" onClick={() => setModalSheet(true)}>
                開啟 Bottom Sheet
              </Button>
            </div>
          </div>
        </SectionShell>

        <Modal
          open={modalCenter}
          onClose={() => setModalCenter(false)}
          variant="center"
          ariaLabel="儲存這份報告"
        >
          <div className="font-serif text-h3 mb-2">儲存這份報告</div>
          <div className="text-caption text-text-secondary leading-relaxed mb-5">
            登入後可以永久保存，並在手機上隨時查看。
          </div>
          <div className="flex flex-col gap-2.5">
            <Button variant="secondary" className="w-full">
              以 Google 登入
            </Button>
            <button
              className="w-full font-sans text-caption font-medium rounded-md py-3 text-white"
              style={{ background: "#06C755" }}
            >
              以 LINE 登入
            </button>
          </div>
        </Modal>

        <Modal
          open={modalSheet}
          onClose={() => setModalSheet(false)}
          variant="bottom-sheet"
          ariaLabel="儲存這份報告"
        >
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 bg-accent-pale rounded-md flex items-center justify-center shrink-0">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#8B6F5C"
                strokeWidth={1.75}
              >
                <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
                <polyline points="17 21 17 13 7 13 7 21" />
              </svg>
            </div>
            <div className="flex-1">
              <div className="text-[14px] font-semibold">儲存這份報告</div>
              <div className="text-caption text-text-tertiary mt-0.5">
                登入後永久保存
              </div>
            </div>
            <Button size="sm">登入</Button>
          </div>
        </Modal>
      </div>
    </main>
  );
}
