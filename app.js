/* ============================================================
   Learning Log — PWA for self-paced learners
   Plain JS, no framework. Runs from any static host.
   ============================================================ */

'use strict';

/* ---------- i18n ---------- */
const I18N = {
  en: {
    appTitle: 'Learning Log',
    tabToday: 'Today',
    tabCamp: 'Pet Camp',
    tabHistory: 'History',
    streakCurrent: 'streak',
    streakBest: 'best',
    streakTotal: 'total days',
    streakFreezes: 'freezes',
    todayHint: 'Fill in what you learned. Skipping is OK.',
    campTitle: 'My Cat Camp',
    campHint: 'Each cat grows when you feed it. A skipped day never makes it shrink.',
    historyTitle: 'History',
    exportMonth: 'Export this month (.md)',
    exportAll: 'Export all (.md)',
    saveBtn: 'Save & Feed Cats 🐾',
    clearBtn: 'Clear',
    okBtn: 'OK',
    cancelBtn: 'Cancel',
    saveBtn2: 'Save',
    deleteBtn: 'Delete',
    pauseBtn: 'Pause',
    resumeBtn: 'Resume',
    stateTitle: "Today's State",
    stateNotePlaceholder: 'Optional note...',
    subjectInputPlaceholder: 'What did you learn? Type or skip.',
    minutesLabel: 'Minutes (optional)',
    settingsTitle: 'Settings',
    settingsLangSection: 'Language',
    settingsSubjectsSection: 'Subjects & Cats',
    settingsSubjectsHint:
      "Add new subjects as your interests change. Pause subjects you don't currently focus on — your cat keeps its progress.",
    settingsDataSection: 'Data',
    addSubject: 'Add Subject',
    exportData: 'Export Backup (JSON)',
    importData: 'Import Backup',
    resetData: 'Reset All Data',
    subjectNameEn: 'Name (English)',
    subjectNameZh: 'Name (中文)',
    subjectFood: 'Food emoji',
    subjectCat: 'Pick a cat',
    moodGood: 'Good day',
    moodOk: 'OK',
    moodHard: 'Hard day',
    saveSuccess: 'Saved! Cats fed 🐾',
    saveSuccessNoFeed: 'Saved.',
    welcomeBack: 'Welcome back! Your cats missed you.',
    freezeUsed: '❄️ A freeze sticker kept your streak alive.',
    freezeEarned: '❄️ You earned a freeze sticker!',
    confirmReset:
      'This will erase all entries, cats, and progress. Are you sure?',
    confirmDelete:
      'Delete this subject? Past entries stay in exported files but the cat will be gone.',
    confirmPause:
      "Pause hides this subject from the daily form. Your cat's progress is saved.",
    stageEgg: 'Egg',
    stageKitten: 'Kitten',
    stageJunior: 'Junior',
    stageAdult: 'Adult',
    stageMaster: 'Master',
    stageLegendary: 'Legendary',
    fedDays: 'fed days',
    daysAgo: 'd ago',
    today: 'today',
    yesterday: 'yesterday',
    paused: 'paused',
    inUse: 'in use',
    weekdays: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    historySummaryEmpty: '— no entries —',
    feedHistoryTitle: 'Feed history',
    petsFed: 'Pets fed today',
    notFedToday: 'Not fed today',
    fedToday: 'Fed today',
    importPastRecords: 'Import Past Records (MD)',
    importTitle: 'Import Past Records',
    importHint: 'Paste exported MD or upload a .md file. Duplicate dates merge — imported entries replace same-subject content.',
    importFile: 'Upload .md file',
    importPlaceholder: 'Paste exported markdown here…',
    parseBtn: 'Parse',
    applyImport: 'Apply Import',
    daysFound: '{n} days parsed',
    datesNew: '{n} new dates will be added',
    datesMerge: '{n} dates will merge with existing',
    subjectsAffected: 'Cats fed',
    unmatchedSubjects: 'Unmatched subjects (skipped)',
    parseErrors: 'Errors',
    emptyImport: 'No content to import. Paste MD or upload a file.',
    nothingParsed: 'No valid days found. Check the format.',
    importedSuccess: '✅ Imported {n} day(s). Cats and streak updated.',
  },
  zh: {
    appTitle: '學習紀錄',
    tabToday: '今天',
    tabCamp: '貓咪營隊',
    tabHistory: '歷史',
    streakCurrent: '連續',
    streakBest: '最佳',
    streakTotal: '累計',
    streakFreezes: '保護',
    todayHint: '寫下你今天學了什麼。空白也可以。',
    campTitle: '我的貓咪營隊',
    campHint: '餵牠就會長大。沒餵的那天，貓咪不會變小。',
    historyTitle: '歷史紀錄',
    exportMonth: '匯出本月 (.md)',
    exportAll: '匯出全部 (.md)',
    saveBtn: '存檔並餵貓 🐾',
    clearBtn: '清除',
    okBtn: '確定',
    cancelBtn: '取消',
    saveBtn2: '儲存',
    deleteBtn: '刪除',
    pauseBtn: '暫停',
    resumeBtn: '恢復',
    stateTitle: '今日狀態',
    stateNotePlaceholder: '想說一句話嗎？（可不寫）',
    subjectInputPlaceholder: '今天學了什麼？可以寫，可以略過。',
    minutesLabel: '幾分鐘？（可不填）',
    settingsTitle: '設定',
    settingsLangSection: '語言',
    settingsSubjectsSection: '科目與貓咪',
    settingsSubjectsHint:
      '隨年齡變化可以新增科目。不想做的科目可以暫停，貓咪的進度會保留。',
    settingsDataSection: '資料',
    addSubject: '新增科目',
    exportData: '匯出備份 (JSON)',
    importData: '匯入備份',
    resetData: '清除全部資料',
    subjectNameEn: '英文名稱',
    subjectNameZh: '中文名稱',
    subjectFood: '食物 emoji',
    subjectCat: '選一隻貓',
    moodGood: '好日子',
    moodOk: '普通',
    moodHard: '辛苦了',
    saveSuccess: '存好了！貓咪吃飽飽 🐾',
    saveSuccessNoFeed: '存好了。',
    welcomeBack: '歡迎回來！貓咪們想你了。',
    freezeUsed: '❄️ 用了一張保護貼紙，連續天數保住了。',
    freezeEarned: '❄️ 獲得一張保護貼紙！',
    confirmReset: '這會清除所有紀錄、貓咪和進度。確定嗎？',
    confirmDelete: '刪除這個科目？過去的紀錄會留在匯出檔，但貓咪會消失。',
    confirmPause: '暫停會把科目從每日表單隱藏。貓咪的進度都會保留。',
    stageEgg: '蛋',
    stageKitten: '幼貓',
    stageJunior: '少年貓',
    stageAdult: '成貓',
    stageMaster: '大師貓',
    stageLegendary: '傳說貓',
    fedDays: '餵食天數',
    daysAgo: '天前',
    today: '今天',
    yesterday: '昨天',
    paused: '暫停中',
    inUse: '使用中',
    weekdays: ['日', '一', '二', '三', '四', '五', '六'],
    historySummaryEmpty: '— 沒有紀錄 —',
    feedHistoryTitle: '餵食紀錄',
    petsFed: '今天餵了',
    notFedToday: '今天沒餵',
    fedToday: '今天餵過了',
    importPastRecords: '匯入過去紀錄 (MD)',
    importTitle: '匯入過去紀錄',
    importHint: '貼上匯出的 MD 或上傳 .md 檔。重複日期會合併，匯入的內容會覆蓋同一科目。',
    importFile: '上傳 .md 檔',
    importPlaceholder: '把匯出的 markdown 貼在這裡…',
    parseBtn: '解析',
    applyImport: '套用匯入',
    daysFound: '解析到 {n} 天',
    datesNew: '{n} 天會新增',
    datesMerge: '{n} 天會與現有合併',
    subjectsAffected: '餵到的貓咪',
    unmatchedSubjects: '對不到科目（已略過）',
    parseErrors: '錯誤',
    emptyImport: '沒有可匯入的內容。請貼上 MD 或上傳檔案。',
    nothingParsed: '沒有解析到有效日期。請檢查格式。',
    importedSuccess: '✅ 匯入 {n} 天。貓咪與連續天數已更新。',
  },
};

function t(key) {
  return I18N[state.lang][key] ?? key;
}

