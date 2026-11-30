export const extensions={
  "flowers": [
    [
      "Bring a bottle of ___ when you walk outside.",
      "water",
      "水",
      "外出散步時帶一瓶水。"
    ],
    [
      "A hat can keep your head ___ on a sunny day.",
      "cool",
      "涼爽的",
      "晴天戴帽子能讓頭部保持涼爽。"
    ],
    [
      "Do not ___ the flowers in the field.",
      "pick",
      "摘取",
      "不要摘花田裡的花。"
    ],
    [
      "Please keep the area ___.",
      "clean",
      "乾淨的",
      "請保持這個區域乾淨。"
    ],
    [
      "Take a bus if you do not want to ___.",
      "drive",
      "開車",
      "如果不想開車，可以搭公車。"
    ]
  ],
  "ai": [
    [
      "A computer can follow a set of ___.",
      "instructions",
      "指令",
      "電腦可以遵循一組指令。"
    ],
    [
      "Students should check whether the answer is ___.",
      "correct",
      "正確的",
      "學生應確認答案是否正確。"
    ],
    [
      "Never share your private ___ with a chatbot.",
      "information",
      "資訊",
      "不要向聊天機器人透露私人資訊。"
    ],
    [
      "Ask a teacher when a task is too ___.",
      "difficult",
      "困難的",
      "任務太困難時請教老師。"
    ],
    [
      "It is important to ___ AI wisely.",
      "use",
      "使用",
      "明智使用 AI 很重要。"
    ]
  ],
  "road": [
    [
      "Look both ways before you ___ a street.",
      "cross",
      "穿越",
      "過馬路前要看兩邊。"
    ],
    [
      "Wait for a green ___ at the crossing.",
      "light",
      "燈",
      "在路口等待綠燈。"
    ],
    [
      "Wear a helmet when you ride a ___.",
      "bike",
      "腳踏車",
      "騎腳踏車時戴安全帽。"
    ],
    [
      "Do not run when the road is ___.",
      "busy",
      "繁忙的",
      "道路繁忙時不要奔跑。"
    ],
    [
      "Keep your eyes on the road and put away your ___.",
      "phone",
      "手機",
      "注意路況並收起手機。"
    ]
  ],
  "friday": [
    [
      "You can listen to your favorite ___ on the way home.",
      "music",
      "音樂",
      "回家途中可以聽最喜歡的音樂。"
    ],
    [
      "Some people ___ a meal for their family.",
      "cook",
      "烹煮",
      "有些人為家人煮一餐。"
    ],
    [
      "Others play a ___ with a friend.",
      "game",
      "遊戲",
      "其他人和朋友一起玩遊戲。"
    ],
    [
      "Getting enough ___ can help you feel better.",
      "sleep",
      "睡眠",
      "睡眠充足能讓你感覺更好。"
    ],
    [
      "Make a simple ___ for the weekend.",
      "plan",
      "計畫",
      "為週末制定簡單的計畫。"
    ]
  ],
  "green": [
    [
      "We can also ___ paper instead of throwing it away.",
      "save",
      "節省",
      "我們也能節省紙張，而非丟棄它。"
    ],
    [
      "Use a bottle that you can ___ again.",
      "fill",
      "裝滿",
      "使用可再次裝滿的瓶子。"
    ],
    [
      "Take a short ___ instead of driving nearby.",
      "walk",
      "散步",
      "去附近時走一小段路而非開車。"
    ],
    [
      "Keep the river free of ___.",
      "trash",
      "垃圾",
      "不要讓垃圾進入河流。"
    ],
    [
      "Small actions can make a big ___.",
      "difference",
      "差異",
      "小小的行動能帶來大改變。"
    ]
  ]
};
function assemble(rows) {
  const parts=[''],answers=[],meanings=[],explanations=[],sentenceTranslations=[];
  rows.forEach(([sentence,word,meaning,zh],i)=>{
    const [before,after]=sentence.split('___');
    parts[parts.length-1]+=(i?' ':'')+before;
    parts.push(after);
    answers.push(word);meanings.push(meaning);
    explanations.push('完整句：'+sentence.replace('___',word));
    sentenceTranslations.push(zh);
  });
  return {parts,answers,meanings,explanations,sentenceTranslations,translation:sentenceTranslations.join('')};
}
export function extendLesson(a,oldTranslations) {
  const rows=extensions[a.id];
  if(!rows)return a;
  const extra=assemble(rows);
  const parts=[...a.parts];
  parts[parts.length-1]+=' '+extra.parts[0];
  parts.push(...extra.parts.slice(1));
  return {...a,parts,answers:[...a.answers,...extra.answers],meanings:[...a.meanings,...extra.meanings],explanations:[...a.explanations,...extra.explanations],sentenceTranslations:[...oldTranslations,...extra.sentenceTranslations],translation:a.translation+extra.translation,source:a.source+' · 後五題為延伸學習情境'};
}


