# RoomIQ

台灣第一個以費用透明化為核心的智慧裝修估算平台——上傳格局，秒知行情。

**Status:** Phase 1 MVP scaffold — 費用透明化流程完成。

## 專案結構

```
roomiq/                        # Next.js 16 app (主程式)
  src/app/                     # App Router pages
  src/components/              # UI + marketing + questionnaire + report
  src/lib/                     # tokens / schemas / claude / supabase / analytics
project/                       # Claude Design handoff bundle (HTML 設計稿)
RoomIQ_Spec.html               # 產品規格文件 v1.0
RoomIQ_Design_Brief.html       # 設計啟動指令
```

## 快速啟動

```bash
cd roomiq
npm install
npm run dev
# → http://localhost:3000
```

## 環境變數

複製 `roomiq/.env.example` 到 `roomiq/.env.local` 並填入實際值。缺 key 時 API routes 自動走 deterministic mock（可先做 UI 開發）。

| 變數 | 用途 |
|---|---|
| `ANTHROPIC_API_KEY` | Claude Vision + Sonnet 呼叫 |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase 專案 URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon key |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service role（僅 server 用） |
| `NEXT_PUBLIC_ROOMIQ_LIVE_API` | `1` 開啟真 API；預設 mock 模式 |

## Tech Stack

Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · Supabase (Auth + Storage + Postgres) · Claude API · Vercel Analytics · Zod

## 路由地圖

- `/` — Landing
- `/walkthrough` — 引導 overlay
- `/estimate/questionnaire` — 4 步驟問答（坪數 → 區域 → 風格 → 預算）
- `/estimate/upload` — 平面圖上傳 + AI 房間辨識
- `/estimate/loading` — 估算中動畫
- `/r/[id]` — 五區塊估算報告（RWD → mobile 自動切精簡版）
- `/api/vision` — 平面圖辨識 API（Claude Vision，未接時走 mock）
- `/dev/ui` — 元件庫 showcase（dev-only）

## 授權

Open source — [Public GitHub Repo](https://github.com/Wayne188-yiching/roomiq)