/* ---------- Cat Breeds ---------- */
const BREEDS = {
  liHua:        { nameEn: 'Chinese Li Hua',     nameZh: '中華狸花貓',   body: '#d39553', face: '#e0a96a', mark: 'stripes', stripeColor: '#7a4f24' },
  britishSH:    { nameEn: 'British Shorthair',  nameZh: '英國短毛貓',   body: '#8c9aa6', face: '#a3afba', mark: 'solid' },
  russianBlue:  { nameEn: 'Russian Blue',       nameZh: '俄羅斯藍貓',   body: '#7d8d99', face: '#9aa9b3', mark: 'solid' },
  persian:      { nameEn: 'Persian',            nameZh: '波斯貓',       body: '#f4ead6', face: '#fff7e6', mark: 'fluffy', strokeColor: '#a89878' },
  ragdoll:      { nameEn: 'Ragdoll',            nameZh: '布偶貓',       body: '#f0e3d0', face: '#ffffff', mark: 'points', pointColor: '#8c6948' },
  bengal:       { nameEn: 'Bengal',             nameZh: '孟加拉豹貓',   body: '#d9a04b', face: '#e8b566', mark: 'spots', spotColor: '#3a2611' },
  maineCoon:    { nameEn: 'Maine Coon',         nameZh: '緬因貓',       body: '#7c5a3a', face: '#9a7548', mark: 'stripes', stripeColor: '#3a2611', tufted: true },
  scottishFold: { nameEn: 'Scottish Fold',      nameZh: '蘇格蘭摺耳貓', body: '#a8a098', face: '#bcb3aa', mark: 'solid', folded: true },
  calico:       { nameEn: 'Calico',             nameZh: '三花貓',       body: '#ffffff', face: '#ffffff', mark: 'calico' },
  // extras (for custom subjects)
  sphynx:       { nameEn: 'Sphynx',             nameZh: '斯芬克斯貓',   body: '#e6c8a3', face: '#f0d4af', mark: 'wrinkled' },
  siamese:      { nameEn: 'Siamese',            nameZh: '暹羅貓',       body: '#eaddc4', face: '#5a4530', mark: 'points', pointColor: '#3a2818' },
  norwegian:    { nameEn: 'Norwegian Forest',   nameZh: '挪威森林貓',   body: '#8a6f4d', face: '#a08562', mark: 'stripes', stripeColor: '#4d3820', tufted: true },
  angora:       { nameEn: 'Turkish Angora',     nameZh: '土耳其安哥拉', body: '#fff8ea', face: '#ffffff', mark: 'fluffy', strokeColor: '#b3a48a' },
  abyssinian:   { nameEn: 'Abyssinian',         nameZh: '阿比西尼亞',   body: '#b06b3a', face: '#c98352', mark: 'solid' },
  bombay:       { nameEn: 'Bombay',             nameZh: '孟買黑貓',     body: '#2b2620', face: '#3a342c', mark: 'solid', goldEyes: true },
  munchkin:     { nameEn: 'Munchkin',           nameZh: '曼基貓',       body: '#c7a47f', face: '#dcbb96', mark: 'solid' },
  tuxedo:       { nameEn: 'Tuxedo',             nameZh: '燕尾服貓',     body: '#222222', face: '#222222', mark: 'tuxedo' },
  americanSH:   { nameEn: 'American Shorthair', nameZh: '美國短毛貓',   body: '#888888', face: '#a0a0a0', mark: 'stripes', stripeColor: '#444444' },
  exoticSH:     { nameEn: 'Exotic Shorthair',   nameZh: '異國短毛貓',   body: '#e8c08c', face: '#f4d4ad', mark: 'solid' },
  burmese:      { nameEn: 'Burmese',            nameZh: '緬甸貓',       body: '#5a3a26', face: '#7a5238', mark: 'solid' },
};

const ALL_BREED_IDS = Object.keys(BREEDS);

/* ---------- Stage thresholds (fed-days for that pet) ---------- */
const STAGES = [
  { id: 'egg',       min: 0,  labelKey: 'stageEgg' },
  { id: 'kitten',    min: 1,  labelKey: 'stageKitten' },
  { id: 'junior',    min: 5,  labelKey: 'stageJunior' },
  { id: 'adult',     min: 14, labelKey: 'stageAdult' },
  { id: 'master',    min: 30, labelKey: 'stageMaster' },
  { id: 'legendary', min: 60, labelKey: 'stageLegendary' },
];

function stageFor(fedDays) {
  let s = STAGES[0];
  for (const st of STAGES) if (fedDays >= st.min) s = st;
  return s;
}

/* ---------- SVG cat renderer (kawaii / Japanese chibi style) ---------- */
function svgEgg() {
  // Cute speckled egg with sparkles
  return `<svg viewBox="0 0 100 100" class="cat-svg" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="eggGrad" cx="40%" cy="35%" r="65%">
        <stop offset="0%" stop-color="#ffffff"/>
        <stop offset="60%" stop-color="#fff2d8"/>
        <stop offset="100%" stop-color="#f4dca9"/>
      </radialGradient>
    </defs>
    <ellipse cx="50" cy="58" rx="26" ry="32" fill="url(#eggGrad)" stroke="#b89a6a" stroke-width="1.4"/>
    <ellipse cx="42" cy="46" rx="6" ry="3.5" fill="#ffffff" opacity="0.7"/>
    <circle cx="38" cy="62" r="1.6" fill="#ff95c5" opacity="0.85"/>
    <circle cx="58" cy="68" r="1.4" fill="#b87bff" opacity="0.85"/>
    <circle cx="48" cy="78" r="1.2" fill="#4ad9e4" opacity="0.85"/>
    <circle cx="62" cy="50" r="1" fill="#ff95c5" opacity="0.7"/>
    <path d="M44,40 Q46,36 50,38" stroke="#b89a6a" stroke-width="1" fill="none" stroke-linecap="round" opacity="0.6"/>
    <path d="M55,42 Q58,40 60,43" stroke="#b89a6a" stroke-width="1" fill="none" stroke-linecap="round" opacity="0.5"/>
    <!-- sparkle -->
    <g opacity="0.9">
      <path d="M70,30 L71,33 L74,34 L71,35 L70,38 L69,35 L66,34 L69,33 Z" fill="#ffe7b3"/>
    </g>
  </svg>`;
}

/* Lighten a hex color by `amt` (0–1). */
function _lighten(hex, amt) {
  const m = hex.replace('#', '');
  const n = m.length === 3
    ? m.split('').map((c) => parseInt(c + c, 16))
    : [parseInt(m.slice(0, 2), 16), parseInt(m.slice(2, 4), 16), parseInt(m.slice(4, 6), 16)];
  const out = n.map((v) => Math.round(v + (255 - v) * amt));
  return '#' + out.map((v) => v.toString(16).padStart(2, '0')).join('');
}
function _darken(hex, amt) {
  const m = hex.replace('#', '');
  const n = m.length === 3
    ? m.split('').map((c) => parseInt(c + c, 16))
    : [parseInt(m.slice(0, 2), 16), parseInt(m.slice(2, 4), 16), parseInt(m.slice(4, 6), 16)];
  const out = n.map((v) => Math.round(v * (1 - amt)));
  return '#' + out.map((v) => v.toString(16).padStart(2, '0')).join('');
}

