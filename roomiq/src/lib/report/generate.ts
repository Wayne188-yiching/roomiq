// Deterministic report generator — MOCK MODE.
// Takes questionnaire + floorplan detection, produces a Report that faithfully
// matches the design mock's shape and tone. Real Claude Sonnet integration lives
// behind isLiveApi() (see /api/estimate/route.ts). Every field must round-trip
// through ReportSchema.

import { ReportSchema, type Group, type Report } from "@/lib/schemas/report";
import type { QuestionnaireState } from "@/lib/questionnaire/types";
import type { FloorplanDetection } from "@/lib/schemas/floorplan";

const REPORT_TTL_MS = 90 * 24 * 60 * 60 * 1000;

const STYLE_LABEL: Record<string, string> = {
  japandi: "日式無印",
  nordic: "北歐",
  modern: "現代簡約",
  industrial: "工業風",
};

type GenInput = {
  id: string;
  questionnaire: QuestionnaireState;
  detection: FloorplanDetection | null;
  now?: Date;
};

export function generateReport({
  id,
  questionnaire,
  detection,
  now = new Date(),
}: GenInput): Report {
  const styleLabel = STYLE_LABEL[questionnaire.style ?? "japandi"] ?? "日式無印";

  const ping = detection?.totalPing ?? questionnaire.size;

  // Baseline canonical breakdown (matches design mock proportions).
  const livingSub = 420_000;
  const masterSub = 285_000;
  const kitchenSub = 240_000;
  const bathSub = 156_000;
  const otherSub = 79_000;
  const total = livingSub + masterSub + kitchenSub + bathSub + otherSub;

  const groups: Group[] = [
    {
      kind: "living",
      title: "客廳 + 餐廳",
      ping: round1((detection?.rooms.find((r) => r.kind === "living")?.ping ?? 8.5) + (detection?.rooms.find((r) => r.kind === "dining")?.ping ?? 2.4)),
      itemCount: 4,
      subtotal: livingSub,
      swatch: "#8B6F5C",
      items: [
        { id: "l1", title: "木地板", hint: "超耐磨海島型木地板", material: "EGGER 6mm · 白橡", unitPrice: "$ 4,800/坪", subtotal: 52_320, confidence: "high", confidencePct: 5 },
        { id: "l2", title: "電視主牆", hint: "木皮貼皮 + 隱藏線路", material: "胡桃木染色 · 造型層板", unitPrice: "$ 68,000/座", subtotal: 128_000, confidence: "high", confidencePct: 8 },
        { id: "l3", title: "天花板", hint: "平頂 + 間接照明溝", material: "石膏板 · 造型退縮", unitPrice: "$ 5,200/坪", subtotal: 56_680, confidence: "med", confidencePct: 15 },
        { id: "l4", title: "燈具與電路", hint: "主燈 · 崁燈 12 顆 · 迴路", material: "Panasonic 中線材", unitPrice: "—", subtotal: 183_000, confidence: "high", confidencePct: 10 },
      ],
    },
    {
      kind: "master",
      title: "主臥室",
      ping: round1(detection?.rooms.find((r) => r.kind === "master")?.ping ?? 6.2),
      itemCount: 3,
      subtotal: masterSub,
      swatch: "#C4A98A",
      items: [
        { id: "m1", title: "系統衣櫃 · 更衣區", hint: "L 型配置 · 240cm 高", material: "EGGER 板材 · 白色霧面", unitPrice: "$ 12,500/尺", subtotal: 150_000, confidence: "high", confidencePct: 5 },
        { id: "m2", title: "床頭主牆", hint: "木作背板 · 間接光", material: "白橡木皮 · 亞麻繃布", unitPrice: "$ 48,000/座", subtotal: 88_000, confidence: "med", confidencePct: 18 },
        { id: "m3", title: "油漆 · 木地板", hint: "全室重刷 · 換 6mm 木地板", material: "得利乳膠漆 · 米白色", unitPrice: "$ 3,200/坪", subtotal: 47_000, confidence: "high", confidencePct: 8 },
      ],
    },
    {
      kind: "kitchen",
      title: "廚房",
      ping: round1(detection?.rooms.find((r) => r.kind === "kitchen")?.ping ?? 3.2),
      itemCount: 2,
      subtotal: kitchenSub,
      swatch: "#B88A3E",
      requiresSiteMeasure: true,
      items: [
        { id: "k1", title: "系統廚具 · 上下櫃", hint: "240cm 一字型 · 含五金", material: "LG HI-MACS 檯面", unitPrice: "$ 18,000/尺", subtotal: 168_000, confidence: "med", confidencePct: 18 },
        { id: "k2", title: "水電更新 · 三機", hint: "冰箱 · 洗碗機 · 烘碗機", material: "Bosch 中階組", unitPrice: "—", subtotal: 72_000, confidence: "low", confidencePct: 30 },
      ],
    },
    {
      kind: "bath",
      title: "衛浴 × 2",
      ping: round1((detection?.rooms.find((r) => r.kind === "bath")?.ping ?? 1.8) * 2),
      itemCount: 3,
      subtotal: bathSub,
      swatch: "#5C6B8B",
      items: [
        { id: "b1", title: "磁磚 + 防水", hint: "牆磚地磚全換 · 防水兩道", material: "300×600 白磚 · 冠軍", unitPrice: "$ 6,500/坪", subtotal: 68_000, confidence: "high", confidencePct: 10 },
        { id: "b2", title: "衛浴設備組", hint: "馬桶 · 面盆 · 淋浴柱", material: "TOTO 中階系列", unitPrice: "$ 32,000/套", subtotal: 64_000, confidence: "high", confidencePct: 8 },
        { id: "b3", title: "乾溼分離 + 五金", hint: "淋浴拉門 · 毛巾架 · 除霧鏡", material: "無框玻璃 · 8mm", unitPrice: "—", subtotal: 24_000, confidence: "med", confidencePct: 15 },
      ],
    },
    {
      kind: "other",
      title: "其他",
      ping: 0,
      itemCount: 2,
      subtotal: otherSub,
      swatch: "#A89E90",
      items: [
        { id: "o1", title: "拆除 · 清運", material: "全屋 · 含垃圾車", unitPrice: "—", subtotal: 32_000, confidence: "high", confidencePct: 10 },
        { id: "o2", title: "設計費 · 監工", hint: "依業界慣例 4%", material: "含丙級以上證照", unitPrice: "—", subtotal: 47_000, confidence: "med", confidencePct: 20 },
      ],
    },
  ];

  const totalItemCount = groups.reduce((s, g) => s + g.items.length, 0);
  const confidenceMix = groups
    .flatMap((g) => g.items)
    .reduce(
      (acc, item) => {
        acc[item.confidence]++;
        return acc;
      },
      { high: 0, med: 0, low: 0 },
    );

  const distribution = [
    { label: "客廳 + 餐廳", amount: livingSub, pct: pct(livingSub, total), color: "#8B6F5C" },
    { label: "主臥室", amount: masterSub, pct: pct(masterSub, total), color: "#C4A98A" },
    { label: "廚房", amount: kitchenSub, pct: pct(kitchenSub, total), color: "#B88A3E" },
    { label: "衛浴 × 2", amount: bathSub, pct: pct(bathSub, total), color: "#5C6B8B" },
    { label: "其他 · 拆除清運 · 設計費", amount: otherSub, pct: pct(otherSub, total), color: "#E4DBCC" },
  ];

  const remaining = questionnaire.budget - total;
  const budgetHeadline =
    remaining > 30_000
      ? { headline: `預算充裕 · 剩 ${Math.round(remaining / 1000)}K`, tone: "ok" as const }
      : remaining > 0
        ? { headline: `預算貼近上限 · 剩 ${Math.round(remaining / 1000)}K`, tone: "warning" as const }
        : { headline: `預算不足 · 差 ${Math.round(-remaining / 1000)}K`, tone: "risk" as const };

  const perPing = Math.round(total / ping);
  const medianPerPing = 43_800;
  const medianDeltaPct = Math.round(((perPing - medianPerPing) / medianPerPing) * 100);

  const refCases = [
    {
      name: "內湖 · 陳宅",
      budget: 1_150_000,
      ping: 27,
      bedrooms: "3 房",
      styleLabel,
      tags: ["白橡木", "米色系", "開放式"],
      gradient: "linear-gradient(180deg, #F7F3EE 0%, #F0E8DC 60%, #C4A98A 100%)",
    },
    {
      name: "大安 · 李宅",
      budget: 1_220_000,
      ping: 29,
      bedrooms: "2+1 房",
      styleLabel,
      tags: ["胡桃木", "灰白牆", "間接光"],
      gradient: "linear-gradient(135deg, #E4DBCC 0%, #C4A98A 100%)",
    },
    {
      name: "士林 · 王宅",
      budget: 1_080_000,
      ping: 30,
      bedrooms: "3 房",
      styleLabel,
      tags: ["松木", "大中島", "實木"],
      gradient: "linear-gradient(180deg, #F0E8DC 0%, #EDE8E0 40%, #A89E90 100%)",
    },
  ];

  const nextActions = [
    { step: 1, title: "找 3 家設計師比稿", body: "帶這份報告當基準，看誰的報價落在合理區間、誰在坑你。" },
    { step: 2, title: "現場丈量廚房與陽台", body: "這兩個區域信心中偏低，實際丈量後我們可以幫你重算。" },
    { step: 3, title: `保留 ${Math.max(5, Math.round(total * 0.1 / 10_000))} 萬緩衝金`, body: "工程中會有突發（例如漏水、拆除發現壁癌），建議額外準備 10% 預算。" },
    { step: 4, title: "確認拆除順序", body: "先做水電拆除再泥作，可以節省 8–15% 的重複工項費用。" },
  ];

  const createdAt = now.toISOString();
  const expiresAt = new Date(now.getTime() + REPORT_TTL_MS).toISOString();

  const report = {
    id,
    createdAt,
    expiresAt,
    projectName: "林小姐的家",
    projectSubtitle: "陽明山莊",
    ping,
    styleLabel,
    areasCount: questionnaire.areas.length,
    budgetCap: questionnaire.budget,
    totalEstimate: total,
    totalConfidencePct: 8,
    rangeLow: Math.round(total * 0.89),
    rangeHigh: Math.round(total * 1.085),
    headline: budgetHeadline.headline,
    headlineTone: budgetHeadline.tone,
    groups,
    totalItemCount,
    confidenceMix,
    distribution,
    health: {
      score: budgetHeadline.tone === "ok" ? 78 : budgetHeadline.tone === "warning" ? 62 : 42,
      label:
        budgetHeadline.tone === "ok"
          ? "預算充裕 · 做完還有餘裕"
          : budgetHeadline.tone === "warning"
            ? "預算緊繃 · 建議留 10% 緩衝"
            : "預算不足 · 建議重新調整",
      body: `你的預算比同類型案例中位數${medianDeltaPct > 0 ? "高" : "低"} ${Math.abs(medianDeltaPct)}%。${
        remaining > 30_000
          ? `做完應該還會剩 ${Math.round(remaining / 10_000)} 萬，可以拿去買家具或緩衝突發狀況。`
          : `建議先做完基礎，家具等入住後再逐步添購。`
      }`,
      medianDeltaPct,
      perPing,
      perPingLabel: `$ ${(perPing / 1000).toFixed(1)}K`,
      perPingDeltaLabel: medianDeltaPct <= 0
        ? `↓ 中位數 ${medianDeltaPct}%`
        : `↑ 中位數 +${medianDeltaPct}%`,
      projectDays: 62,
    },
    compareBody: `你的每坪均價 $ ${(perPing / 1000).toFixed(1)}K，比台北市 25–30 坪${styleLabel}中位數 $ ${(medianPerPing / 1000).toFixed(1)}K ${medianDeltaPct <= 0 ? "少" : "高"} ${Math.abs(medianDeltaPct)}%。`,
    refCases,
    nextActions,
    outroCta: {
      title: "想要更精準的報價？",
      body: "我們可以幫你媒合 3 家已驗證的在地設計師。",
      action: "媒合設計師 →",
    },
    footerNote: "本報告基於台北市 6 個月內 342 筆同風格案例、共 34,182 筆資料庫比對而成 · 實際費用依現場丈量與設計師選材為準",
  };

  return ReportSchema.parse(report);
}

function round1(n: number) {
  return Math.round(n * 10) / 10;
}
function pct(n: number, total: number) {
  return Math.round((n / total) * 1000) / 10;
}
