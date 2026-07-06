import { z } from "zod";
import { ConfidenceSchema } from "./floorplan";

// Report structure — matches the five-block Design (A費用明細 · B預算分佈 ·
// C預算健康度 · D風格參考 · E下一步). Every AI-produced field must Zod-parse.

const LineItemSchema = z.object({
  id: z.string(),
  title: z.string(),
  hint: z.string().optional(),
  material: z.string().optional(),
  unitPrice: z.string().optional(),      // display-ready ("$ 4,800/坪")
  subtotal: z.number(),
  confidence: ConfidenceSchema,
  confidencePct: z.number().min(0).max(50), // ±% number
});

export const GroupKindSchema = z.enum([
  "living",
  "master",
  "kitchen",
  "bath",
  "bedroom",
  "study",
  "other",
]);

const GroupSchema = z.object({
  kind: GroupKindSchema,
  title: z.string(),
  ping: z.number(),
  itemCount: z.number(),
  subtotal: z.number(),
  swatch: z.string(),                     // hex, e.g. "#8B6F5C"
  requiresSiteMeasure: z.boolean().optional(),
  items: z.array(LineItemSchema),
});
export type GroupKind = z.infer<typeof GroupKindSchema>;

const RefCaseSchema = z.object({
  name: z.string(),                       // "內湖 · 陳宅"
  budget: number(),
  ping: z.number(),
  bedrooms: z.string(),                   // "3 房" (freeform)
  styleLabel: z.string(),                 // "日式無印"
  tags: z.array(z.string()).min(1).max(6),
  gradient: z.string(),                   // background gradient CSS for card
});
function number() { return z.number(); }

const NextActionSchema = z.object({
  step: z.number(),
  title: z.string(),
  body: z.string(),
});

export const ReportSchema = z.object({
  id: z.string(),
  createdAt: z.string(),                  // ISO
  expiresAt: z.string(),                  // ISO — 90 days
  projectName: z.string(),                // "林小姐的家"
  projectSubtitle: z.string().optional(), // "陽明山莊"
  ping: z.number(),
  styleLabel: z.string(),
  areasCount: z.number(),
  budgetCap: z.number(),
  totalEstimate: z.number(),
  totalConfidencePct: z.number(),
  rangeLow: z.number(),
  rangeHigh: z.number(),
  headline: z.string(),                   // "預算充裕 · 剩 20K"
  headlineTone: z.enum(["ok", "warning", "risk"]),

  groups: z.array(GroupSchema).min(1),
  totalItemCount: z.number(),
  confidenceMix: z.object({
    high: z.number(),
    med: z.number(),
    low: z.number(),
  }),

  distribution: z.array(z.object({
    label: z.string(),
    amount: z.number(),
    pct: z.number(),
    color: z.string(),
  })).min(1),

  health: z.object({
    score: z.number(),                    // 0..100
    label: z.string(),                    // "預算充裕 · 做完還有餘裕"
    body: z.string(),
    medianDeltaPct: z.number(),           // -4 means 4% below median
    perPing: z.number(),
    perPingLabel: z.string(),             // "$ 42.1K"
    perPingDeltaLabel: z.string(),        // "↓ 中位數 -4%"
    projectDays: z.number(),
  }),

  compareBody: z.string(),

  refCases: z.array(RefCaseSchema).min(1).max(6),
  nextActions: z.array(NextActionSchema).min(1).max(6),
  outroCta: z.object({
    title: z.string(),
    body: z.string(),
    action: z.string(),
  }),
  footerNote: z.string(),
});

export type Report = z.infer<typeof ReportSchema>;
export type LineItem = z.infer<typeof LineItemSchema>;
export type Group = z.infer<typeof GroupSchema>;
export type RefCase = z.infer<typeof RefCaseSchema>;
export type NextAction = z.infer<typeof NextActionSchema>;