function svgCat(breedId, stageId, options = {}) {
  if (stageId === 'egg') return svgEgg();
  const b = BREEDS[breedId] || BREEDS.britishSH;

  // Soft Japanese kawaii: pastel-friendly outline (slightly tinted, not pure black)
  const isDark = b.body === '#2b2620' || b.body === '#222222';
  const stroke = isDark ? '#1a1410' : _darken(b.body, 0.55);
  const sw = 1.6;

  // Stage scale — kittens are tiny, adults full size
  const stageScale = {
    kitten: 0.82,
    junior: 0.92,
    adult: 1.0,
    master: 1.02,
    legendary: 1.04,
  }[stageId] || 1.0;

  const collar = stageId === 'master' || stageId === 'legendary';
  const crown = stageId === 'legendary';
  const sparkles = stageId === 'legendary';

  // Eye color — chibi style: solid dark with big highlight
  const eyeColor = b.goldEyes ? '#d4a13a' : (isDark ? '#0a0a0a' : '#2a1f3a');

  // Inner ear (sakura pink for most, deeper for dark cats)
  const innerEar = isDark ? '#6a3438' : '#ffb7c5';

  // Body & face highlights — soft gradient bellies
  const bodyLight = _lighten(b.body, 0.18);
  const bodyShadow = _darken(b.body, 0.1);
  const bellyColor = b.mark === 'tuxedo' ? '#ffffff' : _lighten(b.body, 0.32);

  // Cheek blush
  const blush = '#ff9ec0';

  // Folded vs pointy ears (kawaii rounded triangles)
  const earsLeft = b.folded
    ? `<path d="M30,30 Q26,38 33,40 Q38,40 38,33 Q36,29 30,30 Z" fill="${b.body}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>
       <path d="M33,33 Q32,37 35,38 Q37,38 37,34 Z" fill="${innerEar}" opacity="0.85"/>`
    : `<path d="M26,38 Q24,22 30,18 Q36,22 40,32 Q34,38 26,38 Z" fill="${b.body}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>
       <path d="M30,32 Q29,24 32,22 Q35,26 36,31 Q33,33 30,32 Z" fill="${innerEar}"/>`;
  const earsRight = b.folded
    ? `<path d="M70,30 Q74,38 67,40 Q62,40 62,33 Q64,29 70,30 Z" fill="${b.body}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>
       <path d="M67,33 Q68,37 65,38 Q63,38 63,34 Z" fill="${innerEar}" opacity="0.85"/>`
    : `<path d="M74,38 Q76,22 70,18 Q64,22 60,32 Q66,38 74,38 Z" fill="${b.body}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>
       <path d="M70,32 Q71,24 68,22 Q65,26 64,31 Q67,33 70,32 Z" fill="${innerEar}"/>`;

  // Ear tufts (Maine Coon, Norwegian) — wisps
  const tufts = b.tufted
    ? `<path d="M30,18 Q28,12 31,10" stroke="${stroke}" stroke-width="1.1" stroke-linecap="round" fill="none"/>
       <path d="M70,18 Q72,12 69,10" stroke="${stroke}" stroke-width="1.1" stroke-linecap="round" fill="none"/>`
    : '';

  // Markings — softer, kawaii-style
  let bodyMarkings = '';
  let headMarkings = '';
  if (b.mark === 'stripes') {
    headMarkings = `
      <path d="M38,28 Q40,32 38,36" stroke="${b.stripeColor}" stroke-width="1.8" fill="none" stroke-linecap="round" opacity="0.85"/>
      <path d="M50,24 Q50,28 50,32" stroke="${b.stripeColor}" stroke-width="1.8" fill="none" stroke-linecap="round" opacity="0.85"/>
      <path d="M62,28 Q60,32 62,36" stroke="${b.stripeColor}" stroke-width="1.8" fill="none" stroke-linecap="round" opacity="0.85"/>`;
    bodyMarkings = `
      <path d="M32,72 Q36,68 40,72" stroke="${b.stripeColor}" stroke-width="1.8" fill="none" stroke-linecap="round" opacity="0.85"/>
      <path d="M48,76 Q52,72 56,76" stroke="${b.stripeColor}" stroke-width="1.8" fill="none" stroke-linecap="round" opacity="0.85"/>
      <path d="M62,74 Q66,70 70,74" stroke="${b.stripeColor}" stroke-width="1.8" fill="none" stroke-linecap="round" opacity="0.85"/>`;
  } else if (b.mark === 'spots') {
    bodyMarkings = `
      <ellipse cx="36" cy="72" rx="2.4" ry="1.7" fill="${b.spotColor}" opacity="0.9"/>
      <ellipse cx="48" cy="78" rx="2.2" ry="1.6" fill="${b.spotColor}" opacity="0.9"/>
      <ellipse cx="60" cy="72" rx="2.4" ry="1.7" fill="${b.spotColor}" opacity="0.9"/>
      <ellipse cx="44" cy="84" rx="2.0" ry="1.5" fill="${b.spotColor}" opacity="0.9"/>
      <ellipse cx="58" cy="84" rx="2.0" ry="1.5" fill="${b.spotColor}" opacity="0.9"/>`;
    headMarkings = `
      <circle cx="40" cy="34" r="1.4" fill="${b.spotColor}" opacity="0.9"/>
      <circle cx="60" cy="34" r="1.4" fill="${b.spotColor}" opacity="0.9"/>
      <circle cx="50" cy="32" r="1.2" fill="${b.spotColor}" opacity="0.9"/>`;
  } else if (b.mark === 'points') {
    headMarkings = `
      <ellipse cx="50" cy="56" rx="13" ry="7" fill="${b.pointColor}" opacity="0.5"/>
      <ellipse cx="30" cy="32" rx="5" ry="3" fill="${b.pointColor}" opacity="0.4"/>
      <ellipse cx="70" cy="32" rx="5" ry="3" fill="${b.pointColor}" opacity="0.4"/>`;
  } else if (b.mark === 'calico') {
    bodyMarkings = `
      <path d="M30,68 Q34,60 44,62 Q46,72 38,80 Q30,78 30,68 Z" fill="#f0a040"/>
      <path d="M58,62 Q70,60 72,72 Q68,82 60,80 Q56,72 58,62 Z" fill="#2a1f1a"/>`;
    headMarkings = `
      <path d="M32,30 Q38,24 44,30 Q42,38 36,38 Q30,36 32,30 Z" fill="#f0a040"/>
      <path d="M58,28 Q66,28 66,38 Q60,40 56,36 Q54,30 58,28 Z" fill="#2a1f1a"/>`;
  } else if (b.mark === 'tuxedo') {
    bodyMarkings = `
      <path d="M40,58 Q50,56 60,58 Q60,78 50,86 Q40,78 40,58 Z" fill="#ffffff"/>`;
    headMarkings = `
      <path d="M44,46 Q50,44 56,46 Q54,54 50,54 Q46,54 44,46 Z" fill="#ffffff"/>
      <path d="M48,38 Q50,36 52,38 L52,46 L48,46 Z" fill="#ffffff"/>`;
  } else if (b.mark === 'wrinkled') {
    headMarkings = `
      <path d="M38,38 Q42,36 46,38" stroke="${stroke}" stroke-width="0.8" fill="none" opacity="0.5"/>
      <path d="M54,38 Q58,36 62,38" stroke="${stroke}" stroke-width="0.8" fill="none" opacity="0.5"/>
      <path d="M44,52 Q50,54 56,52" stroke="${stroke}" stroke-width="0.8" fill="none" opacity="0.4"/>`;
  } else if (b.mark === 'fluffy') {
    // Extra fluff puffs around body
    bodyMarkings = `
      <circle cx="28" cy="76" r="3.5" fill="${bodyLight}" stroke="${stroke}" stroke-width="0.9"/>
      <circle cx="72" cy="76" r="3.5" fill="${bodyLight}" stroke="${stroke}" stroke-width="0.9"/>
      <circle cx="42" cy="88" r="3.2" fill="${bodyLight}" stroke="${stroke}" stroke-width="0.9"/>
      <circle cx="58" cy="88" r="3.2" fill="${bodyLight}" stroke="${stroke}" stroke-width="0.9"/>`;
    headMarkings = `
      <circle cx="28" cy="42" r="3" fill="${bodyLight}" stroke="${stroke}" stroke-width="0.9"/>
      <circle cx="72" cy="42" r="3" fill="${bodyLight}" stroke="${stroke}" stroke-width="0.9"/>`;
  } else if (b.mark === 'solid') {
    // Subtle face highlight
    headMarkings = `<ellipse cx="50" cy="50" rx="10" ry="5" fill="${bodyLight}" opacity="0.45"/>`;
  }

  // Belly highlight (chibi tummy)
  const bellyHighlight = b.mark !== 'tuxedo' && b.mark !== 'calico' && b.mark !== 'points'
    ? `<ellipse cx="50" cy="78" rx="13" ry="9" fill="${bellyColor}" opacity="0.55"/>`
    : '';

  // Accessories — collar with sora-gradient bell
  const collarSvg = collar
    ? `<path d="M34,62 Q50,68 66,62" stroke="#ff5cb1" stroke-width="3" fill="none" stroke-linecap="round"/>
       <circle cx="50" cy="65.5" r="2.6" fill="url(#bellGrad${stageId})"/>
       <circle cx="49.3" cy="64.8" r="0.7" fill="#ffffff" opacity="0.9"/>`
    : '';
  const crownSvg = crown
    ? `<path d="M38,18 L42,24 L46,15 L50,23 L54,15 L58,24 L62,18 L62,26 L38,26 Z" fill="url(#crownGrad)" stroke="#7a4f0a" stroke-width="0.8" stroke-linejoin="round"/>
       <circle cx="42" cy="24" r="1.2" fill="#ff5cb1"/>
       <circle cx="50" cy="23" r="1.2" fill="#4ad9e4"/>
       <circle cx="58" cy="24" r="1.2" fill="#7b5cff"/>`
    : '';

  // Sparkles around legendary
  const sparkleSvg = sparkles
    ? `<g opacity="0.85">
        <path d="M14,30 l1,2 l2,1 l-2,1 l-1,2 l-1,-2 l-2,-1 l2,-1 z" fill="#ff5cb1"/>
        <path d="M86,40 l1,2 l2,1 l-2,1 l-1,2 l-1,-2 l-2,-1 l2,-1 z" fill="#4ad9e4"/>
        <path d="M88,72 l1,1.5 l1.5,1 l-1.5,1 l-1,1.5 l-1,-1.5 l-1.5,-1 l1.5,-1 z" fill="#b87bff"/>
       </g>`
    : '';

  // Closed-eye smile (sleeping kawaii face) for kitten + master/legendary alternative? Keep open eyes always.

  // Big chibi eyes with double highlight
  const eyeWidth = 2.6;
  const eyeHeight = 3.6;
  const eyeY = 48;
  const eyesSvg = `
    <ellipse cx="40" cy="${eyeY}" rx="${eyeWidth}" ry="${eyeHeight}" fill="${eyeColor}"/>
    <ellipse cx="60" cy="${eyeY}" rx="${eyeWidth}" ry="${eyeHeight}" fill="${eyeColor}"/>
    <circle cx="41" cy="${eyeY - 1.2}" r="1.05" fill="#ffffff"/>
    <circle cx="61" cy="${eyeY - 1.2}" r="1.05" fill="#ffffff"/>
    <circle cx="39.2" cy="${eyeY + 1}" r="0.5" fill="#ffffff" opacity="0.7"/>
    <circle cx="59.2" cy="${eyeY + 1}" r="0.5" fill="#ffffff" opacity="0.7"/>
  `;

  // Cute tiny nose + ω mouth
  const noseY = 54;
  const faceSvg = `
    <ellipse cx="50" cy="${noseY}" rx="1.6" ry="1.1" fill="#ff7aa3"/>
    <path d="M50,${noseY + 1} L50,${noseY + 2.3}" stroke="${stroke}" stroke-width="0.9" stroke-linecap="round"/>
    <path d="M50,${noseY + 2.3} Q47,${noseY + 4.5} 45,${noseY + 3}" stroke="${stroke}" stroke-width="1" fill="none" stroke-linecap="round"/>
    <path d="M50,${noseY + 2.3} Q53,${noseY + 4.5} 55,${noseY + 3}" stroke="${stroke}" stroke-width="1" fill="none" stroke-linecap="round"/>
  `;

  // Cheek blush circles
  const blushSvg = `
    <ellipse cx="34" cy="55" rx="3.5" ry="2.2" fill="${blush}" opacity="0.55"/>
    <ellipse cx="66" cy="55" rx="3.5" ry="2.2" fill="${blush}" opacity="0.55"/>
  `;

  // Tiny paws peeking from body
  const pawsSvg = `
    <ellipse cx="42" cy="90" rx="4" ry="2.4" fill="${b.body}" stroke="${stroke}" stroke-width="${sw}"/>
    <ellipse cx="58" cy="90" rx="4" ry="2.4" fill="${b.body}" stroke="${stroke}" stroke-width="${sw}"/>
    <circle cx="42" cy="89.5" r="0.7" fill="#ff9ec0" opacity="0.7"/>
    <circle cx="58" cy="89.5" r="0.7" fill="#ff9ec0" opacity="0.7"/>
  `;

  // Curled tail beside body
  const tailSvg = `
    <path d="M76,72 Q90,68 88,52 Q86,46 80,48"
      stroke="${b.body}" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M76,72 Q90,68 88,52 Q86,46 80,48"
      stroke="${stroke}" stroke-width="${sw}" fill="none" stroke-linecap="round" opacity="0.55"/>
  `;

  const bounceClass = options.bounce ? ' bounce' : '';

  return `<svg viewBox="0 0 100 100" class="cat-svg${bounceClass}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="bellGrad${stageId}" cx="35%" cy="35%" r="70%">
        <stop offset="0%" stop-color="#ffe7b3"/>
        <stop offset="60%" stop-color="#ffc56d"/>
        <stop offset="100%" stop-color="#c48a1a"/>
      </radialGradient>
      <linearGradient id="crownGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#ffe07a"/>
        <stop offset="100%" stop-color="#d49a1a"/>
      </linearGradient>
    </defs>
    <g transform="translate(50,55) scale(${stageScale}) translate(-50,-55)">
      ${sparkleSvg}
      ${tailSvg}
      <!-- body (rounded chibi shape) -->
      <path d="M28,72 Q28,56 36,52 Q50,48 64,52 Q72,56 72,72 Q72,90 50,92 Q28,90 28,72 Z"
        fill="${b.body}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>
      ${bellyHighlight}
      ${bodyMarkings}
      ${pawsSvg}
      <!-- ears -->
      ${earsLeft}
      ${earsRight}
      ${tufts}
      <!-- big round head -->
      <ellipse cx="50" cy="44" rx="24" ry="22" fill="${b.body}" stroke="${stroke}" stroke-width="${sw}"/>
      <!-- subtle face highlight -->
      <ellipse cx="46" cy="38" rx="11" ry="6" fill="${bodyLight}" opacity="0.4"/>
      ${headMarkings}
      ${blushSvg}
      ${eyesSvg}
      ${faceSvg}
      ${collarSvg}
      ${crownSvg}
    </g>
  </svg>`;
}

