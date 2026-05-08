# 🐱 Learning Log — 維護文件

> 版本紀錄：2026-05-06  
> 專案路徑：`/Users/w/Documents/learningmemory.io/`  
> 技術棧：純 HTML + Vanilla JS + CSS（無框架）、PWA（Service Worker）

---

## 目錄

1. [專案總覽](#1-專案總覽)
2. [檔案結構](#2-檔案結構)
3. [核心架構](#3-核心架構)
4. [狀態管理與資料結構](#4-狀態管理與資料結構)
5. [貓咪系統](#5-貓咪系統)
6. [功能模組說明](#6-功能模組說明)
7. [i18n 多語言系統](#7-i18n-多語言系統)
8. [Service Worker 與版本控制](#8-service-worker-與版本控制)
9. [匯出／匯入格式](#9-匯出匯入格式)
10. [常見維護作業](#10-常見維護作業)
11. [CSS 設計系統](#11-css-設計系統)
12. [已知限制與注意事項](#12-已知限制與注意事項)

---

## 1. 專案總覽

**Learning Log** 是一款自學追蹤 PWA（Progressive Web App）。  
每個學習科目對應一隻虛擬貓咪，每天記錄學習後即可「餵貓」，讓貓咪隨著學習天數成長。

### 主要功能
| 功能 | 說明 |
|------|------|
| 今日記錄 | 每天填寫各科目的學習內容與時間 |
| 貓咪成長 | 依餵食天數自動晉升階段（蛋→幼貓→少年→成貓→大師→傳說） |
| 連續天數 | 記錄連續打卡天數，支援「凍結保護」 |
| 貓咪營隊 | 顯示所有貓咪現況 |
| 歷史紀錄 | 瀏覽過去所有記錄並可匯出 |
| 多語言 | 支援英文（en）與繁體中文（zh） |
| PWA 離線 | 完全離線可用，可安裝至手機主畫面 |

---

## 2. 檔案結構

```
learningmemory.io/
├── index.html      # 主頁面（所有 Modal 的 HTML 骨架都在此）
├── app.js          # 全部邏輯（i18n、狀態、渲染、事件）約 1,700 行
├── style.css       # 全部樣式（SORA 天空主題）約 1,086 行
├── sw.js           # Service Worker（離線快取）
├── manifest.json   # PWA Manifest（安裝資訊）
└── icon.svg        # 應用程式圖示（SVG）
```

> ⚠️ **無建置流程**：所有檔案都是原始碼，直接由瀏覽器載入，無需 npm build。

---

## 3. 核心架構

### 執行流程

```
DOMContentLoaded
    └── boot()
            ├── loadState()          # 從 localStorage 還原資料
            ├── applyI18n()          # 套用語言文字
            ├── initTabs()           # 初始化頁籤切換
            ├── initEvents()         # 綁定所有事件監聽器
            ├── ensureDraftFromToday()   # 載入今日草稿
            ├── renderToday()        # 渲染 Today 頁籤
            └── registerSW()        # 註冊 Service Worker
```

### 重要全域變數

| 變數 | 說明 |
|------|------|
| `state` | 整個應用程式的主要狀態（儲存於 localStorage） |
| `draft` | 今日尚未儲存的草稿 `{ logs: {}, state: null }` |
| `I18N` | 雙語翻譯字典物件 |
| `BREEDS` | 所有貓品種的視覺定義 |
| `STAGES` | 貓成長階段門檻設定 |
| `DEFAULT_SUBJECTS` | 初始科目清單 |
| `STORAGE_KEY` | `'learning-log-v1'`（localStorage key） |

---

## 4. 狀態管理與資料結構

### localStorage 資料格式

```js
state = {
  v: 1,                     // 資料版本
  lang: 'zh',               // 'en' | 'zh'
  subjects: [               // 科目清單
    {
      id: 'chinese',        // 唯一 ID（內建）或 'custom_<timestamp>'
      nameEn: 'Chinese Characters',
      nameZh: '漢字',
      food: '🍙',           // 餵食 emoji
      breed: 'liHua',       // 對應 BREEDS 中的 key
      order: 0,             // 顯示排序
      paused: false,        // 是否暫停（隱藏於今日表單）
      isState: true         // 僅限「今日狀態」科目使用
    }
  ],
  entries: {                // 每日紀錄
    'YYYY-MM-DD': {
      logs: {
        subjId: { text: '...', minutes: 30 }
      },
      state: { mood: 'good', note: '...' },   // mood: 'good'|'ok'|'hard'
      savedAt: 'ISO 8601 string'
    }
  },
  petStats: {               // 每隻貓的統計
    subjId: {
      fedDays: 14,
      lastFedDate: 'YYYY-MM-DD',
      firstFedDate: 'YYYY-MM-DD',
      history: [{ date: 'YYYY-MM-DD', minutes: 30 }]
    }
  },
  streak: {
    current: 5,
    best: 12,
    total: 30,
    lastLogDate: 'YYYY-MM-DD'
  },
  freezes: {
    count: 1,               // 目前持有的凍結保護數（最多 2）
    lastEarnedAtTotal: 25   // 最後一次獲得保護時的 total days
  }
}
```

### 草稿（draft）機制

- 每次進入 App 時從 `state.entries[today]` 載入草稿
- 使用者在 Modal 中點「OK」時自動執行 `saveDay(true)`（靜默儲存）
- 點「存檔並餵貓」按鈕時執行 `saveDay(false)`（完整動畫 + 反饋）

---

## 5. 貓咪系統

### 成長階段

| 階段 ID | 繁體名稱 | 最低餵食天數 |
|---------|----------|-------------|
| `egg` | 蛋 | 0 天 |
| `kitten` | 幼貓 | 1 天 |
| `junior` | 少年貓 | 5 天 |
| `adult` | 成貓 | 14 天 |
| `master` | 大師貓 | 30 天（有項圈）|
| `legendary` | 傳說貓 | 60 天（有皇冠 + 閃光）|

### 品種清單（BREEDS）

共 **20 種**貓品種，每種定義：`body`（體色）、`face`（臉色）、`mark`（花紋類型）。

| 花紋類型 | 效果說明 |
|----------|---------|
| `solid` | 純色貓 |
| `stripes` | 條紋貓（虎斑）|
| `spots` | 斑點貓（孟加拉）|
| `points` | 重點色（暹羅、布偶）|
| `calico` | 三花 |
| `tuxedo` | 燕尾服貓 |
| `fluffy` | 長毛蓬鬆貓 |
| `wrinkled` | 皺紋貓（斯芬克斯）|

### SVG 渲染

`svgCat(breedId, stageId, options)` 函式動態產生貓咪 SVG，包含：
- 頭部、身體、耳朵（可折耳）、尾巴、爪子
- 表情（眼睛、鼻子、嘴巴、臉頰紅暈）
- 依階段縮放（kitten 較小，legendary 最大）
- 依階段加裝飾（項圈、皇冠、閃光）

> **新增品種**：在 `BREEDS` 物件中新增一組 key，填好顏色與花紋，即可被系統自動識別。

---

## 6. 功能模組說明

### 6.1 連續天數 & 凍結保護

- 每天儲存有內容的紀錄，會自動更新 `streak`
- **凍結規則**：每累積 5 個 total days 獲得 1 張保護（上限 2 張）
- **使用規則**：連續中斷 2 天（gap === 2）且有保護時，自動消耗 1 張維持 streak

### 6.2 Save & Feed 流程

```
saveDay(silent)
    ├── 計算 newlyFed（本次新增的科目）
    ├── 更新 state.entries[today]
    ├── 更新 petStats（fedDays, history）
    ├── 更新 streak & freezes
    ├── saveState() → localStorage
    ├── renderToday()
    └── （非靜默）播放貓咪跳躍動畫 + 顯示反饋訊息
```

### 6.3 設定 Modal

- **語言切換**：立即套用，整個 UI 重新渲染
- **科目管理**：新增、編輯（改名／食物／品種）、暫停、刪除
  - 刪除會移除 `petStats` 中的資料（歷史 MD 檔不受影響）
  - 暫停只是隱藏今日表單，貓咪進度保留
- **資料管理**：JSON 備份匯出／匯入、MD 歷史匯入、清除全部

### 6.4 歷史紀錄

- 顯示所有有紀錄的日期（倒序）
- 每日可單獨匯出為 `.md`
- 也可匯出「本月」或「全部」為 `.md`

---

## 7. i18n 多語言系統

### 結構

`I18N` 物件包含 `en` 和 `zh` 兩個 key，每個 key 下有完整的翻譯字串。

```js
const I18N = {
  en: { appTitle: 'Learning Log', ... },
  zh: { appTitle: '學習紀錄', ... }
};

function t(key) {
  return I18N[state.lang][key] ?? key;
}
```

### HTML 層的 i18n

- `data-i18n="key"` → 設定 `textContent`
- `data-i18n-placeholder="key"` → 設定 `placeholder`
- `applyI18n()` 函式掃描所有帶這些屬性的元素並更新

### 新增翻譯字串

1. 在 `I18N.en` 新增 key-value
2. 在 `I18N.zh` 新增對應的中文 key-value
3. 在 HTML 標籤加上 `data-i18n="newKey"`  
   或在 JS 中用 `t('newKey')` 取得

---

## 8. Service Worker 與版本控制

### Cache 版本命名規則

```js
// sw.js
const CACHE = 'learning-log-v8-state-feeds-cat';
```

> ⚠️ **每次更新靜態資源（JS/CSS）後，必須手動更改 CACHE 名稱**，否則使用者瀏覽器會繼續使用舊快取。

### 快取策略

- **安裝時**：預快取所有靜態資源（Cache-first on install）
- **啟用時**：刪除所有舊版 Cache
- **請求時**：優先讀取快取，若快取沒有才去網路取，取回後再存入快取

### 更新流程

1. 修改 `app.js` 或 `style.css`
2. 更新 `index.html` 中的版本參數：
   ```html
   <link rel="stylesheet" href="style.css?v=8" />   <!-- 改版本號 -->
   <script src="app.js?v=9"></script>                <!-- 改版本號 -->
   ```
3. 更新 `sw.js` 中的 `CACHE` 名稱（例如改為 `v9`）
4. 部署至靜態主機

---

## 9. 匯出／匯入格式

### MD 匯出格式

```markdown
# Learning Log — 2026-05-06 (Wed)

**State:** 😊 Good day · 今天狀態很好

## Chinese Characters 🍙  *(Chinese Li Hua)*
練習了 40 個新字
*30 min*

## Math 🧊  *(Russian Blue)*
完成第三章習題
*45 min*

---
*Pets fed today: 🍙 🧊*
```

### MD 匯入解析規則

- 以 `# Learning Log —` 或 `# 學習紀錄 —` 分割每日區塊
- 科目匹配優先順序：**完全匹配名稱** → **emoji 食物匹配** → **部分匹配**
- 重複日期：匯入資料**覆蓋**同科目的舊內容（不完全取代該日）
- 匯入後會**完整重算** petStats 和 streak

### JSON 備份

完整匯出 `state` 物件，用於跨裝置搬移或完整備份。

---

## 10. 常見維護作業

### ✅ 新增一個科目（預設）

1. 在 `DEFAULT_SUBJECTS` 陣列新增一筆：
   ```js
   { id: 'art', nameEn: 'Art', nameZh: '美術', food: '🎨', breed: 'angora', order: 9 }
   ```
2. 確認 `breed` 值存在於 `BREEDS` 物件中

> ⚠️ `DEFAULT_SUBJECTS` 只影響**全新安裝**（localStorage 為空時）。現有使用者不受影響。

### ✅ 新增一個貓品種

1. 在 `BREEDS` 物件新增：
   ```js
   newBreed: {
     nameEn: 'New Breed', nameZh: '新品種',
     body: '#aabbcc', face: '#ddeeff',
     mark: 'solid'   // 選擇合適的花紋類型
   }
   ```
2. 它會自動出現在科目編輯器的「選擇貓咪」列表中

### ✅ 更新文字 / 翻譯

- 直接修改 `I18N` 物件中對應的 key 值
- 若要新增全新 UI 文字，需同時新增 `en` 和 `zh`

### ✅ 調整貓成長門檻

```js
// app.js：修改 STAGES 陣列
const STAGES = [
  { id: 'egg',       min: 0  },
  { id: 'kitten',    min: 1  },
  { id: 'junior',    min: 7  },   // 原本 5，改為 7
  { id: 'adult',     min: 20 },   // 原本 14，改為 20
  { id: 'master',    min: 40 },   // 原本 30，改為 40
  { id: 'legendary', min: 80 },   // 原本 60，改為 80
];
```

### ✅ 調整凍結保護規則

```js
// app.js：第 837–848 行附近
// 每 5 天獲得一張（改為每 7 天）
const eligible = Math.floor(state.streak.total / 7);
// 最多持有 2 張（改為 3 張）
if (eligible > earnedSoFar && state.freezes.count < 3) {
```

### ✅ 資料損壞/還原

1. 開啟 DevTools → Application → Local Storage
2. 找到 key `learning-log-v1`，可直接編輯或刪除
3. 若有 JSON 備份，到「設定 → 匯入備份」還原

---

## 11. CSS 設計系統

### 主題：SORA 天空藍

```css
:root {
  --sora:       #58b2dc;   /* 主色（天空藍） */
  --sora-deep:  #2d8fc4;   /* Hover / 強調 */
  --sora-light: #a5d4ec;   /* 淺藍色調 */
  --sora-soft:  #e3f1fa;   /* 極淡藍（填滿態背景）*/
  --sora-mist:  #f1f8fd;   /* 接近白色 */

  --bg:      #f5f9fc;      /* 頁面背景 */
  --ink:     #0e2a3d;      /* 主要文字（深海藍）*/
  --good:    #5fbf94;      /* 成功（薄荷綠）*/
  --bad:     #d9667a;      /* 危險（玫瑰紅）*/
}
```

### 按鈕類型

| Class | 用途 |
|-------|------|
| `.primary-btn` | 主要操作（藍底白字）|
| `.secondary-btn` | 次要操作（白底藍框）|
| `.ghost-btn` | 透明背景（取消等）|
| `.danger-btn` | 危險操作（刪除等）|
| `.icon-btn` | 圖示按鈕（頂欄）|

### 響應式斷點

```css
@media (max-width: 480px) {
  /* 科目格子從 3 欄改 2 欄 */
  .subjects-grid { grid-template-columns: repeat(2, 1fr); }
  /* 貓咪營隊從 3 欄改 2 欄 */
  .camp-grid { grid-template-columns: repeat(2, 1fr); }
}
```

---

## 12. 已知限制與注意事項

| 項目 | 說明 |
|------|------|
| 資料儲存 | 僅存於瀏覽器 localStorage，**清除瀏覽器資料會遺失** → 請定期匯出 JSON 備份 |
| 多裝置同步 | 不支援雲端同步，需手動 JSON 備份→匯入 |
| 日期邏輯 | 以**裝置本地時間**為準，跨時區使用可能造成日期錯位 |
| SVG 快取 | 每次 `svgCat()` 都即時產生 SVG 字串，資料量大時可能有效能影響 |
| Service Worker 更新 | 使用者需手動重新整理兩次才能取得最新版；可考慮加入「有更新，請重新整理」提示 |
| 科目上限 | 無硬性上限，但過多科目會讓今日格子過於擁擠 |
| iOS PWA | iOS 安裝後的 PWA 不支援 `navigator.serviceWorker` 的完整生命週期，離線快取行為可能略有不同 |

---

*文件由 Antigravity 自動生成，最後更新：2026-05-06*
