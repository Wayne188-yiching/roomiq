// Claude Vision integration for floorplan detection.
// Two paths:
//   1. LIVE — real Claude API call (only when NEXT_PUBLIC_ROOMIQ_LIVE_API=1
//      AND ANTHROPIC_API_KEY set)
//   2. MOCK — deterministic sample rooms; keeps UI development possible without
//      keys. See Q5 → b decision.

import { FloorplanDetectionSchema, type FloorplanDetection } from "@/lib/schemas/floorplan";
import { FLOORPLAN_VISION_PROMPT } from "./prompts";
import { getAnthropicKey, isLiveApi } from "@/lib/env";

export type DetectInput = {
  imageBase64: string;
  mediaType: "image/jpeg" | "image/png" | "application/pdf";
  hintSize?: number;   // optional user-declared total ping to bias mock output
};

export async function detectFloorplan(
  input: DetectInput,
): Promise<FloorplanDetection> {
  if (isLiveApi() && getAnthropicKey()) {
    return callClaudeVision(input);
  }
  return mockDetection(input);
}

// ── LIVE path (skeleton — to activate, install @anthropic-ai/sdk and set env) ──
async function callClaudeVision(_input: DetectInput): Promise<FloorplanDetection> {
  // TODO(wayne): once ANTHROPIC_API_KEY is available:
  //   1. npm install @anthropic-ai/sdk
  //   2. import Anthropic from "@anthropic-ai/sdk";
  //   3. new Anthropic({ apiKey: getAnthropicKey() })
  //      .messages.create({ model: "claude-opus-4-8", ..., messages: [
  //        { role: "user", content: [
  //          { type: "image", source: { type: "base64", media_type: input.mediaType, data: input.imageBase64 } },
  //          { type: "text", text: FLOORPLAN_VISION_PROMPT.system },
  //        ]}
  //      ]})
  //   4. FloorplanDetectionSchema.parse(JSON.parse(response.content[0].text))
  //
  // Until then, calling this throws so we never silently ship broken output.
  void FLOORPLAN_VISION_PROMPT;
  throw new Error(
    "callClaudeVision: live path not wired yet. Set NEXT_PUBLIC_ROOMIQ_LIVE_API=0 or complete TODO.",
  );
}

// ── MOCK path ──
function mockDetection({ hintSize = 28 }: DetectInput): FloorplanDetection {
  // Distribute the total ping across a canonical 7-room layout,
  // preserving proportions similar to the design mock.
  const ratios: Array<{
    kind: "living" | "dining" | "master" | "bedroom" | "kitchen" | "bath" | "balcony";
    label: string;
    hint?: string;
    ratio: number;
    confidence: "high" | "med" | "low";
    confidenceNote?: string;
    box: { x: number; y: number; w: number; h: number };
  }> = [
    { kind: "living",  label: "客廳",  hint: "整合餐廳 · 開放式格局", ratio: 0.303, confidence: "high", box: { x: 0.05, y: 0.066, w: 0.45,  h: 0.40 } },
    { kind: "master",  label: "主臥室", hint: "含更衣區",              ratio: 0.221, confidence: "high", box: { x: 0.55, y: 0.066, w: 0.40,  h: 0.40 } },
    { kind: "kitchen", label: "廚房",  hint: "AI 不確定是否包含餐廳", ratio: 0.114, confidence: "med",  confidenceNote: "AI 不確定是否包含餐廳", box: { x: 0.05, y: 0.466, w: 0.275, h: 0.20 } },
    { kind: "dining",  label: "餐廳",                                   ratio: 0.086, confidence: "high", box: { x: 0.325, y: 0.466, w: 0.225, h: 0.20 } },
    { kind: "bedroom", label: "次臥",                                   ratio: 0.146, confidence: "high", box: { x: 0.05, y: 0.666, w: 0.275, h: 0.26 } },
    { kind: "bath",    label: "主浴",                                   ratio: 0.064, confidence: "high", box: { x: 0.325, y: 0.666, w: 0.225, h: 0.26 } },
    { kind: "balcony", label: "陽台",                                   ratio: 0.064, confidence: "med", confidenceNote: "邊界不明顯", box: { x: 0.55, y: 0.466, w: 0.40,  h: 0.46 } },
  ];

  const rooms = ratios.map((r, i) => ({
    id: `room-${i + 1}`,
    kind: r.kind,
    label: r.label,
    hint: r.hint,
    ping: Math.round(hintSize * r.ratio * 10) / 10,
    confidence: r.confidence,
    confidenceNote: r.confidenceNote,
    box: r.box,
  }));

  const totalPing = Math.round(
    rooms.reduce((sum, r) => sum + r.ping, 0) * 10,
  ) / 10;

  const detection = {
    totalPing,
    overallConfidence: 0.92,
    rooms,
  };

  return FloorplanDetectionSchema.parse(detection);
}