/* ---------- Default subjects ---------- */
const DEFAULT_SUBJECTS = [
  { id: 'chinese',     nameEn: 'Chinese Characters', nameZh: '漢字',         food: '🍙', breed: 'liHua',        order: 0 },
  { id: 'english',     nameEn: 'English',            nameZh: '英文',         food: '🥪', breed: 'britishSH',    order: 1 },
  { id: 'math',        nameEn: 'Math',               nameZh: '數學',         food: '🧊', breed: 'russianBlue',  order: 2 },
  { id: 'reading',     nameEn: 'Reading & Listening', nameZh: '閱讀／聆聽', food: '📖', breed: 'persian',      order: 3 },
  { id: 'handwriting', nameEn: 'Handwriting',        nameZh: '書寫練習',     food: '✏️', breed: 'ragdoll',      order: 4 },
  { id: 'movement',    nameEn: 'Movement',           nameZh: '身體活動',     food: '⚡', breed: 'bengal',       order: 5 },
  { id: 'deepDive',    nameEn: 'Deep Dive ⭐',        nameZh: '鑽研主題 ⭐',  food: '💎', breed: 'maineCoon',    order: 6 },
  { id: 'lifeSkills',  nameEn: 'Life Skills',        nameZh: '生活自理',     food: '🍳', breed: 'scottishFold', order: 7 },
  { id: 'state',       nameEn: "Today's State",      nameZh: '今日狀態',     food: '💖', breed: 'calico',       order: 8, isState: true },
];

/* ---------- State + storage ---------- */
const STORAGE_KEY = 'learning-log-v1';

function defaultState() {
  return {
    v: 1,
    lang: navigator.language && navigator.language.startsWith('zh') ? 'zh' : 'en',
    subjects: JSON.parse(JSON.stringify(DEFAULT_SUBJECTS)),
    entries: {}, // { 'YYYY-MM-DD': { logs: { subjId: { text, minutes } }, state: { mood, note }, savedAt } }
    petStats: {}, // { subjId: { fedDays, lastFedDate, firstFedDate, history: [{date, minutes}] } }
    streak: { current: 0, best: 0, total: 0, lastLogDate: null },
    freezes: { count: 0, lastEarnedAtTotal: 0 },
  };
}

let state = defaultState();
let draft = {}; // unsaved current-day edits: { subjId: { text, minutes }, state: {...} }

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    state = { ...defaultState(), ...parsed };
    // migrate: ensure subject defaults present, but only if user hasn't ever opened the app
    if (!Array.isArray(state.subjects) || state.subjects.length === 0) {
      state.subjects = JSON.parse(JSON.stringify(DEFAULT_SUBJECTS));
    }
  } catch (e) {
    console.warn('loadState failed:', e);
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

/* ---------- Date helpers ---------- */
function ymd(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}
function parseYmd(s) {
  const [y, m, d] = s.split('-').map(Number);
  return new Date(y, m - 1, d);
}
function daysBetween(a, b) {
  const A = parseYmd(a);
  const B = parseYmd(b);
  return Math.round((B - A) / 86400000);
}
function weekdayLabel(date) {
  return I18N[state.lang].weekdays[date.getDay()];
}

/* ---------- DOM helpers ---------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

function applyI18n() {
  document.documentElement.lang = state.lang === 'zh' ? 'zh-TW' : 'en';
  $$('[data-i18n]').forEach((el) => {
    const k = el.dataset.i18n;
    el.textContent = t(k);
  });
  $$('[data-i18n-placeholder]').forEach((el) => {
    el.placeholder = t(el.dataset.i18nPlaceholder);
  });
  document.title = t('appTitle');
}

/* ---------- Tabs ---------- */
function initTabs() {
  $$('.tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      $$('.tab').forEach((b) => b.classList.remove('active'));
      $$('.tab-panel').forEach((p) => p.classList.remove('active'));
      btn.classList.add('active');
      $('#tab-' + btn.dataset.tab).classList.add('active');
      if (btn.dataset.tab === 'camp') renderCamp();
      if (btn.dataset.tab === 'history') renderHistory();
    });
  });
}

/* ---------- Today rendering ---------- */
function todayStr() {
  return ymd();
}

function ensureDraftFromToday() {
  const today = todayStr();
  const entry = state.entries[today];
  draft = { logs: {}, state: null };
  if (entry) {
    draft.logs = JSON.parse(JSON.stringify(entry.logs || {}));
    draft.state = entry.state ? JSON.parse(JSON.stringify(entry.state)) : null;
  }
}

function renderToday() {
  const today = todayStr();
  const date = new Date();
  $('#todayDate').textContent = `${today} · ${weekdayLabel(date)}`;

  // Streak bar
  $('#streakCurrent').textContent = state.streak.current;
  $('#streakBest').textContent = state.streak.best;
  $('#streakTotal').textContent = state.streak.total;
  $('#streakFreezes').textContent = state.freezes.count;

  // Subjects grid
  const grid = $('#subjectsGrid');
  grid.innerHTML = '';
  const visible = state.subjects
    .filter((s) => !s.paused)
    .sort((a, b) => a.order - b.order);

  visible.forEach((subj) => {
    const card = document.createElement('div');
    card.className = 'subject-card';
    const stats = state.petStats[subj.id] || { fedDays: 0 };
    const stage = stageFor(stats.fedDays);
    const filled =
      (subj.isState && draft.state) ||
      (!subj.isState && draft.logs[subj.id] && (draft.logs[subj.id].text || draft.logs[subj.id].minutes));
    if (filled) card.classList.add('filled');

    card.innerHTML = `
      ${svgCat(subj.breed, stage.id)}
      <div class="subject-name">${state.lang === 'zh' ? subj.nameZh : subj.nameEn}</div>
      <div class="subject-stage">${subj.food} · ${t(stage.labelKey)}</div>
      ${filled ? `<span class="filled-badge">✓</span>` : ''}
    `;
    card.addEventListener('click', () => openSubjectModal(subj));
    grid.appendChild(card);
  });
}

