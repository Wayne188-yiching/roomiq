"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { Button, UploadZone } from "@/components/ui";
import { FloorplanPreview } from "@/components/upload/FloorplanPreview";
import { RoomList } from "@/components/upload/RoomList";
import { QuestionnaireProvider, useQuestionnaire } from "@/lib/questionnaire/store";
import { saveDetection } from "@/lib/detection/storage";
import type { FloorplanDetection } from "@/lib/schemas/floorplan";

type Phase = "idle" | "uploading" | "confirming" | "error";

function UploadPageInner() {
  const router = useRouter();
  const { state } = useQuestionnaire();

  const [phase, setPhase] = useState<Phase>("idle");
  const [progress, setProgress] = useState(0);
  const [file, setFile] = useState<File | null>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [detection, setDetection] = useState<FloorplanDetection | null>(null);
  const [error, setError] = useState<string | null>(null);

  const initials = "林";  // Placeholder until auth wired

  const totalPing = useMemo(() => {
    if (!detection) return 0;
    return Math.round(
      detection.rooms.reduce((s, r) => s + r.ping, 0) * 10,
    ) / 10;
  }, [detection]);

  useEffect(() => {
    // Cleanup object URL when component unmounts or file changes
    return () => {
      if (imageUrl) URL.revokeObjectURL(imageUrl);
    };
  }, [imageUrl]);

  const onFileSelect = async (picked: File) => {
    setFile(picked);
    setError(null);
    if (picked.type.startsWith("image/")) {
      setImageUrl(URL.createObjectURL(picked));
    } else {
      setImageUrl(null);
    }
    setPhase("uploading");
    setProgress(10);

    // Simulate progressive upload UI while we call /api/vision
    const timer = setInterval(() => {
      setProgress((p) => (p < 85 ? p + 8 : p));
    }, 180);

    try {
      const form = new FormData();
      form.append("file", picked);
      form.append("hintSize", String(state.size));

      const res = await fetch("/api/vision", { method: "POST", body: form });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "上傳失敗");

      clearInterval(timer);
      setProgress(100);
      setDetection(json.detection as FloorplanDetection);
      setPhase("confirming");
    } catch (e) {
      clearInterval(timer);
      setError(e instanceof Error ? e.message : "上傳失敗");
      setPhase("error");
    }
  };

  const onChangePing = (id: string, ping: number) => {
    if (!detection) return;
    const rooms = detection.rooms.map((r) => (r.id === id ? { ...r, ping } : r));
    setDetection({ ...detection, rooms });
  };

  const onConfirm = () => {
    if (!detection) return;
    saveDetection({
      ...detection,
      totalPing: Math.round(
        detection.rooms.reduce((s, r) => s + r.ping, 0) * 10,
      ) / 10,
    });
    router.push("/estimate/loading");
  };

  return (
    <div className="min-h-screen bg-bg-primary">
      {/* Nav */}
      <nav className="px-12 py-5 flex items-center justify-between border-b border-border-subtle">
        <div className="flex items-center gap-8">
          <Link href="/" className="font-serif text-[22px] font-medium">
            Room<span className="text-accent-default">IQ.</span>
          </Link>
          <div className="font-mono text-[11px] text-text-tertiary tracking-widest">
            STEP 01 · 上傳格局圖
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button className="bg-transparent border border-border-default text-text-secondary px-3.5 py-2 rounded-md text-caption font-medium cursor-pointer hover:text-text-primary transition-colors duration-fast">
            儲存進度
          </button>
          <div
            className="w-8 h-8 rounded-full bg-accent-pale flex items-center justify-center text-caption font-semibold text-accent-hover"
            style={{ border: "1px solid var(--color-accent-light)" }}
          >
            {initials}
          </div>
        </div>
      </nav>

      {/* Header */}
      <div className="px-24 pt-10 pb-8">
        <div className="font-mono text-[11px] text-accent-default tracking-widest mb-3">
          上傳 · 辨識 · 確認
        </div>
        <h1 className="font-serif text-[44px] font-normal leading-[1.1] tracking-tight mb-2">
          先看看你家的
          <em className="italic text-accent-default">格局</em>
        </h1>
        <p className="text-[15px] text-text-secondary max-w-[640px]">
          拖曳建案給的平面圖到左邊；AI 會辨識房間並自動填坪數，你只要確認就好。
        </p>
      </div>

      {/* Main */}
      <div className="px-24 pb-16 grid grid-cols-[1fr_1.15fr] gap-8">
        {/* LEFT — upload zone or preview */}
        <div className="bg-bg-elevated border border-border-default rounded-lg p-6 shadow-sm">
          {phase === "idle" || phase === "error" ? (
            <div className="flex flex-col gap-4">
              <UploadZone onFileSelect={onFileSelect} className="min-h-[420px]" />
              {phase === "error" && error && (
                <div className="text-[13px] text-error bg-error-bg px-4 py-3 rounded-md">
                  {error}
                </div>
              )}
            </div>
          ) : phase === "uploading" ? (
            <UploadZone
              status="uploading"
              progress={progress}
              fileName={file?.name}
              fileSize={
                file
                  ? `${(file.size / (1024 * 1024)).toFixed(1)} MB`
                  : undefined
              }
              fileType={
                file?.type.includes("pdf")
                  ? "PDF"
                  : file?.type.includes("png")
                    ? "PNG"
                    : "JPG"
              }
              eta="約 4 秒"
            />
          ) : (
            <>
              {/* Confirming — full preview */}
              <div className="flex justify-between items-center mb-5">
                <div>
                  <div className="font-mono text-[10px] text-text-tertiary tracking-widest mb-1">
                    你的檔案
                  </div>
                  <div className="text-[14px] font-semibold">
                    {file?.name ?? "格局圖"}
                  </div>
                </div>
                <div className="flex gap-1.5">
                  <button
                    onClick={() => {
                      setPhase("idle");
                      setDetection(null);
                      setFile(null);
                    }}
                    className="bg-transparent border border-border-default text-text-secondary px-3 py-1.5 rounded-sm text-[11px] cursor-pointer hover:text-text-primary transition-colors duration-fast"
                  >
                    重新上傳
                  </button>
                </div>
              </div>

              {detection && (
                <FloorplanPreview
                  imageUrl={imageUrl}
                  rooms={detection.rooms}
                  fileName={file?.name ?? "floorplan"}
                />
              )}

              <div className="mt-4 grid grid-cols-3 gap-3">
                <div className="px-3.5 py-3 bg-bg-primary rounded-md">
                  <div className="text-[10px] text-text-tertiary tracking-wider mb-0.5">
                    總坪數
                  </div>
                  <div className="font-serif text-lg font-normal">
                    {totalPing} 坪
                  </div>
                </div>
                <div className="px-3.5 py-3 bg-bg-primary rounded-md">
                  <div className="text-[10px] text-text-tertiary tracking-wider mb-0.5">
                    辨識房間數
                  </div>
                  <div className="font-serif text-lg font-normal">
                    {detection?.rooms.length} 個
                  </div>
                </div>
                <div className="px-3.5 py-3 bg-bg-primary rounded-md">
                  <div className="text-[10px] text-text-tertiary tracking-wider mb-0.5">
                    辨識信心
                  </div>
                  <div className="font-serif text-lg font-normal text-success">
                    {detection
                      ? `${Math.round(detection.overallConfidence * 100)}%`
                      : "—"}
                  </div>
                </div>
              </div>
            </>
          )}
        </div>

        {/* RIGHT — room confirmation */}
        <div className="bg-bg-elevated border border-border-default rounded-lg px-8 py-7 shadow-sm min-h-[500px]">
          {phase === "confirming" && detection ? (
            <>
              <div className="flex justify-between items-baseline mb-1">
                <div className="font-serif text-[22px] font-normal">
                  確認每個房間的坪數
                </div>
                <div className="font-mono text-[11px] text-text-tertiary">
                  {detection.rooms.length} / {detection.rooms.length} 已辨識
                </div>
              </div>
              <div className="text-[13px] text-text-secondary mb-6">
                拖曳右邊的滑桿或直接輸入數字。有問號提示的房間 AI
                沒把握，建議你確認一下。
              </div>

              <RoomList
                rooms={detection.rooms}
                onChangePing={onChangePing}
              />

              <div className="mt-8 pt-6 border-t border-border-subtle flex items-center justify-between">
                <button
                  onClick={() => {
                    setPhase("idle");
                    setDetection(null);
                  }}
                  className="text-text-secondary text-[13px] font-medium bg-transparent border-none cursor-pointer hover:text-text-primary transition-colors duration-fast"
                >
                  ← 重新上傳
                </button>
                <Button size="lg" onClick={onConfirm}>
                  確認並開始估算 →
                </Button>
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-center text-text-tertiary py-16">
              <div className="w-14 h-14 rounded-full bg-accent-pale flex items-center justify-center mb-4">
                <svg
                  width={26}
                  height={26}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#8B6F5C"
                  strokeWidth={1.75}
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12" />
                </svg>
              </div>
              <div className="font-serif text-[18px] text-text-primary mb-1">
                等你的平面圖上桌
              </div>
              <div className="text-caption text-text-tertiary max-w-[280px]">
                左邊拖入格局圖或按虛線框選檔案，AI 30 秒內辨識房間並自動填坪數。
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function UploadPage() {
  // Wrap with QuestionnaireProvider so we can read state.size for the vision
  // hint even though the user visits /estimate/upload directly.
  return (
    <QuestionnaireProvider>
      <UploadPageInner />
    </QuestionnaireProvider>
  );
}
