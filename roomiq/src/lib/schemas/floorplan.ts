// Zod schemas for Claude Vision floorplan output.
// Per Karpathy K1: never trust AI output; validate every field.

import { z } from "zod";

export const RoomKindSchema = z.enum([
  "living",
  "dining",
  "master",
  "bedroom",
  "kitchen",
  "bath",
  "study",
  "balcony",
  "entry",
  "utility",
  "other",
]);
export type RoomKind = z.infer<typeof RoomKindSchema>;

export const ConfidenceSchema = z.enum(["high", "med", "low"]);
export type Confidence = z.infer<typeof ConfidenceSchema>;

export const DetectedRoomSchema = z.object({
  id: z.string(),                       // stable id for editing
  kind: RoomKindSchema,
  label: z.string().min(1).max(20),     // 中文顯示名（客廳、主臥室…）
  hint: z.string().max(80).optional(),  // 細節提示（含更衣區、開放式格局…）
  ping: z.number().min(0.1).max(50),    // 該房間坪數
  confidence: ConfidenceSchema,
  confidenceNote: z.string().max(80).optional(),
  // Bounding box in 0..1 normalized floorplan coords (x, y, w, h)
  box: z.object({
    x: z.number().min(0).max(1),
    y: z.number().min(0).max(1),
    w: z.number().min(0.01).max(1),
    h: z.number().min(0.01).max(1),
  }),
});
export type DetectedRoom = z.infer<typeof DetectedRoomSchema>;

export const FloorplanDetectionSchema = z.object({
  totalPing: z.number().min(1).max(200),
  overallConfidence: z.number().min(0).max(1),  // 0..1
  rooms: z.array(DetectedRoomSchema).min(1).max(20),
});
export type FloorplanDetection = z.infer<typeof FloorplanDetectionSchema>;