/* ---------- Subject Modal ---------- */
let activeSubject = null;
function openSubjectModal(subj) {
  activeSubject = subj;
  if (subj.isState) {
    openStateModal();
    return;
  }
  $('#subjectModalIcon').textContent = subj.food;
  $('#subjectModalTitle').textContent =
    state.lang === 'zh' ? subj.nameZh : subj.nameEn;
  const cur = draft.logs[subj.id] || { text: '', minutes: '' };
  $('#subjectModalText').value = cur.text || '';
  $('#subjectModalMinutes').value = cur.minutes || '';
  showModal('#subjectModal');
  setTimeout(() => $('#subjectModalText').focus(), 50);
}

function closeSubjectModal() {
  hideModal('#subjectModal');
  activeSubject = null;
}

function saveSubjectModal() {
  if (!activeSubject) return;
  const text = $('#subjectModalText').value.trim();
  const minsRaw = $('#subjectModalMinutes').value.trim();
  const minutes = minsRaw === '' ? null : Math.max(0, parseInt(minsRaw, 10) || 0);
  if (!text && minutes == null) {
    delete draft.logs[activeSubject.id];
  } else {
    draft.logs[activeSubject.id] = { text, minutes };
  }
  closeSubjectModal();
  // Auto-save so the cat actually hatches when the user fills a card.
  // The big "Save & Feed Cats" button stays as a celebration trigger.
  saveDay(true);
}

function clearSubjectModal() {
  $('#subjectModalText').value = '';
  $('#subjectModalMinutes').value = '';
}

/* ---------- State modal (mood) ---------- */
function openStateModal() {
  const cur = draft.state || { mood: null, note: '' };
  $$('#stateModal .mood-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.mood === cur.mood);
  });
  $('#stateModalNote').value = cur.note || '';
  showModal('#stateModal');
}

function closeStateModal() {
  hideModal('#stateModal');
}

function saveStateModal() {
  const moodBtn = $('#stateModal .mood-btn.active');
  const mood = moodBtn ? moodBtn.dataset.mood : null;
  const note = $('#stateModalNote').value.trim();
  if (!mood && !note) {
    draft.state = null;
  } else {
    draft.state = { mood, note };
  }
  closeStateModal();
  // Auto-save so the State (Calico) cat actually hatches.
  saveDay(true);
}

function clearStateModal() {
  $$('#stateModal .mood-btn').forEach((b) => b.classList.remove('active'));
  $('#stateModalNote').value = '';
}

/* ---------- Save the day (commit draft) ---------- */
/* `silent`: called from a modal OK press → skip flash/bounce.
   The cat hatching in-place is feedback enough; the big Save button is the celebration trigger. */
function saveDay(silent = false) {
  const today = todayStr();
  const hasContent =
    Object.keys(draft.logs).length > 0 || draft.state;

  if (!hasContent) {
    // User cleared everything — remove today's entry to keep state consistent
    if (state.entries[today]) {
      delete state.entries[today];
      saveState();
      renderToday();
    }
    if (!silent) flash(t('saveSuccessNoFeed'));
    return;
  }

  // Determine which subjects are NEWLY fed today (not previously in entry today).
  // IMPORTANT: deep-clone the snapshot so it doesn't share references with draft.
  // (Previously, draft.logs and state.entries[today].logs were the same object,
  //  so mutating draft would retroactively change "prev", breaking newlyFed.)
  const prevSaved = state.entries[today]
    ? JSON.parse(JSON.stringify(state.entries[today]))
    : { logs: {}, state: null };
  const newlyFed = [];
  Object.keys(draft.logs).forEach((subjId) => {
    const cur = draft.logs[subjId];
    if (!cur || (!cur.text && cur.minutes == null)) return;
    const prev = prevSaved.logs[subjId];
    if (!prev || (!prev.text && prev.minutes == null)) {
      newlyFed.push(subjId);
    }
  });
  // Also feed the State subject (Calico) when draft.state is filled.
  // (state lives in draft.state, not draft.logs, so the loop above misses it.)
  const stateSubj = state.subjects.find((s) => s.isState);
  if (stateSubj && draft.state && (draft.state.mood || draft.state.note)) {
    const prevS = prevSaved.state;
    const wasFilled = prevS && (prevS.mood || prevS.note);
    if (!wasFilled) newlyFed.push(stateSubj.id);
  }

  // Save entry — deep-clone draft so future mutations don't alias the saved snapshot.
  state.entries[today] = {
    logs: JSON.parse(JSON.stringify(draft.logs)),
    state: draft.state ? JSON.parse(JSON.stringify(draft.state)) : null,
    savedAt: new Date().toISOString(),
  };

  // Update pet stats for newly fed subjects
  newlyFed.forEach((subjId) => {
    if (!state.petStats[subjId]) {
      state.petStats[subjId] = { fedDays: 0, lastFedDate: null, firstFedDate: today, history: [] };
    }
    const ps = state.petStats[subjId];
    if (ps.lastFedDate !== today) {
      ps.fedDays += 1;
      ps.lastFedDate = today;
      if (!ps.firstFedDate) ps.firstFedDate = today;
    }
    // State subject has no minutes; regular subjects pull from draft.logs.
    const isStateFeed = stateSubj && subjId === stateSubj.id;
    const minutes = isStateFeed ? 0 : (draft.logs[subjId]?.minutes || 0);
    ps.history = ps.history || [];
    ps.history.push({ date: today, minutes });
  });

  // Update streak (treat any saved-with-content day as a "log day")
  const isFirstSaveToday = !prevSaved || (Object.keys(prevSaved.logs || {}).length === 0 && !prevSaved.state);
  let freezeUsed = false;
  if (isFirstSaveToday) {
    if (!state.streak.lastLogDate) {
      state.streak.current = 1;
      state.streak.total = 1;
    } else {
      const gap = daysBetween(state.streak.lastLogDate, today);
      if (gap === 0) {
        // already counted
      } else if (gap === 1) {
        state.streak.current += 1;
        state.streak.total += 1;
      } else if (gap === 2 && state.freezes.count > 0) {
        state.freezes.count -= 1;
        state.streak.current += 1;
        state.streak.total += 1;
        freezeUsed = true;
      } else {
        state.streak.current = 1;
        state.streak.total += 1;
      }
    }
    state.streak.lastLogDate = today;
    if (state.streak.current > state.streak.best) state.streak.best = state.streak.current;
  }

  // Earn freezes (every 5 total days, max 2 in stock)
  let freezeEarned = false;
  const eligible = Math.floor(state.streak.total / 5);
  const earnedSoFar = Math.floor(state.freezes.lastEarnedAtTotal / 5);
  if (eligible > earnedSoFar && state.freezes.count < 2) {
    const grant = Math.min(eligible - earnedSoFar, 2 - state.freezes.count);
    if (grant > 0) {
      state.freezes.count += grant;
      freezeEarned = true;
    }
    state.freezes.lastEarnedAtTotal = eligible * 5;
  }

  saveState();
  renderToday();

  if (silent) return;

  // Animate cats that got fed
  setTimeout(() => {
    $$('.subject-card').forEach((card) => {
      const svg = card.querySelector('.cat-svg');
      if (svg) {
        svg.classList.remove('bounce');
        // restart animation
        void svg.offsetWidth;
        svg.classList.add('bounce');
      }
    });
  }, 50);

  let msg = newlyFed.length > 0 ? t('saveSuccess') : t('saveSuccessNoFeed');
  if (freezeUsed) msg += '\n' + t('freezeUsed');
  if (freezeEarned) msg += '\n' + t('freezeEarned');
  flash(msg);
}

function flash(msg) {
  const el = $('#saveFeedback');
  el.textContent = msg;
  el.hidden = false;
  setTimeout(() => {
    el.hidden = true;
  }, 3000);
}

/* ---------- Pet Camp ---------- */
function renderCamp() {
  const grid = $('#campGrid');
  grid.innerHTML = '';
  state.subjects
    .slice()
    .sort((a, b) => a.order - b.order)
    .forEach((subj) => {
      const stats = state.petStats[subj.id] || { fedDays: 0 };
      const stage = stageFor(stats.fedDays);
      const breed = BREEDS[subj.breed] || BREEDS.britishSH;
      const card = document.createElement('div');
      card.className = 'camp-cat' + (subj.paused ? ' paused' : '');
      card.innerHTML = `
        ${svgCat(subj.breed, stage.id)}
        <div class="cat-name">${state.lang === 'zh' ? subj.nameZh : subj.nameEn}</div>
        <div class="cat-breed">${state.lang === 'zh' ? breed.nameZh : breed.nameEn}</div>
        <div class="cat-stage">${t(stage.labelKey)}${subj.paused ? ' · 💤' : ''}</div>
        <div class="cat-days">📚 ${stats.fedDays} ${t('fedDays')}</div>
      `;
      card.addEventListener('click', () => openCatDetail(subj));
      grid.appendChild(card);
    });
}

