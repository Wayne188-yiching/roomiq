"use client";

import type { DetectedRoom } from "@/lib/schemas/floorplan";
import { cn } from "@/lib/utils";

type Props = {
  rooms: DetectedRoom[];
  onChangePing: (id: string, ping: number) => void;
};

const swatchByConfidence: Record<DetectedRoom["confidence"], string> = {
  high: "bg-accent-default",
  med: "bg-warning",
  low: "bg-error",
};

const rowByConfidence: Record<DetectedRoom["confidence"], string> = {
  high: "",
  med: "bg-warning-bg",
  low: "bg-error-bg",
};

const badgeByConfidence: Record<DetectedRoom["confidence"], { pill: string; label: string }> = {
  high: { pill: "bg-success-bg text-success", label: "高" },
  med: { pill: "bg-warning-bg text-warning", label: "中" },
  low: { pill: "bg-error-bg text-error", label: "低" },
};

const MIN_PING = 0.5;
const MAX_PING = 20;

export function RoomList({ rooms, onChangePing }: Props) {
  return (
    <div className="flex flex-col gap-1">
      {rooms.map((r, i) => {
        const pct = ((r.ping - MIN_PING) / (MAX_PING - MIN_PING)) * 100;
        const badge = badgeByConfidence[r.confidence];
        return (
          <div key={r.id}>
            <div
              className={cn(
                "grid grid-cols-[24px_1fr_120px_200px] gap-4 items-center px-2 py-3.5 rounded-sm",
                rowByConfidence[r.confidence],
              )}
            >
              <div
                className={cn(
                  "w-3 h-3 rounded-[3px]",
                  swatchByConfidence[r.confidence],
                )}
              />
              <div>
                <div className="text-[14px] font-semibold inline-flex items-center gap-1.5">
                  {r.label}
                  {r.confidence !== "high" && (
                    <span
                      className={cn(
                        "text-[9px] font-bold uppercase tracking-widest px-1.5 py-0.5 rounded-full text-white",
                        r.confidence === "med"
                          ? "bg-warning"
                          : "bg-error",
                      )}
                    >
                      請確認
                    </span>
                  )}
                </div>
                <div
                  className={cn(
                    "text-[11px]",
                    r.confidence === "high"
                      ? "text-text-tertiary"
                      : r.confidence === "med"
                        ? "text-warning"
                        : "text-error",
                  )}
                >
                  {r.confidenceNote ?? r.hint ?? " "}
                </div>
              </div>
              <div className="flex items-baseline gap-1 justify-end">
                <input
                  type="number"
                  step={0.1}
                  min={MIN_PING}
                  max={MAX_PING}
                  value={r.ping}
                  onChange={(e) => {
                    const v = Number(e.target.value);
                    if (!Number.isFinite(v)) return;
                    onChangePing(
                      r.id,
                      Math.max(MIN_PING, Math.min(MAX_PING, v)),
                    );
                  }}
                  className="w-16 font-serif text-[20px] font-normal text-right bg-transparent border-none outline-none text-text-primary"
                  style={{ borderBottom: "1px solid var(--color-border-default)" }}
                />
                <div className="text-caption text-text-secondary">坪</div>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="flex-1 relative h-1 bg-border-subtle rounded-full">
                  <div
                    className="absolute left-0 top-0 h-full bg-accent-default rounded-full"
                    style={{ width: `${pct}%` }}
                  />
                  <div
                    className="absolute top-1/2 w-3.5 h-3.5 bg-bg-elevated rounded-full -translate-x-1/2 -translate-y-1/2 pointer-events-none"
                    style={{
                      left: `${pct}%`,
                      border: "2px solid var(--color-accent-default)",
                    }}
                  />
                  <input
                    type="range"
                    min={MIN_PING}
                    max={MAX_PING}
                    step={0.1}
                    value={r.ping}
                    onChange={(e) =>
                      onChangePing(r.id, Number(e.target.value))
                    }
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    aria-label={`${r.label} 坪數`}
                  />
                </div>
                <div
                  className={cn(
                    "font-mono text-[9px] font-bold tracking-widest px-1.5 py-0.5 rounded-full",
                    badge.pill,
                  )}
                >
                  {badge.label}
                </div>
              </div>
            </div>
            {i < rooms.length - 1 && (
              <div className="border-t border-dashed border-border-subtle" />
            )}
          </div>
        );
      })}
    </div>
  );
}
