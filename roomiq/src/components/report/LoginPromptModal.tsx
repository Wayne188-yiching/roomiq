"use client";

import { useEffect } from "react";
import { cn } from "@/lib/utils";

type Props = {
  open: boolean;
  onClose: () => void;
  onGoogle?: () => void;
  onLine?: () => void;
  className?: string;
};

function CloseIcon() {
  return (
    <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <line x1={18} y1={6} x2={6} y2={18} />
      <line x1={6} y1={6} x2={18} y2={18} />
    </svg>
  );
}

function GoogleGlyph() {
  return (
    <svg width={18} height={18} viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
    </svg>
  );
}

function LineGlyph() {
  return (
    <svg width={18} height={18} viewBox="0 0 24 24" fill="#fff" aria-hidden="true">
      <path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63h2.386c.346 0 .627.285.627.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.27.173-.51.43-.594.06-.023.136-.033.199-.033.195 0 .375.104.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63.346 0 .628.285.628.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.63 0 .344-.282.629-.629.629M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314" />
    </svg>
  );
}

// Non-blocking bottom-anchored modal. ESC closes; clicking backdrop closes.
// Only reachable via explicit user action from report sidebar / nav.
export function LoginPromptModal({
  open,
  onClose,
  onGoogle,
  onLine,
  className,
}: Props) {
  useEffect(() => {
    if (!open) return;
    const h = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="儲存這份報告"
      className="fixed inset-0 z-40 flex items-end justify-center pointer-events-none"
    >
      {/* Soft dim overlay (only lower 50% is dimmed per design) */}
      <button
        onClick={onClose}
        aria-label="關閉"
        className="absolute inset-0 pointer-events-auto cursor-default"
        style={{
          background:
            "linear-gradient(180deg, transparent 0%, transparent 50%, rgba(31,26,21,0.35) 100%)",
        }}
      />

      <div
        role="document"
        className={cn(
          "relative w-full max-w-[560px] mx-4 mb-8 rounded-xl bg-bg-elevated pointer-events-auto",
          "wood-grain-top overflow-hidden border border-border-default",
          className,
        )}
        style={{
          boxShadow:
            "0 30px 80px rgba(31,26,21,0.28), 0 8px 24px rgba(31,26,21,0.16)",
        }}
      >
        <button
          onClick={onClose}
          aria-label="關閉"
          className="absolute top-4 right-4 w-8 h-8 bg-bg-surface border-none rounded-full flex items-center justify-center text-text-secondary cursor-pointer hover:bg-border-default transition-colors duration-fast"
        >
          <CloseIcon />
        </button>

        <div className="px-10 pt-8 pb-7">
          <div className="flex items-start gap-5">
            <div
              className="w-14 h-14 bg-accent-pale rounded-md flex items-center justify-center shrink-0"
              style={{
                boxShadow: "inset 0 -3px 6px rgba(139,111,92,0.15)",
              }}
            >
              <svg width={26} height={26} viewBox="0 0 24 24" fill="none" stroke="#8B6F5C" strokeWidth={1.75}>
                <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
                <polyline points="17 21 17 13 7 13 7 21" />
                <polyline points="7 3 7 8 15 8" />
              </svg>
            </div>
            <div className="flex-1">
              <div className="font-mono text-[10px] text-accent-default tracking-widest mb-1.5">
                別讓報告消失
              </div>
              <h3 className="font-serif text-[26px] font-normal tracking-tight m-0 mb-2">
                儲存這份報告
              </h3>
              <p className="text-[13.5px] text-text-secondary leading-relaxed m-0">
                登入 30 秒，永久保存這份報告 · 手機隨時查看 ·
                之後可以直接更新裝修進度追蹤。
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-2.5">
            <button
              onClick={onGoogle}
              className="w-full bg-bg-elevated border-[1.5px] border-border-default text-text-primary py-3.5 px-5 rounded-md font-sans text-[14px] font-medium cursor-pointer flex items-center justify-center gap-3 hover:bg-bg-surface transition-colors duration-fast"
            >
              <GoogleGlyph />
              以 Google 帳號繼續
            </button>
            <button
              onClick={onLine}
              className="w-full text-white py-3.5 px-5 rounded-md font-sans text-[14px] font-semibold cursor-pointer flex items-center justify-center gap-3 hover:opacity-90 transition-opacity duration-fast"
              style={{ background: "#06C755", border: "1.5px solid #06C755" }}
            >
              <LineGlyph />
              以 LINE 帳號繼續
            </button>
          </div>

          <div className="mt-5 flex items-center gap-2.5">
            <div className="flex-1 h-px bg-border-subtle" />
            <div className="font-mono text-[10px] text-text-tertiary tracking-widest">
              OR
            </div>
            <div className="flex-1 h-px bg-border-subtle" />
          </div>

          <div className="mt-4 text-center">
            <button
              onClick={onClose}
              className="bg-transparent border-none text-text-secondary font-sans text-[13px] font-medium cursor-pointer py-2 hover:text-text-primary transition-colors duration-fast"
            >
              先不用了，繼續看報告 →
            </button>
            <div className="text-[11px] text-text-tertiary mt-0.5">
              報告連結 90 天內都有效，隨時可以回來登入
            </div>
          </div>
        </div>

        <div className="px-10 py-3.5 bg-bg-primary border-t border-border-subtle flex items-center justify-between">
          <div className="flex items-center gap-2 text-[11px] text-text-tertiary">
            <svg width={12} height={12} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <rect x={3} y={11} width={18} height={11} rx={2} />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
            我們不會發廣告信、不會分享你的資料
          </div>
          <a href="#" className="text-[11px] text-accent-default underline cursor-pointer">
            隱私政策
          </a>
        </div>
      </div>
    </div>
  );
}