function openCatDetail(subj) {
  const stats = state.petStats[subj.id] || { fedDays: 0, history: [] };
  const stage = stageFor(stats.fedDays);
  const breed = BREEDS[subj.breed];
  $('#catDetailTitle').textContent = state.lang === 'zh' ? subj.nameZh : subj.nameEn;
  const history = (stats.history || []).slice().reverse().slice(0, 50);
  $('#catDetailBody').innerHTML = `
    <div class="cat-detail-summary">
      ${svgCat(subj.breed, stage.id)}
      <div class="meta">
        <h4>${state.lang === 'zh' ? breed.nameZh : breed.nameEn}</h4>
        <div>${t(stage.labelKey)}</div>
        <div>📚 ${stats.fedDays} ${t('fedDays')}</div>
        ${stats.firstFedDate ? `<div class="hint">since ${stats.firstFedDate}</div>` : ''}
      </div>
    </div>
    <h4>${t('feedHistoryTitle')}</h4>
    <div class="cat-detail-feed-list">
      ${
        history.length === 0
          ? `<div class="hint">—</div>`
          : history
              .map(
                (h) =>
                  `<div class="feed-row"><span>${h.date}</span><span>${h.minutes ? h.minutes + ' min' : '—'}</span></div>`
              )
              .join('')
      }
    </div>
  `;
  showModal('#catDetailModal');
}

/* ---------- History ---------- */
function renderHistory() {
  const list = $('#historyList');
  const dates = Object.keys(state.entries).sort().reverse();
  if (dates.length === 0) {
    list.innerHTML = `<div class="hint">${t('historySummaryEmpty')}</div>`;
    return;
  }
  list.innerHTML = dates
    .map((d) => {
      const e = state.entries[d];
      const subjCount = Object.keys(e.logs || {}).length + (e.state ? 1 : 0);
      const moodEmoji = e.state?.mood
        ? { good: '😊', ok: '😐', hard: '😣' }[e.state.mood]
        : '';
      return `
        <div class="history-item">
          <div>
            <div class="history-date">${d} ${moodEmoji}</div>
            <div class="history-summary">${subjCount} ${t('fedDays').replace('fed days', 'subjects').replace('餵食天數','格')}</div>
          </div>
          <div class="history-actions">
            <button class="secondary-btn" data-export-day="${d}">📄 .md</button>
          </div>
        </div>`;
    })
    .join('');
  $$('[data-export-day]', list).forEach((b) => {
    b.addEventListener('click', () => downloadDayMd(b.dataset.exportDay));
  });
}

/* ---------- MD generation ---------- */
function dayToMd(dateStr) {
  const e = state.entries[dateStr];
  if (!e) return '';
  const lang = state.lang;
  const date = parseYmd(dateStr);
  const wd = I18N[lang].weekdays[date.getDay()];
  const lines = [];
  lines.push(`# ${lang === 'zh' ? '學習紀錄' : 'Learning Log'} — ${dateStr} (${wd})`);
  lines.push('');
  if (e.state) {
    const moodLabel = {
      good: lang === 'zh' ? '😊 好日子' : '😊 Good day',
      ok: lang === 'zh' ? '😐 普通' : '😐 OK',
      hard: lang === 'zh' ? '😣 辛苦' : '😣 Hard day',
    }[e.state.mood] || '';
    const noteText = e.state.note ? ` · ${e.state.note}` : '';
    lines.push(`**${lang === 'zh' ? '今日狀態' : 'State'}:** ${moodLabel}${noteText}`);
    lines.push('');
  }
  // Logs in subject order
  const subjOrder = state.subjects.slice().sort((a, b) => a.order - b.order);
  subjOrder.forEach((subj) => {
    if (subj.isState) return;
    const log = e.logs?.[subj.id];
    if (!log || (!log.text && !log.minutes)) return;
    const breed = BREEDS[subj.breed] || {};
    const breedName = lang === 'zh' ? breed.nameZh : breed.nameEn;
    const subjName = lang === 'zh' ? subj.nameZh : subj.nameEn;
    lines.push(`## ${subjName} ${subj.food}  *(${breedName})*`);
    if (log.text) lines.push(log.text);
    if (log.minutes) lines.push(`*${log.minutes} ${lang === 'zh' ? '分鐘' : 'min'}*`);
    lines.push('');
  });
  // Pets fed line
  const fedFoods = subjOrder
    .filter((s) => !s.isState && e.logs?.[s.id] && (e.logs[s.id].text || e.logs[s.id].minutes))
    .map((s) => s.food);
  if (fedFoods.length > 0) {
    lines.push('---');
    lines.push(`*${lang === 'zh' ? '今天餵了' : 'Pets fed today'}: ${fedFoods.join(' ')}*`);
  }
  return lines.join('\n');
}

function downloadDayMd(dateStr) {
  const md = dayToMd(dateStr);
  download(`${dateStr}.md`, md);
}

function downloadMonthMd() {
  const today = todayStr();
  const ym = today.slice(0, 7);
  const dates = Object.keys(state.entries).filter((d) => d.startsWith(ym)).sort();
  if (dates.length === 0) {
    alert(state.lang === 'zh' ? '本月還沒有紀錄。' : 'No entries this month yet.');
    return;
  }
  const md = dates.map(dayToMd).join('\n\n---\n\n');
  download(`learning-log-${ym}.md`, md);
}

function downloadAllMd() {
  const dates = Object.keys(state.entries).sort();
  if (dates.length === 0) {
    alert(state.lang === 'zh' ? '還沒有紀錄。' : 'No entries yet.');
    return;
  }
  const md = dates.map(dayToMd).join('\n\n---\n\n');
  download(`learning-log-all.md`, md);
}

function download(filename, content, mime = 'text/markdown;charset=utf-8') {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => {
    URL.revokeObjectURL(url);
    a.remove();
  }, 100);
}

/* ---------- Settings ---------- */
function openSettings() {
  $$('.lang-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.lang === state.lang);
  });
  renderSubjectsList();
  showModal('#settingsModal');
}

function closeSettings() {
  hideModal('#settingsModal');
}

function renderSubjectsList() {
  const list = $('#subjectsList');
  list.innerHTML = '';
  state.subjects
    .slice()
    .sort((a, b) => a.order - b.order)
    .forEach((subj) => {
      const stats = state.petStats[subj.id] || { fedDays: 0 };
      const stage = stageFor(stats.fedDays);
      const row = document.createElement('div');
      row.className = 'subject-row' + (subj.paused ? ' paused' : '');
      row.innerHTML = `
        <div class="row-cat">${svgCat(subj.breed, stage.id)}</div>
        <div class="row-name">
          ${state.lang === 'zh' ? subj.nameZh : subj.nameEn} ${subj.food}
          <small>${BREEDS[subj.breed] ? (state.lang === 'zh' ? BREEDS[subj.breed].nameZh : BREEDS[subj.breed].nameEn) : ''} · ${t(stage.labelKey)} · ${stats.fedDays}d</small>
        </div>
        <div class="row-actions">
          <button class="icon-btn" data-edit="${subj.id}">✏️</button>
        </div>
      `;
      list.appendChild(row);
    });
  $$('[data-edit]', list).forEach((b) => {
    b.addEventListener('click', () => openSubjectEditor(b.dataset.edit));
  });
}

/* ---------- Subject editor ---------- */
let editingSubjectId = null;
function openSubjectEditor(id) {
  editingSubjectId = id;
  const isNew = id == null;
  const subj = isNew
    ? { nameEn: '', nameZh: '', food: '🍪', breed: pickFreeBreed() }
    : state.subjects.find((s) => s.id === id);
  if (!subj) return;
  $('#subjectEditTitle').textContent = isNew
    ? t('addSubject')
    : (state.lang === 'zh' ? subj.nameZh : subj.nameEn);
  $('#editNameEn').value = subj.nameEn || '';
  $('#editNameZh').value = subj.nameZh || '';
  $('#editFood').value = subj.food || '';
  renderBreedPicker(subj.breed, isNew ? null : subj.id);
  $('#subjectEditDelete').hidden = isNew;
  $('#subjectEditPause').hidden = isNew;
  if (!isNew) {
    $('#subjectEditPause').textContent = subj.paused ? t('resumeBtn') : t('pauseBtn');
  }
  showModal('#subjectEditModal');
}

function pickFreeBreed() {
  const used = new Set(state.subjects.map((s) => s.breed));
  return ALL_BREED_IDS.find((b) => !used.has(b)) || 'tuxedo';
}

let pickedBreed = null;
function renderBreedPicker(currentBreed, currentSubjectId) {
  pickedBreed = currentBreed;
  const used = new Set(
    state.subjects
      .filter((s) => s.id !== currentSubjectId)
      .map((s) => s.breed)
  );
  const picker = $('#breedPicker');
  picker.innerHTML = ALL_BREED_IDS.map((bid) => {
    const b = BREEDS[bid];
    const isUsed = used.has(bid);
    const isSel = bid === currentBreed;
    return `
      <div class="breed-option${isSel ? ' selected' : ''}${isUsed && !isSel ? ' in-use' : ''}" data-breed="${bid}">
        ${svgCat(bid, 'adult')}
        <div class="breed-label">${state.lang === 'zh' ? b.nameZh : b.nameEn}</div>
      </div>`;
  }).join('');
  $$('.breed-option', picker).forEach((opt) => {
    opt.addEventListener('click', () => {
      if (opt.classList.contains('in-use')) return;
      $$('.breed-option', picker).forEach((o) => o.classList.remove('selected'));
      opt.classList.add('selected');
      pickedBreed = opt.dataset.breed;
    });
  });
}

