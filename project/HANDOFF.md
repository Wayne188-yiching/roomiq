# RoomIQ — Handoff Bundle

Design deliverables ready for Claude Code implementation.

## 檔案地圖

| 檔案 | 內容 | 用途 |
|---|---|---|
| `tokens.css` | 所有 CSS Variables（色彩、間距、圓角、字型、陰影） | **唯一真實來源。** Tailwind config 或 CSS 直接引用，禁止另建 tokens |
| `00 Design System.dc.html` | Token 展示 + 8 個核心元件所有 State | 元件實作參考、visual QA |
| `01 Landing.dc.html` | 首頁（含範例報告 Hero + 4 步驟流程 + Stats） | 1440px |
| `02 Walkthrough.dc.html` | Landing 之上的引導 Overlay | 1440px · 疊加於 Landing 之上 |
| `03 Questionnaire.dc.html` | 4 步驟問答（垂直堆疊 4 個 Frame） | 1440px × 4 frames |
| `04 Upload.dc.html` | 平面圖上傳 + AI 辨識確認 | 1440px |
| `05 Loading.dc.html` | 有語意的估算中畫面 | 1440px · 含 CSS 動畫 |
| `06 Report Desktop.dc.html` | ⭐ **最重要畫面。** 五區塊完整報告 | 1440px |
| `07 Login Prompt.dc.html` | 底部 Slide-in Modal | 1440px · 非強制登入 |
| `08 Report Mobile.dc.html` | 截圖分享優化的行動版報告 | 390px · 含浮水印 |

## 交接規則

### 1 · Token 對照 → Tailwind Config
`tokens.css` 是唯一真實來源。實作時建立 Tailwind config 對應：

```js
// tailwind.config.js
theme: {
  extend: {
    colors: {
      bg: {
        primary: 'var(--color-bg-primary)',       // #F7F3EE
        surface: 'var(--color-bg-surface)',       // #EDE8E0
        elevated: 'var(--color-bg-elevated)',     // #FFFFFF
        inverse: 'var(--color-bg-inverse)',       // #1F1A15
      },
      accent: {
        DEFAULT: 'var(--color-accent-default)',   // #8B6F5C
        hover:   'var(--color-accent-hover)',
        active:  'var(--color-accent-active)',
        light:   'var(--color-accent-light)',
        pale:    'var(--color-accent-pale)',
      },
      success: 'var(--color-success)',
      warning: 'var(--color-warning)',
      error:   'var(--color-error)',
      info:    'var(--color-info)',
    },
    fontFamily: {
      serif: ['Fraunces', 'Noto Serif TC', 'Georgia', 'serif'],
      sans:  ['Noto Sans TC', '-apple-system', 'sans-serif'],
      mono:  ['JetBrains Mono', 'Menlo', 'monospace'],
    },
    borderRadius: {
      sm: 'var(--radius-sm)',
      md: 'var(--radius-md)',
      lg: 'var(--radius-lg)',
      xl: 'var(--radius-xl)',
      full: 'var(--radius-full)',
    },
    // ... spacing / shadow tokens
  }
}
```

**規則：** 任何新增顏色、字型大小、間距，必須先加入 `tokens.css` 再引用。禁止 hardcode。

### 2 · 元件 State → React props

每個元件的 State 映射到 prop：

```tsx
<Button variant="primary" size="lg" state="default | hover | active | disabled" />
<Card variant="default | highlighted | report" />
<UploadZone state="idle | dragover | uploading | success" />
<ProgressStep status="inactive | active | done" />
<ConfidenceTag level="high | medium | low" />
```

`00 Design System.dc.html` 第 04 節有所有 State 的視覺參考。

### 3 · 報告頁木紋質感邊框

Report Card / 深色 Hero 頂端的 3–4px 邊條，用純 CSS gradient：

```css
.wood-grain-top::before {
  content: '';
  position: absolute;
  top: 0; left: 0; right: 0;
  height: 4px;
  background: linear-gradient(
    90deg,
    #C4A98A 0%,
    #8B6F5C 25%,
    #5C4738 50%,
    #8B6F5C 75%,
    #C4A98A 100%
  );
}
```

不需要圖片、不需要 border-image。

### 4 · 字型載入

Google Fonts 一次載入（首屏 CSS 內）：

```html
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,ital,wght@9..144,0,300..600;9..144,1,400&family=Noto+Sans+TC:wght@300..700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
```

## 尚未在設計中處理的實作議題

以下待 Claude Code session 決定：

- **API 契約：** 上傳格局圖後端返回什麼結構？AI 辨識信心值範圍？費用估算結果 JSON schema？
- **狀態管理：** 問答流程 4 步驟的 progressive form state 建議用 useReducer 或 Zustand
- **報告 URL：** `/r/{report_id}` 短連結，90 天有效期
- **Auth：** Google + LINE OAuth 流程；未登入時報告以 `localStorage` + URL 雙軌保存
- **Print 樣式：** `06 Report Desktop.dc.html` 需要 `@media print` 讓右側 sticky sidebar 隱藏
- **Analytics：** Track `report_generated`, `report_saved`, `report_shared`, `login_prompt_shown`, `login_prompt_dismissed`

## 品質檢查清單

- [x] 所有畫面使用 `tokens.css`，無 hardcode 顏色 / 字型大小
- [x] Button / Card / Input / Upload / Progress / Tag / Tooltip / Modal 8 個元件所有 State 完整
- [x] 7 張 Desktop 畫面 + 1 張 Mobile 報告全部完成
- [x] 報告頁（Desktop）達到「用戶會想截圖分享」的質感標準
- [x] 全部文案為台灣裝修情境真實用語（無 Lorem ipsum）
- [x] Mobile 報告頁底部含 RoomIQ 浮水印，截圖後自然帶品牌曝光

## 建議實作順序

1. 建 `tokens.css` + Tailwind config
2. 建元件庫：Button → Input → Card → ProgressStep → Tag → UploadZone → Tooltip → Modal
3. 建 Landing + Walkthrough
4. 建 Questionnaire flow（4 步驟 + state 管理）
5. 建 Upload + AI 辨識確認頁
6. 建 Loading 頁（動畫用純 CSS，不需要 lottie）
7. **重點：** 建 Report Desktop（花最多時間打磨質感）
8. 建 Login Modal + Report Mobile
9. Print styles + analytics + edge cases
