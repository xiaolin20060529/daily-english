export const inlineTranslations = {
  "flowers": [
    "這個週末，人們可以在嘉義看見許多花朵。",
    "市府正在舉辦一場特別活動。",
    "家人可以在花田散步，欣賞美麗的色彩。",
    "這個活動也是了解自然與當地生活的一種方式。",
    "人們可以拍照，和朋友一起度過時光。",
    "這是造訪城市的好時機。"
  ],
  "ai": [
    "奈及利亞一個團體於 11 月 26 日舉行一場 AI 相關活動。",
    "約五十人前來了解這個主題。",
    "一位老師與其他專家談論 AI 如何幫助人們。",
    "他們也觀看了一部關於台灣科技的影片。",
    "AI 應用於日常生活的許多方面。",
    "這場活動讓人們有機會分享新想法。"
  ],
  "road": [
    "台灣一所學校邀請一位警官教學生認識交通安全。",
    "這些學生來自越南。",
    "他們學習當地規則與出行時保持安全的方法。",
    "警官使用日常生活的例子，讓課程容易理解。",
    "學生回答問題，也在課堂上玩得很開心。",
    "遇到問題時，他們可以向老師求助。"
  ],
  "friday": [
    "許多人期待星期五。",
    "工作一整週後，他們終於可以休息。",
    "有些人喜歡和朋友見面吃晚餐。",
    "其他人想待在家看電影。",
    "每個人都有不同的放鬆方式。",
    "你星期五晚上喜歡做什麼？"
  ],
  "green": [
    "有些人看到公園裡有垃圾時會感到不開心。",
    "乾淨的公園對每個人都有益，我們都能提供幫助。",
    "與其購買新袋子，我們可以重複使用舊袋子。",
    "有些公司把二手衣物出口到其他國家。",
    "我們把垃圾丟進垃圾桶時不應粗心。"
  ]
};
const curated = {
  "unhappy": [
    [
      "un",
      "字首",
      "不、相反"
    ],
    [
      "happy",
      "基礎詞",
      "快樂的"
    ],
    "不快樂 → 不開心的",
    "unfair（不公平的）、unknown（未知的）、unlucky（不幸的）"
  ],
  "helpful": [
    [
      "help",
      "基礎詞",
      "幫助"
    ],
    [
      "ful",
      "字尾",
      "充滿…的、具有…的"
    ],
    "有幫助的",
    "careful（小心的）、useful（有用的）、hopeful（有希望的）"
  ],
  "reuse": [
    [
      "re",
      "字首",
      "再次、重新"
    ],
    [
      "use",
      "基礎詞",
      "使用"
    ],
    "再次使用",
    "rewrite（重寫）、rebuild（重建）、reread（重讀）"
  ],
  "export": [
    [
      "ex",
      "字首",
      "向外、出去"
    ],
    [
      "port",
      "字根",
      "搬運、運送"
    ],
    "向外運送 → 出口",
    "import（進口）、transport（運輸）、exit（出去；含 ex-）"
  ],
  "careless": [
    [
      "care",
      "基礎詞",
      "注意、關心"
    ],
    [
      "less",
      "字尾",
      "缺乏、沒有…的"
    ],
    "缺乏注意 → 粗心的",
    "hopeless（無望的）、useless（無用的）、homeless（無家可歸的）"
  ],
  "flowers": [
    [
      "flower",
      "基礎詞",
      "花"
    ],
    [
      "s",
      "複數字尾",
      "多於一個"
    ],
    "花朵（複數）",
    "books（書本）、trees（樹木）"
  ],
  "pictures": [
    [
      "picture",
      "基礎詞",
      "圖片、照片"
    ],
    [
      "s",
      "複數字尾",
      "多於一個"
    ],
    "照片（複數）",
    "books（書本）、flowers（花朵）"
  ],
  "ideas": [
    [
      "idea",
      "基礎詞",
      "想法"
    ],
    [
      "s",
      "複數字尾",
      "多於一個"
    ],
    "想法（複數）",
    "plans（計畫）、dreams（夢想）"
  ],
  "rules": [
    [
      "rule",
      "基礎詞",
      "規則"
    ],
    [
      "s",
      "複數字尾",
      "多於一個"
    ],
    "規則（複數）",
    "games（遊戲）、books（書本）"
  ],
  "friends": [
    [
      "friend",
      "基礎詞",
      "朋友"
    ],
    [
      "s",
      "複數字尾",
      "多於一個"
    ],
    "朋友（複數）",
    "classmates（同學）、students（學生）"
  ],
  "understand": [
    [
      "understand",
      "整體記憶",
      "理解；不可把 un- 當成否定字首"
    ],
    "理解（現代用法不宜硬拆）",
    "understanding（理解）、understood（過去式）"
  ],
  "relax": [
    [
      "relax",
      "整體記憶",
      "放鬆；不宜將 re- 解讀為再次"
    ],
    "放鬆",
    "relaxed（放鬆的）、relaxing（令人放鬆的）"
  ],
  "enjoy": [
    [
      "en",
      "字首",
      "使、使進入某狀態（歷史構詞）"
    ],
    [
      "joy",
      "基礎詞",
      "喜悅"
    ],
    "享受、感到愉快；並非所有 en 開頭單字都適用。",
    "enable（使能夠）、enrich（使豐富）"
  ]
};
export function splitSentences(article) {
  const marked=article.parts.map((p,i)=>p+(i<article.answers.length?'§'+i+'§':'')).join('');
  return (marked.match(/[^.!?]+(?:[.!?]+|$)/g)||[marked]).map(s=>s.trim()).filter(Boolean);
}
export function morphology(article,i) {
  const word=article.answers[i].toLowerCase();
  if(Object.prototype.hasOwnProperty.call(curated,word)){
    const row=curated[word];
    return {pieces:row.slice(0,-2).map(([part,kind,meaning])=>({part,kind,meaning})),combined:row[row.length-2],examples:row[row.length-1],generated:false};
  }
  const m=article.morphology?.[i];
  if(m && Array.isArray(m.pieces) && m.pieces.length && m.pieces.every(p=>p&&typeof p.part==='string'&&typeof p.kind==='string'&&typeof p.meaning==='string') && m.pieces.map(p=>p.part.replace(/-/g,'')).join('').toLowerCase()===word && typeof m.combined==='string'&&typeof m.examples==='string') return {...m,generated:true};
  return {pieces:[{part:article.answers[i],kind:'整體記憶',meaning:article.meanings[i]}],combined:'此字尚無適合初學者的構詞拆解，不強行拆字。',examples:'',generated:false};
}