function saveSubjectEditor() {
  const nameEn = $('#editNameEn').value.trim();
  const nameZh = $('#editNameZh').value.trim();
  const food = $('#editFood').value.trim() || '🍪';
  if (!nameEn && !nameZh) {
    alert(state.lang === 'zh' ? '請至少輸入一個名稱。' : 'Please enter at least one name.');
    return;
  }
  if (editingSubjectId == null) {
    // new
    const id = 'custom_' + Date.now();
    const order = Math.max(0, ...state.subjects.map((s) => s.order)) + 1;
    state.subjects.push({
      id,
      nameEn: nameEn || nameZh,
      nameZh: nameZh || nameEn,
      food,
      breed: pickedBreed,
      order,
    });
  } else {
    const subj = state.subjects.find((s) => s.id === editingSubjectId);
    subj.nameEn = nameEn || subj.nameEn;
    subj.nameZh = nameZh || subj.nameZh;
    subj.food = food;
    subj.breed = pickedBreed;
  }
  saveState();
  hideModal('#subjectEditModal');
  renderSubjectsList();
  renderToday();
}

function pauseToggleSubject() {
  const subj = state.subjects.find((s) => s.id === editingSubjectId);
  if (!subj) return;
  if (!subj.paused) {
    confirmDialog(t('confirmPause'), () => {
      subj.paused = true;
      saveState();
      hideModal('#subjectEditModal');
      renderSubjectsList();
      renderToday();
    });
  } else {
    subj.paused = false;
    saveState();
    hideModal('#subjectEditModal');
    renderSubjectsList();
    renderToday();
  }
}

function deleteSubject() {
  confirmDialog(t('confirmDelete'), () => {
    state.subjects = state.subjects.filter((s) => s.id !== editingSubjectId);
    delete state.petStats[editingSubjectId];
    saveState();
    hideModal('#subjectEditModal');
    renderSubjectsList();
    renderToday();
  });
}

/* ---------- Confirm dialog ---------- */
let confirmCb = null;
function confirmDialog(message, cb) {
  $('#confirmMessage').textContent = message;
  confirmCb = cb;
  showModal('#confirmModal');
}
function confirmOk() {
  hideModal('#confirmModal');
  if (confirmCb) confirmCb();
  confirmCb = null;
}
function confirmCancel() {
  hideModal('#confirmModal');
  confirmCb = null;
}

/* ---------- Modal helpers ---------- */
function showModal(sel) {
  $(sel).hidden = false;
}
function hideModal(sel) {
  $(sel).hidden = true;
}

/* ---------- Backup / Restore ---------- */
function exportJson() {
  download('learning-log-backup.json', JSON.stringify(state, null, 2), 'application/json');
}
function importJsonFile(file) {
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(reader.result);
      if (!parsed.subjects || !parsed.entries) throw new Error('invalid');
      state = { ...defaultState(), ...parsed };
      saveState();
      applyI18n();
      ensureDraftFromToday();
      renderToday();
      renderSubjectsList();
      alert(state.lang === 'zh' ? '匯入成功。' : 'Imported.');
    } catch (e) {
      alert(state.lang === 'zh' ? '檔案無效。' : 'Invalid file.');
    }
  };
  reader.readAsText(file);
}
function resetAllData() {
  confirmDialog(t('confirmReset'), () => {
    state = defaultState();
    saveState();
    applyI18n();
    ensureDraftFromToday();
    renderToday();
    renderSubjectsList();
  });
}

/* ---------- Import past records (MD) ---------- */
/* Parses MD in the app's own export format (EN or ZH).
   Tolerant: missing minutes, missing breed annotation, extra whitespace are OK. */

function _stripEmoji(s) {
  // Remove emoji + variation selectors, keep letters/punctuation
  return s.replace(/\p{Extended_Pictographic}/gu, '').replace(/[︎️‍]/g, '').trim();
}

function _matchSubjectFromHeader(header) {
  // header example: "Chinese Characters 🍙  *(Chinese Li Hua)*" or "漢字 🍙"
  const stripped = header.replace(/\*\([^)]*\)\*/g, '').trim();
  const cleaned = _stripEmoji(stripped).replace(/\s+/g, ' ').trim();
  const lower = cleaned.toLowerCase();

  // Try exact name match (EN or ZH)
  for (const subj of state.subjects) {
    if (subj.nameEn && subj.nameEn.toLowerCase() === lower) return subj.id;
    if (subj.nameZh && subj.nameZh === cleaned) return subj.id;
  }
  // Try emoji food match
  const m = stripped.match(/\p{Extended_Pictographic}/u);
  if (m) {
    const emoji = m[0];
    for (const subj of state.subjects) {
      if (subj.food === emoji) return subj.id;
    }
  }
  // Try partial / contained match (helps with localized names, deep-dive ⭐ etc.)
  for (const subj of state.subjects) {
    const en = (subj.nameEn || '').toLowerCase();
    const zh = subj.nameZh || '';
    if (en && (lower.includes(en) || en.includes(lower))) return subj.id;
    if (zh && (cleaned.includes(zh) || zh.includes(cleaned))) return subj.id;
  }
  return null;
}

