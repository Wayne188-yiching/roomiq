// Left-column visual: shows the uploaded floorplan + AI room-box overlays.
// If no image is available yet (mock mode with no upload), render a canonical
// stencil of walls/doors from the design mock so the UI stays illustrative.

import type { DetectedRoom } from "@/lib/schemas/floorplan";

type Props = {
  imageUrl: string | null;
  rooms: DetectedRoom[];
  fileName: string;
};

const confidenceStyles: Record<
  DetectedRoom["confidence"],
  { border: string; bg: string; text: string }
> = {
  high: {
    border: "var(--color-accent-default)",
    bg: "rgba(139,111,92,0.16)",
    text: "var(--color-accent-hover)",
  },
  med: {
    border: "var(--color-warning)",
    bg: "rgba(184,138,62,0.12)",
    text: "var(--color-warning)",
  },
  low: {
    border: "var(--color-error)",
    bg: "rgba(139,92,92,0.14)",
    text: "var(--color-error)",
  },
};

function CanonicalWalls() {
  // Matches the design mock's SVG walls / doors / windows. Rendered under the
  // room overlays so users always see a coherent "plan" even when uploading a
  // small preview image.
  return (
    <svg
      viewBox="0 0 400 300"
      className="w-full h-full absolute inset-0"
      preserveAspectRatio="none"
    >
      <rect x={20} y={20} width={360} height={260} fill="none" stroke="#2C2620" strokeWidth={3} />
      <line x1={20} y1={140} x2={220} y2={140} stroke="#2C2620" strokeWidth={2} />
      <line x1={220} y1={140} x2={220} y2={280} stroke="#2C2620" strokeWidth={2} />
      <line x1={220} y1={20} x2={220} y2={140} stroke="#2C2620" strokeWidth={2} />
      <line x1={300} y1={140} x2={300} y2={280} stroke="#2C2620" strokeWidth={2} />
      <line x1={20} y1={200} x2={130} y2={200} stroke="#2C2620" strokeWidth={2} />
      <line x1={130} y1={200} x2={130} y2={280} stroke="#2C2620" strokeWidth={2} />
      <path d="M 60 140 A 30 30 0 0 0 90 170" fill="none" stroke="#2C2620" strokeWidth={1} />
      <path d="M 150 200 A 25 25 0 0 0 175 225" fill="none" stroke="#2C2620" strokeWidth={1} />
      <path d="M 250 140 A 30 30 0 0 1 220 170" fill="none" stroke="#2C2620" strokeWidth={1} />
      <line x1={60} y1={20} x2={180} y2={20} stroke="#FBF7F0" strokeWidth={6} />
      <line x1={60} y1={20} x2={180} y2={20} stroke="#8B6F5C" strokeWidth={1} strokeDasharray="4 3" />
      <line x1={260} y1={20} x2={340} y2={20} stroke="#FBF7F0" strokeWidth={6} />
      <line x1={260} y1={20} x2={340} y2={20} stroke="#8B6F5C" strokeWidth={1} strokeDasharray="4 3" />
    </svg>
  );
}

export function FloorplanPreview({ imageUrl, rooms, fileName }: Props) {
  return (
    <div className="relative aspect-[4/3] bg-[#FBF7F0] border border-border-default rounded-md overflow-hidden">
      {imageUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={imageUrl}
          alt={fileName}
          className="absolute inset-0 w-full h-full object-contain opacity-40"
        />
      ) : (
        <CanonicalWalls />
      )}

      {rooms.map((r) => {
        const c = confidenceStyles[r.confidence];
        return (
          <div
            key={r.id}
            className="absolute rounded-sm flex flex-col items-center justify-center"
            style={{
              left: `${r.box.x * 100}%`,
              top: `${r.box.y * 100}%`,
              width: `${r.box.w * 100}%`,
              height: `${r.box.h * 100}%`,
              background: c.bg,
              border: `1.5px ${r.confidence === "low" ? "dashed" : "solid"} ${c.border}`,
              color: c.text,
            }}
          >
            <div className="font-serif text-[13px] font-medium">{r.label}</div>
            <div className="font-mono text-[10px]">
              {r.ping} 坪{r.confidence !== "high" && " ?"}
            </div>
          </div>
        );
      })}

      {/* AI badge */}
      <div className="absolute top-3 left-3 bg-[rgba(31,26,21,0.9)] text-text-inverse px-2.5 py-1.5 rounded-full font-mono text-[10px] tracking-widest flex items-center gap-1.5">
        <span
          className="w-1.5 h-1.5 bg-success rounded-full"
          style={{ boxShadow: "0 0 0 2px rgba(92,139,107,0.3)" }}
        />
        AI 已辨識 {rooms.length} 個房間
      </div>
    </div>
  );
}
