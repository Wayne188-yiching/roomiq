"use client";

import type { DragEvent, ChangeEvent } from "react";
import { useRef, useState } from "react";
import { cn } from "@/lib/utils";

type Status = "idle" | "dragover" | "uploading" | "success";

type Props = {
  status?: Status;
  progress?: number;         // 0..100 (uploading)
  fileName?: string;         // uploading / success
  fileSize?: string;         // e.g. "3.4 MB"
  fileType?: string;         // e.g. "PDF"
  successHint?: string;      // e.g. "已辨識 5 個房間"
  eta?: string;              // uploading, e.g. "約 4 秒"
  onFileSelect?: (file: File) => void;
  accept?: string;
  className?: string;
};

function UploadIcon({ stroke }: { stroke: string }) {
  return (
    <svg
      width="36"
      height="36"
      viewBox="0 0 24 24"
      fill="none"
      stroke={stroke}
      strokeWidth={1.5}
    >
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <path d="M17 8l-5-5-5 5" />
      <path d="M12 3v12" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="#fff"
      strokeWidth={3}
      className="w-3 h-3"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

export function UploadZone({
  status: statusProp,
  progress = 0,
  fileName,
  fileSize,
  fileType = "PDF",
  successHint,
  eta,
  onFileSelect,
  accept = "image/png,image/jpeg,application/pdf",
  className,
}: Props) {
  const [internalStatus, setInternalStatus] = useState<Status>("idle");
  const inputRef = useRef<HTMLInputElement>(null);
  const status = statusProp ?? internalStatus;

  const handleDragEnter = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (!statusProp) setInternalStatus("dragover");
  };
  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (!statusProp) setInternalStatus("idle");
  };
  const handleDragOver = (e: DragEvent<HTMLDivElement>) => e.preventDefault();
  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (!statusProp) setInternalStatus("idle");
    const file = e.dataTransfer.files?.[0];
    if (file) onFileSelect?.(file);
  };
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) onFileSelect?.(file);
  };
  const handleClick = () => inputRef.current?.click();

  // ── UPLOADING ──
  if (status === "uploading") {
    return (
      <div
        className={cn(
          "border-[1.5px] border-border-default rounded-lg p-6 bg-bg-elevated h-[200px]",
          "flex flex-col justify-between",
          className,
        )}
      >
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-11 bg-accent-pale border border-border-default rounded-sm flex items-center justify-center shrink-0">
            <div className="font-mono text-[9px] font-bold text-accent-default">
              {fileType}
            </div>
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-caption font-semibold text-text-primary truncate">
              {fileName ?? "檔案上傳中"}
            </div>
            <div className="text-label text-text-tertiary">
              {fileSize} · 上傳中
            </div>
          </div>
        </div>
        <div>
          <div className="h-1.5 bg-border-subtle rounded-full overflow-hidden">
            <div
              className="h-full bg-accent-default rounded-full transition-[width] duration-fast"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex justify-between mt-1.5 font-mono text-label text-text-tertiary">
            <span>{progress}%</span>
            {eta && <span>{eta}</span>}
          </div>
        </div>
      </div>
    );
  }

  // ── SUCCESS ──
  if (status === "success") {
    return (
      <div
        className={cn(
          "border-[1.5px] border-success rounded-lg p-5 bg-success-bg h-[200px]",
          "flex flex-col justify-between",
          className,
        )}
      >
        <div
          className="h-[100px] rounded-sm relative"
          style={{
            background:
              "repeating-linear-gradient(45deg, #EDE8E0, #EDE8E0 6px, #E4DBCC 6px, #E4DBCC 12px)",
          }}
        >
          <div
            className="absolute inset-3 rounded-[3px]"
            style={{
              border: "1px solid rgba(139,111,92,0.4)",
              background: "rgba(247,243,238,0.6)",
            }}
          />
        </div>
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 bg-success rounded-full flex items-center justify-center">
            <CheckIcon />
          </div>
          <div className="text-caption font-semibold text-success">
            {successHint ?? "上傳成功"}
          </div>
        </div>
      </div>
    );
  }

  // ── IDLE / DRAGOVER ──
  const isOver = status === "dragover";
  return (
    <div
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      onClick={handleClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleClick();
        }
      }}
      className={cn(
        "rounded-lg p-8 h-[200px] cursor-pointer text-center",
        "flex flex-col items-center justify-center gap-2.5",
        "transition-colors duration-fast",
        isOver
          ? "border-[2px] border-accent-default bg-accent-pale"
          : "border-[2px] border-dashed border-border-default bg-bg-primary hover:border-border-strong",
        className,
      )}
    >
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        onChange={handleChange}
        className="sr-only"
      />
      <UploadIcon stroke={isOver ? "#8B6F5C" : "#A89E90"} />
      <div
        className={cn(
          "text-[13px] font-semibold",
          isOver ? "text-accent-hover" : "text-text-secondary",
        )}
      >
        {isOver ? "放開以上傳" : "拖放平面圖至此"}
      </div>
      <div
        className={cn(
          "text-label",
          isOver ? "text-accent-default" : "text-text-tertiary",
        )}
      >
        {isOver ? "1 個檔案" : "PNG · JPG · PDF · 最大 10 MB"}
      </div>
    </div>
  );
}