function parseImportMd(md) {
  const result = { days: [], errors: [], unmatchedSubjects: new Set() };
  if (!md) return result;
  md = md.replace(/\r\n/g, '\n');

  // Split by date headers (works for EN and ZH titles)
  const dayBlocks = md.split(/^# (?:Learning Log|學習紀錄)\s*[—\-–]\s*/m);
  // First block is preamble before any header — ignore
  for (let i = 1; i < dayBlocks.length; i++) {
    const block = dayBlocks[i];
    const firstLineEnd = block.indexOf('\n');
    const firstLine = firstLineEnd >= 0 ? block.slice(0, firstLineEnd) : block;
    const dateMatch = firstLine.match(/(\d{4}-\d{2}-\d{2})/);
    if (!dateMatch) {
      result.errors.push(`Block ${i}: no date found`);
      continue;
    }
    const date = dateMatch[1];
    const day = { date, logs: {}, state: null };
    const body = firstLineEnd >= 0 ? block.slice(firstLineEnd + 1) : '';

    // State line: **State:** or **今日狀態:** ...
    const stateMatch = body.match(/^\*\*(?:State|今日狀態)[:：]\*\*\s*(.+)$/m);
    if (stateMatch) {
      const line = stateMatch[1].trim();
      let mood = null;
      if (line.includes('😊')) mood = 'good';
      else if (line.includes('😐')) mood = 'ok';
      else if (line.includes('😣')) mood = 'hard';
      let note = '';
      const sep = line.indexOf('·');
      if (sep >= 0) note = line.slice(sep + 1).trim();
      if (mood || note) day.state = { mood, note };
    }

    // Subject sections — split by ## headers
    const subjBlocks = body.split(/^## /m);
    for (let j = 1; j < subjBlocks.length; j++) {
      const sb = subjBlocks[j];
      const newlineIdx = sb.indexOf('\n');
      const header = newlineIdx >= 0 ? sb.slice(0, newlineIdx) : sb;
      let section = newlineIdx >= 0 ? sb.slice(newlineIdx + 1) : '';

      // Stop at separator/footer
      const stopMatch = section.match(/\n?(---|\*Pets fed today|\*今天餵了)/);
      if (stopMatch) section = section.slice(0, stopMatch.index);

      // Extract minutes line if present (italic, last)
      let minutes = null;
      const minMatch = section.match(/\n?\s*\*(\d+)\s*(?:min|minutes|分鐘)\*\s*$/);
      if (minMatch) {
        minutes = parseInt(minMatch[1], 10);
        section = section.slice(0, minMatch.index);
      }

      const text = section.trim();
      const subjId = _matchSubjectFromHeader(header);
      if (!subjId) {
        result.unmatchedSubjects.add(_stripEmoji(header).replace(/\*\([^)]*\)\*/g, '').trim());
        continue;
      }
      if (!text && minutes == null) continue;
      day.logs[subjId] = { text, minutes };
    }
    result.days.push(day);
  }
  return result;
}

/* Recalc petStats from state.entries (full rebuild) */
function recalcPetStatsFromEntries() {
  const stats = {};
  const stateSubj = state.subjects.find((s) => s.isState);
  const bump = (subjId, date, minutes) => {
    if (!stats[subjId]) {
      stats[subjId] = { fedDays: 0, lastFedDate: null, firstFedDate: date, history: [] };
    }
    const ps = stats[subjId];
    if (ps.lastFedDate !== date) {
      ps.fedDays += 1;
      ps.lastFedDate = date;
    }
    if (!ps.firstFedDate || date < ps.firstFedDate) ps.firstFedDate = date;
    ps.history.push({ date, minutes: minutes || 0 });
  };
  Object.keys(state.entries).sort().forEach((date) => {
    const entry = state.entries[date];
    // Regular subject logs
    Object.entries(entry.logs || {}).forEach(([subjId, log]) => {
      if (!log || (!log.text && (log.minutes == null || log.minutes === ''))) return;
      bump(subjId, date, log.minutes);
    });
    // State subject (mood/note) — feeds the Calico cat
    if (stateSubj && entry.state && (entry.state.mood || entry.state.note)) {
      bump(stateSubj.id, date, 0);
    }
  });
  state.petStats = stats;
}

/* Recalc streak from state.entries (full rebuild). Preserves freezes. */
function recalcStreakFromEntries() {
  const dates = Object.keys(state.entries)
    .filter((d) => {
      const e = state.entries[d];
      return e && (Object.keys(e.logs || {}).length > 0 || e.state);
    })
    .sort();
  if (dates.length === 0) {
    state.streak = { current: 0, best: 0, total: 0, lastLogDate: null };
    return;
  }
  // best: longest run of consecutive dates anywhere
  let best = 1, run = 1;
  for (let i = 1; i < dates.length; i++) {
    if (daysBetween(dates[i - 1], dates[i]) === 1) {
      run++;
      if (run > best) best = run;
    } else {
      run = 1;
    }
  }
  // current: consecutive run ending at latest date
  let cur = 1;
  for (let i = dates.length - 2; i >= 0; i--) {
    if (daysBetween(dates[i], dates[i + 1]) === 1) cur++;
    else break;
  }
  state.streak = {
    current: cur,
    best: Math.max(best, state.streak.best || 0),
    total: dates.length,
    lastLogDate: dates[dates.length - 1],
  };
}

function applyImportMd(parsed) {
  let merged = 0;
  let added = 0;
  parsed.days.forEach((day) => {
    if (state.entries[day.date]) {
      // Merge logs — imported wins for same subject
      state.entries[day.date].logs = {
        ...(state.entries[day.date].logs || {}),
        ...day.logs,
      };
      // Imported state wins if present
      if (day.state) state.entries[day.date].state = day.state;
      merged++;
    } else {
      state.entries[day.date] = {
        logs: day.logs,
        state: day.state,
        savedAt: new Date().toISOString(),
      };
      added++;
    }
  });

  // Full rebuild of derived data
  recalcPetStatsFromEntries();
  recalcStreakFromEntries();
  saveState();

  return { merged, added };
}

/* ---------- Import MD UI ---------- */
let _importParsedCache = null;

function openImportMdModal() {
  $('#importMdText').value = '';
  $('#importPreview').hidden = true;
  $('#importPreview').innerHTML = '';
  $('#importApplyBtn').hidden = true;
  _importParsedCache = null;
  showModal('#importMdModal');
}

function handleImportFile(file) {
  const reader = new FileReader();
  reader.onload = () => {
    $('#importMdText').value = reader.result;
    parseImportInput();
  };
  reader.readAsText(file);
}

function parseImportInput() {
  const md = $('#importMdText').value.trim();
  const preview = $('#importPreview');
  if (!md) {
    preview.hidden = false;
    preview.innerHTML = `<div class="import-error">${t('emptyImport')}</div>`;
    $('#importApplyBtn').hidden = true;
    _importParsedCache = null;
    return;
  }
  const parsed = parseImportMd(md);
  _importParsedCache = parsed;
  if (parsed.days.length === 0) {
    preview.hidden = false;
    preview.innerHTML = `<div class="import-error">${t('nothingParsed')}</div>`;
    $('#importApplyBtn').hidden = true;
    return;
  }

  // Build preview
  let mergeCount = 0;
  let addCount = 0;
  const subjBumps = {};
  parsed.days.forEach((d) => {
    if (state.entries[d.date]) mergeCount++;
    else addCount++;
    Object.keys(d.logs).forEach((sid) => {
      subjBumps[sid] = (subjBumps[sid] || 0) + 1;
    });
  });

  const lines = [];
  lines.push(`<div class="import-stat"><strong>${t('daysFound').replace('{n}', parsed.days.length)}</strong></div>`);
  lines.push(`<div class="import-stat">${t('datesNew').replace('{n}', addCount)}</div>`);
  lines.push(`<div class="import-stat">${t('datesMerge').replace('{n}', mergeCount)}</div>`);

  // Subjects affected
  const sortedSubjs = Object.entries(subjBumps).sort((a, b) => b[1] - a[1]);
  if (sortedSubjs.length > 0) {
    const subjLines = sortedSubjs.map(([sid, n]) => {
      const subj = state.subjects.find((s) => s.id === sid);
      const name = subj ? (state.lang === 'zh' ? subj.nameZh : subj.nameEn) : sid;
      return `<li>${subj?.food || ''} ${name}: +${n}</li>`;
    });
    lines.push(`<div class="import-stat"><strong>${t('subjectsAffected')}:</strong></div>`);
    lines.push(`<ul class="import-list">${subjLines.join('')}</ul>`);
  }

  if (parsed.unmatchedSubjects && parsed.unmatchedSubjects.size > 0) {
    const items = [...parsed.unmatchedSubjects].map((s) => `<li>${s}</li>`).join('');
    lines.push(`<div class="import-warn"><strong>${t('unmatchedSubjects')}:</strong><ul class="import-list">${items}</ul></div>`);
  }

  if (parsed.errors.length > 0) {
    lines.push(`<div class="import-warn"><strong>${t('parseErrors')}</strong><ul class="import-list">${parsed.errors.map((e) => `<li>${e}</li>`).join('')}</ul></div>`);
  }

  preview.hidden = false;
  preview.innerHTML = lines.join('');
  $('#importApplyBtn').hidden = false;
}

function applyImport() {
  if (!_importParsedCache || _importParsedCache.days.length === 0) return;
  const result = applyImportMd(_importParsedCache);
  hideModal('#importMdModal');
  ensureDraftFromToday();
  renderToday();
  renderCamp();
  renderHistory();
  flash(
    t('importedSuccess')
      .replace('{n}', result.added + result.merged)
      .replace('{added}', result.added)
      .replace('{merged}', result.merged)
  );
  _importParsedCache = null;
}

/* ---------- Wire up ---------- */
function initEvents() {
  $('#langBtn').addEventListener('click', () => {
    state.lang = state.lang === 'en' ? 'zh' : 'en';
    saveState();
    applyI18n();
    renderToday();
    renderCamp();
    renderHistory();
  });
  $('#settingsBtn').addEventListener('click', openSettings);
  $('#settingsModalClose').addEventListener('click', closeSettings);

  $('#saveBtn').addEventListener('click', saveDay);

  // Subject modal
  $('#subjectModalClose').addEventListener('click', closeSubjectModal);
  $('#subjectModalSave').addEventListener('click', saveSubjectModal);
  $('#subjectModalClear').addEventListener('click', clearSubjectModal);

  // State modal
  $('#stateModalClose').addEventListener('click', closeStateModal);
  $('#stateModalSave').addEventListener('click', saveStateModal);
  $('#stateModalClear').addEventListener('click', clearStateModal);
  $$('#stateModal .mood-btn').forEach((b) => {
    b.addEventListener('click', () => {
      $$('#stateModal .mood-btn').forEach((x) => x.classList.remove('active'));
      b.classList.add('active');
    });
  });

  // Settings: language
  $$('.lang-btn').forEach((b) => {
    b.addEventListener('click', () => {
      state.lang = b.dataset.lang;
      saveState();
      applyI18n();
      $$('.lang-btn').forEach((x) => x.classList.toggle('active', x.dataset.lang === state.lang));
      renderToday();
      renderCamp();
      renderHistory();
      renderSubjectsList();
    });
  });

  // Add subject
  $('#addSubjectBtn').addEventListener('click', () => openSubjectEditor(null));
  $('#subjectEditClose').addEventListener('click', () => hideModal('#subjectEditModal'));
  $('#subjectEditSave').addEventListener('click', saveSubjectEditor);
  $('#subjectEditPause').addEventListener('click', pauseToggleSubject);
  $('#subjectEditDelete').addEventListener('click', deleteSubject);

  // Cat detail
  $('#catDetailClose').addEventListener('click', () => hideModal('#catDetailModal'));

  // History
  $('#exportMonthBtn').addEventListener('click', downloadMonthMd);
  $('#exportAllBtn').addEventListener('click', downloadAllMd);

  // Backup
  $('#exportJsonBtn').addEventListener('click', exportJson);
  $('#importJsonBtn').addEventListener('click', () => $('#importJsonInput').click());
  $('#importJsonInput').addEventListener('change', (e) => {
    if (e.target.files[0]) importJsonFile(e.target.files[0]);
  });
  $('#resetBtn').addEventListener('click', resetAllData);

  // Import past records (MD)
  $('#importMdBtn').addEventListener('click', openImportMdModal);
  $('#importMdClose').addEventListener('click', () => hideModal('#importMdModal'));
  $('#importParseBtn').addEventListener('click', parseImportInput);
  $('#importApplyBtn').addEventListener('click', applyImport);
  $('#importFileBtn').addEventListener('click', () => $('#importFileInput').click());
  $('#importFileInput').addEventListener('change', (e) => {
    if (e.target.files[0]) handleImportFile(e.target.files[0]);
  });

  // Confirm modal
  $('#confirmOk').addEventListener('click', confirmOk);
  $('#confirmCancel').addEventListener('click', confirmCancel);

  // Close modals on backdrop click
  $$('.modal').forEach((m) => {
    m.addEventListener('click', (e) => {
      if (e.target === m) m.hidden = true;
    });
  });
}

/* ---------- PWA / SW ---------- */
function registerSW() {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('sw.js').catch(() => {});
    });
  }
}

/* ---------- Boot ---------- */
function boot() {
  loadState();
  applyI18n();
  initTabs();
  initEvents();
  ensureDraftFromToday();
  renderToday();
  registerSW();
}

document.addEventListener('DOMContentLoaded', boot);
