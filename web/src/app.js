import { api, profile, saveProfile, assembleCustom } from './local.js';
import { getPhonics } from './phonics.js';
import { words, matchWord, practiceTargets, source as vocabularySource } from '../shared/vocabulary.js';
import { extraReadings } from './reading-200.js';
import { extendLesson } from './lessons.js';
import { mountVoicePicker, speakWord } from './voice.js';
import { inlineTranslations, splitSentences, morphology } from './morphology.js';
const base = [
  {
    id: 'flowers',
    title: 'A Sea of Flowers',
    zh: '嘉義花海生活節',
    cat: '生活',
    source: '中央社訊息服務 · 2026/11/30',
    url: 'https://www.cna.com.tw/postwrite/chi/451581',
    parts: [
      'This weekend, people can see many ',
      ' in Chiayi. The city is holding a special event. Families can walk in the fields and ',
      ' the beautiful colors. The event is also a way to ',
      ' about nature and local life. People can take ',
      ' and spend time with their friends. It is a good ',
      ' to visit the city.',
    ],
    answers: ['flowers', 'enjoy', 'learn', 'pictures', 'time'],
    meanings: ['花朵', '享受', '學習', '照片', '時間'],
    explanations: [
      'many 後面接可數名詞複數。',
      'enjoy the colors 表示欣賞色彩。',
      'learn about 表示了解某事。',
      'take pictures 表示拍照。',
      'a good time to 表示適合做某事的時機。',
    ],
    translation:
      '這個週末，人們可以在嘉義欣賞許多花朵。市府舉辦特別活動。家人可以在花田散步並欣賞美麗的色彩。活動也讓大家了解自然與地方生活。人們可以拍照，和朋友共度時光。這是造訪城市的好時機。',
    color: 'peach',
    symbol: '✿',
  },
  {
    id: 'ai',
    title: 'Learning About AI',
    zh: '奈及利亞校友的 AI 工作坊',
    cat: '科技',
    source: '中央社訊息服務 · 2026/11/30',
    url: 'https://www.cna.com.tw/postwrite/chi/451478',
    parts: [
      'A group in Nigeria held a meeting about AI on November 26. About fifty people came to ',
      ' about the topic. A teacher and other experts talked about how AI can ',
      ' people. They also watched a ',
      ' about technology in Taiwan. AI is used in many parts of our daily ',
      ' . The meeting gave people a chance to share new ',
      ' .',
    ],
    answers: ['learn', 'help', 'movie', 'life', 'ideas'],
    meanings: ['學習', '幫助', '電影', '生活', '想法'],
    explanations: [
      'learn about 是了解某個主題。',
      'help people 表示幫助人們。',
      'watch a movie 表示看電影。',
      'daily life 是日常生活。',
      'share ideas 表示分享想法。',
    ],
    translation:
      '奈及利亞一個團體在11月26日舉辦 AI 活動。約五十人前來了解這個主題。老師與專家談論 AI 如何幫助人們。他們也觀看了關於台灣科技的電影。AI 應用在日常生活的許多方面。這場活動讓人們有機會分享新想法。',
    color: 'lavender',
    symbol: '✳',
  },
  {
    id: 'road',
    title: 'Stay Safe on the Road',
    zh: '國際學生學習交通安全',
    cat: '校園',
    source: '中央社訊息服務 · 2026/11/30',
    url: 'https://www.cna.com.tw/postwrite/chi/451492',
    parts: [
      'A school in Taiwan asked a police officer to ',
      ' students about road safety. The students came from Vietnam. They learned about local ',
      ' and ways to stay safe when they travel. The officer used examples from daily life to make the lesson easy to ',
      ' . Students answered questions and had ',
      ' during the lesson. They can ask their teachers for ',
      ' when they have problems.',
    ],
    answers: ['teach', 'rules', 'understand', 'fun', 'help'],
    meanings: ['教導', '規則', '理解', '樂趣', '幫助'],
    explanations: [
      'teach someone about 是教某人認識某事。',
      'local rules 是當地規則。',
      'easy to understand 表示容易理解。',
      'have fun 表示玩得開心。',
      'ask for help 表示尋求幫助。',
    ],
    translation:
      '台灣一所學校邀請警官教學生交通安全。學生來自越南。他們學習當地規則與出行安全。警官運用日常生活的例子讓課程容易理解。學生回答問題，也從課程中獲得樂趣。遇到問題時可以向老師求助。',
    color: 'mint',
    symbol: '↗',
  },
  {
    id: 'friday',
    title: 'Why We Love Fridays',
    zh: '為什麼喜歡星期五？',
    cat: '社群',
    source: '社群風格原創示範 · 非真實 Threads 貼文',
    url: '',
    parts: [
      'Many people look forward to Friday. After a long week of ',
      ' , they can finally take a break. Some people like to meet their ',
      ' for dinner. Others want to stay at ',
      ' and watch a movie. Everyone has a different way to ',
      ' . What do you like to do on Friday ',
      ' ?',
    ],
    answers: ['work', 'friends', 'home', 'relax', 'night'],
    meanings: ['工作', '朋友', '家', '放鬆', '夜晚'],
    explanations: [
      'a week of work 表示一週工作。',
      'meet friends 表示見朋友。',
      'stay at home 表示待在家。',
      'a way to relax 表示放鬆方式。',
      'Friday night 表示星期五晚上。',
    ],
    translation:
      '很多人期待星期五。工作一整週後，終於可以休息。有些人喜歡和朋友吃晚餐，其他人想待在家看電影。每個人都有不同的放鬆方式。星期五晚上你喜歡做什麼？',
    color: 'blue',
    symbol: '☻',
  },
];
base.push({
  "id": "green",
  "title": "Small Changes, Big Help",
  "zh": "生活環保小行動",
  "cat": "生活",
  "source": "生活議題原創教材 · 非新聞報導",
  "url": "",
  "parts": [
    "Some people feel ",
    " when they see trash in a park. A clean park is good for everyone, and we can all be ",
    ". Instead of buying new bags, we can ",
    " old ones. Some companies ",
    " used clothes to other countries. We should not be ",
    " when we put trash into a bin."
  ],
  "answers": [
    "unhappy",
    "helpful",
    "reuse",
    "export",
    "careless"
  ],
  "meanings": [
    "不開心的",
    "有幫助的",
    "重複使用",
    "出口",
    "粗心的"
  ],
  "explanations": [
    "feel unhappy 表示感到不開心。",
    "be helpful 表示提供幫助。",
    "reuse old ones 表示再次使用舊物。",
    "export ... to ... 表示將某物出口到某地。",
    "be careless 表示粗心、不注意。"
  ],
  "translation": "有些人看到公園裡有垃圾時會感到不開心。乾淨的公園對每個人都有益，我們都能提供幫助。與其購買新袋子，我們可以重複使用舊袋子。有些公司把二手衣物出口到其他國家。我們把垃圾丟進垃圾桶時不應粗心。",
  "color": "mint",
  "symbol": "↻"
});
base.forEach((a,i)=>{base[i]=extendLesson(a,inlineTranslations[a.id]);});
base.push(...extraReadings);

const $ = id => document.getElementById(id);
let {records, custom, vocabulary} = await profile();
const categories=['基礎閱讀','生活','科技','校園','社群','自訂'];
let view = 'home',
  filter = '全部',
  current,
  values = [],
  selected = '',
  graded = false,
  bank = [],
  showMeanings = false,
  showTranslation = false;
const save = () => saveProfile({records, custom, vocabulary});
const all = () => [...base, ...custom.filter(a=>a.cat==='自訂')];
const mastered = () => Object.values(vocabulary).filter(v=>v.correct>=3&&v.streak>=2).length;
function coreProgress(){
  const byId=new Map();
  Object.entries(vocabulary).forEach(([w,v])=>{
    const row=matchWord(w);if(!row)return;
    const item=byId.get(row.id)||{correct:0,wrong:0,streak:0,meaning:'',forms:[]};
    item.correct+=v.correct||0;item.wrong+=v.wrong||0;item.streak=Math.max(item.streak,v.streak||0);item.meaning=v.meaning||item.meaning;item.forms.push(w);byId.set(row.id,item);
  });
  return byId;
}
const weakWords = () => Object.entries(vocabulary).filter(([,v])=>v.streak<2&&v.wrong>0).sort((a,b)=>b[1].wrong-a[1].wrong).slice(0,5).map(([w])=>w);
const completed = a => records[a.id]?.size===a.answers.length || (a.answers.length===5&&!!records[a.id]);
const esc = s =>
  String(s ?? '').replace(
    /[&<>"']/g,
    c =>
      ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[
        c
      ]
  );
const today = () => new Date().toLocaleDateString('sv-SE');
const stats = () => {
  const r = Object.values(records);
  const active=all().filter(completed).map(a=>records[a.id]);
  return {
    xp: r.reduce((n, x) => n + x.best * 10, 0),
    done: active.length,
    today: active.filter(x => x.date === today()).length,
  };
};
function nav(v) {
  view = v;
  document
    .querySelectorAll('.nav')
    .forEach(b => b.classList.toggle('active', b.dataset.view === v));
  $('xp').textContent = stats().xp;
  if (v === 'home') home();
  if (v === 'review') review();
  if (v === 'custom') customView();
  if (v === 'progress') progressView();
  window.scrollTo(0, 0);
}
document
  .querySelectorAll('[data-view]')
  .forEach(b => (b.onclick = () => nav(b.dataset.view)));
function home() {
  const s = stats();
  const next=all().find(a=>!completed(a))||all().find(a=>records[a.id]?.wrong?.length)||all()[0];
  $('main').innerHTML =
    '<section class="hero"><div><div class="eyebrow">READ · PLAY · LEARN</div><h1>每日一篇基礎閱讀，<br>練十個英文單字。</h1><p class="sub">用拖曳單字卡解開文章中的空格。<br>國中基礎英文，每篇 10 題 · 約 5–10 分鐘。</p><button class="primary" id="start">開始今日挑戰 →</button></div><div class="goal"><div class="row"><b>今日目標</b><span class="tag">每日 1 篇</span></div><strong>' +
    Math.min(s.today, 1) +
    ' / 1</strong><div class="bar"><span style="width:' +
    Math.min(s.today, 1) * 100 +
    '%"></span></div><div class="sub">已完成 ' +
    s.done +
    ' 篇 · 累積 ' +
    s.xp +
    ' XP</div></div></section><div class="sectionhead"><h2>探索文章</h2><span class="meta">國中基礎教材 · 逐步練習</span></div><div class="filters" id="filters"></div><div class="cards" id="cards"></div>';
  $('start').onclick = () => open(next);
  ['全部', ...categories].forEach(f => {
    const b = document.createElement('button');
    b.className = 'filter' + (filter === f ? ' active' : '');
    b.textContent = f;
    b.onclick = () => {
      filter = f;
      home();
    };
    $('filters').append(b);
  });
  const list = all().filter(a => filter === '全部' || a.cat === filter);
  if (!list.length)
    $('cards').innerHTML = '<p class="sub">尚無教材，前往自訂教材新增。</p>';
  list.forEach(a => {
    const b = document.createElement('button');
    b.className = 'card';
    b.innerHTML =
      '<div class="art ' +
      esc(a.color) +
      '" aria-hidden="true">' +
      esc(a.symbol) +
      '</div><div class="cardbody"><div class="row"><span class="tag">' +
      esc(a.cat) +
      '</span><span class="meta">' +
      (completed(a) ? '已完成' : 'A1–A2') +
      '</span></div><h3>' +
      esc(a.title) +
      '</h3><div class="sub">' +
      esc(a.zh) +
      '</div><div class="meta" style="margin-top:9px">' +
      a.answers.length +
      ' 個填空 · 5–10 分鐘 →</div></div>';
    b.onclick = () => open(a);
    $('cards').append(b);
  });
}
function open(a) {
  current = a;
  view = 'exercise';
  values = Array(a.answers.length).fill('');
  selected = '';
  graded = false;
  showMeanings = false;
  showTranslation = false;
  bank = [...a.answers].sort((x, y) => x.localeCompare(y));
  $('main').innerHTML =
    '<section class="exercise"><button id="back" class="back">← 返回文章</button><div class="panel"><div class="row"><span class="tag">' +
    esc(a.cat) +
    ' · A1–A2</span><span class="meta">國中基礎練習</span></div><h1 style="font-size:30px;margin-top:16px">' +
    esc(a.title) +
    '</h1><p class="sub">' +
    esc(a.zh) +
    ' · ' +
    esc(a.source) +
    (a.url
      ? ' · <a href="' +
        esc(a.url) +
        '" target="_blank" rel="noopener noreferrer">原文 ↗</a>'
      : '') +
    '</p><div class="row"><b id="count"></b><span class="meta">拖曳或先選卡片再點空格</span></div><div class="bar"><span id="bar"></span></div><div class="translation-tools"><button id="translate-toggle" class="secondary" aria-pressed="false" aria-controls="article">顯示文章翻譯</button><button id="meaning-toggle" class="secondary" aria-pressed="false">顯示單字中文</button></div><div id="translation-status" class="meta" role="status"></div><div class="article" id="article"></div><div class="row"><b>WORD BANK · 單字卡</b><span class="meta">點擊已填單字可取回</span></div><div class="bank" id="bank"></div><div class="row"><button class="secondary" id="reset">重新開始</button><button class="primary" id="submit">提交答案 →</button></div><div id="result" class="results" aria-live="polite"></div></div></section>';
  const read = document.createElement('button');
  read.className='secondary'; read.textContent='朗讀全文';
  const speechStatus=document.createElement('span'); speechStatus.className='meta'; speechStatus.role='status';
  $('translate-toggle').parentElement.append(read,speechStatus);
  read.onclick=()=>speakWord(a.parts.map((p,i)=>p+(a.answers[i]||'')).join(''),speechStatus);
  $('back').onclick = () => nav('home');
  $('reset').onclick = () => open(a);
  $('submit').onclick = submit;
  $('translate-toggle').onclick = () => {
    showTranslation = !showTranslation;
    $('translate-toggle').setAttribute('aria-pressed', String(showTranslation));
    $('translate-toggle').textContent=showTranslation?'隱藏文章翻譯':'顯示文章翻譯';
    render();
  };
  $('meaning-toggle').onclick = () => {
    showMeanings = !showMeanings;
    $('meaning-toggle').setAttribute('aria-pressed', String(showMeanings));
    $('meaning-toggle').textContent = showMeanings ? '隱藏單字中文' : '顯示單字中文';
    render();
  };
  render();
  window.scrollTo(0, 0);
}
function place(i, w) {
  if (graded || !bank.includes(w)) return;
  const old = values.indexOf(w);
  if (old >= 0) values[old] = '';
  values[i] = w;
  selected = '';
  render();
}
function render() {
  const a = current;
  $('article').replaceChildren();
  const lines=splitSentences(a);
  const translations=a.sentenceTranslations || inlineTranslations[a.id];
  const ready=Array.isArray(translations)&&translations.length===lines.length&&translations.every(s=>typeof s==='string'&&s.trim());
  $('article').classList.toggle('compact-bilingual',showTranslation);
  $('translation-status').textContent=showTranslation && !ready ? '這篇教材缺少逐句翻譯。' : '';
  const makeSlot=i=>{
      const b = document.createElement('button');
      b.className =
        'slot' +
        (values[i] ? ' filled' : '') +
        (graded ? (values[i] === a.answers[i] ? ' right' : ' wrong') : '');
      b.textContent = values[i] || '(' + String(i + 1) + ') ___';
      b.setAttribute(
        'aria-label',
        '空格 ' + (i + 1) + (values[i] ? ' ' + values[i] : '')
      );
      b.onclick = () => {
        if (graded) return;
        if (selected) place(i, selected);
        else if (values[i]) {
          values[i] = '';
          render();
        }
      };
      b.ondragover = e => {
        if (!graded) {
          e.preventDefault();
          b.classList.add('over');
        }
      };
      b.ondragleave = () => b.classList.remove('over');
      b.ondrop = e => {
        e.preventDefault();
        place(i, e.dataTransfer.getData('text/plain'));
      };

    return b;
  };
  lines.forEach((line,j)=>{
    const pair=document.createElement('div');
    pair.className='sentence-pair'+(showTranslation?' bilingual':'');
    const en=document.createElement('div');
    en.className='sentence-en';
    line.split(/(§\d+§)/).forEach(chunk=>{
      const match=chunk.match(/^§(\d+)§$/);
      if(match)en.append(makeSlot(Number(match[1])));
      else en.append(document.createTextNode(chunk));
    });
    pair.append(en);
    if(showTranslation&&ready){
      const zh=document.createElement('div');
      zh.className='sentence-zh';
      zh.lang='zh-Hant';
      zh.textContent=translations[j];
      pair.append(zh);
    }
    $('article').append(pair);
  });
  $('bank').replaceChildren();
  bank.forEach(w => {
    const b = document.createElement('button');
    b.className = 'word' + (selected === w ? ' selected' : '');
    b.textContent = w;
    if (showMeanings) {
      const meaning = document.createElement('span');
      meaning.className = 'word-meaning';
      meaning.textContent = a.meanings[a.answers.indexOf(w)] || '';
      b.append(meaning);
    }
    b.disabled = graded || values.includes(w);
    b.draggable = !b.disabled;
    b.setAttribute('aria-pressed', String(selected === w));
    b.onclick = () => {
      selected = selected === w ? '' : w;
      render();
    };
    b.ondragstart = e => {
      e.dataTransfer.setData('text/plain', w);
      e.dataTransfer.effectAllowed = 'move';
    };
    $('bank').append(b);
  });
  const n = values.filter(Boolean).length;
  $('count').textContent = '已填寫 ' + n + ' / ' + a.answers.length;
  $('bar').style.width = (n / a.answers.length) * 100 + '%';
  $('submit').disabled = graded || n !== a.answers.length;
}
async function submit() {
  if (graded || values.some(v => !v)) return;
  graded = true;
  const a = current;
  const wrong = a.answers
    .map((w, i) => ({ w, i }))
    .filter(x => values[x.i] !== x.w)
    .map(x => x.i);
  const score = a.answers.length - wrong.length,
    old = records[a.id]?.best || 0,
    gain = Math.max(0, score - old) * 10;
  records[a.id] = {best:Math.max(old,score),wrong,date:today(),size:a.answers.length};
  a.answers.forEach((w,i)=>{
    const key=w.toLowerCase(), v=vocabulary[key]||{correct:0,wrong:0,streak:0,meaning:a.meanings[i]};
    if(w===values[i]){v.correct++;v.streak++;}else{v.wrong++;v.streak=0;}
    v.meaning=a.meanings[i];v.last=today();vocabulary[key]=v;
  });
  if (!await save()) return;
  $('xp').textContent = stats().xp;
  render();
  $('result').innerHTML =
    '<div class="score"><div class="row"><strong>答對 ' +
    score +
    ' / ' +
    a.answers.length +
    ' 題</strong><b>+' +
    gain +
    ' XP</b></div><div>' +
    (wrong.length ? '看看下方解析，再挑戰一次！' : '全部答對！今日挑戰完成。') +
    '</div></div><h2>答案解析</h2><div class="voice-settings"><label for="voice-choice">英文朗讀</label><select id="voice-choice" aria-label="英文語音"></select><button class="secondary" id="voice-preview">試聽</button><span class="meta" id="voice-status" role="status">Kokoro 在本機合成英文語音。</span></div>' +
    a.answers
      .map(
        (w, i) =>
          '<div class="explain"><b class="' +
          (wrong.includes(i) ? 'bad' : 'good') +
          '">' +
          (wrong.includes(i) ? '✕' : '✓') +
          ' ' +
          (i + 1) +
          '. ' +
          esc(w) +
          '</b>　' +
          esc(a.meanings[i]) +
          '<br><span class="sub">' +
          esc(a.explanations[i]) +
          '</span>' + phonicsMarkup(a,i) + '</div>'
      )
      .join('') +
    '<div class="row" style="margin-top:18px"><button class="secondary" id="show-bilingual">查看逐句翻譯 ↑</button><button class="primary" id="next">返回文章列表 →</button></div>';
  $('show-bilingual').onclick=()=>{
    if(!showTranslation)$('translate-toggle').click();
    $('article').scrollIntoView({behavior:'smooth',block:'start'});
  };
  $('next').onclick = () => nav('home');
  mountVoicePicker();
  $('result').querySelectorAll('[data-say]').forEach(btn => {
    btn.onclick = () => speakWord(btn.dataset.say,btn.closest('.phonics-card').querySelector('.speech-status'));
  });
}
function phonicsMarkup(a,i) {
  const w=a.answers[i], item=getPhonics(a,i), m=morphology(a,i);
  const pieces=m.pieces.map(p=>'<div class="morph-piece"><span class="meta">'+esc(p.kind)+'</span><strong>'+esc(p.kind==='字首'?p.part.replace(/-$/,'')+'-':p.kind.includes('字尾')?'-'+p.part.replace(/^-/,''):p.part)+'</strong><span>'+esc(p.meaning)+'</span></div>').join('<span class="morph-plus" aria-hidden="true">+</span>');
  return '<div class="phonics-card"><div class="phonics-top"><b>構詞解析 · 字首／字根／字尾</b><span class="ipa">'+esc(item?.[1]||'')+'</span><button class="sound-btn" data-say="'+esc(w)+'" aria-label="朗讀 '+esc(w)+'">▶ 發音</button></div><div class="morph-pieces">'+pieces+'</div><div class="phonics-note"><b>組合意思：</b>'+esc(m.combined)+(m.examples?'<br><b>延伸單字：</b>'+esc(m.examples):'')+'</div>'+(m.generated?'<div class="meta">AI 生成構詞解析，可能需要查證。</div>':'')+'<div class="meta speech-status" role="status"></div></div>';
}
function review() {
  const list = all().filter(a => records[a.id]?.wrong.length);
  $('main').innerHTML =
    '<h1>錯題本</h1><p class="sub">重練曾經答錯的單字，最近一次答對就會移除。</p><div id="reviewlist" class="cards"></div>';
  if (!list.length)
    $('reviewlist').innerHTML =
      '<div class="panel"><h3>目前沒有錯題</h3><p class="sub">完成一篇文章後，錯題會出現在這裡。</p><button id="go" class="primary">開始練習</button></div>';
  if ($('go')) $('go').onclick = () => nav('home');
  list.forEach(a => {
    const box = document.createElement('div');
    box.className = 'panel';
    box.innerHTML =
      '<h3>' +
      esc(a.title) +
      '</h3>' +
      records[a.id].wrong
        .map(
          i =>
            '<div class="explain"><b>' +
            esc(a.answers[i]) +
            '</b>　' +
            esc(a.meanings[i]) +
            '</div>'
        )
        .join('') +
      '<button class="secondary" style="margin-top:14px">重練文章</button>';
    box.querySelector('button').onclick = () => open(a);
    $('reviewlist').append(box);
  });
}
function progressView() {
  const entries=Object.entries(vocabulary).sort((a,b)=>a[0].localeCompare(b[0]));
  const count=entries.length, ready=mastered(), core=coreProgress(), coreReady=[...core.values()].filter(v=>v.correct>=3&&v.streak>=2).length;
  $('main').innerHTML='<h1>我的學習進度</h1><p class="sub">108 課綱英語文附錄五・基本 1,200 字表（依原表條目整理）。每篇 10 題；單字變化形式以規則近似歸類。</p><div class="panel"><div class="row"><div><div class="meta">課綱字彙已練習</div><h2>'+core.size+' / '+words.length+'</h2></div><div><div class="meta">課綱字彙達熟練門檻</div><h2>'+coreReady+'</h2></div></div><div class="bar"><span style="width:'+(core.size/words.length*100)+'%"></span></div><div class="row"><a href="'+esc(vocabularySource)+'" target="_blank" rel="noopener noreferrer">課綱來源（附錄五）</a><span class="meta">字形與同形異義詞的歸類為近似值</span></div><hr style="margin:15px 0;border-color:#eee"><div class="row"><div><div class="meta">已練習字形</div><h2>'+count+'</h2></div><div><div class="meta">達熟練門檻</div><h2>'+ready+'</h2></div><div><div class="meta">已完成十題教材</div><h2>'+all().filter(a=>a.answers.length===10&&completed(a)).length+'</h2></div></div><p class="sub">熟練門檻：累計答對至少 3 次，且最近連續答對至少 2 次；不代表完全精熟。</p><button class="primary" id="weak-practice">查看錯題，重新練習 →</button></div><h2 style="margin-top:24px">課綱單字庫</h2><div class="panel"><p id="core-voice-status" class="meta" role="status"></p><div class="row"><input id="word-search" type="text" placeholder="搜尋英文單字" aria-label="搜尋英文單字"><select id="word-status" aria-label="字彙狀態"><option value="all">全部</option><option value="new">未練習</option><option value="seen">已練習</option><option value="mastered">熟練</option></select></div><div id="core-list"></div><div class="row"><button class="secondary" id="prev-page">上一頁</button><span class="meta" id="word-page"></span><button class="secondary" id="next-page">下一頁</button></div></div><h2 style="margin-top:24px">單字紀錄</h2><div class="panel" id="vocab-list">'+(count?entries.map(([w,v])=>'<div class="explain row"><div><b>'+esc(w)+'</b>　'+esc(v.meaning)+'</div><span class="meta">答對 '+v.correct+' 次 · 答錯 '+v.wrong+' 次 · '+(v.correct>=3&&v.streak>=2?'熟練':'學習中')+'</span></div>').join(''):'<p class="sub">完成一篇文章後開始累積單字紀錄。</p>')+'</div>';
  let page=0;
  const draw=()=>{
    const q=$('word-search').value.trim().toLowerCase(),mode=$('word-status').value;
    const list=words.filter(w=>{
      const v=core.get(w.id),m=v&&v.correct>=3&&v.streak>=2;
      return w.label.toLowerCase().includes(q)&&(mode==='all'||(mode==='new'&&!v)||(mode==='seen'&&!!v)||(mode==='mastered'&&m));
    });
    const max=Math.max(1,Math.ceil(list.length/40));page=Math.max(0,Math.min(page,max-1));
    $('core-list').innerHTML=list.slice(page*40,page*40+40).map(w=>{
      const v=core.get(w.id),m=v&&v.correct>=3&&v.streak>=2;
      return '<div class="explain row"><div><b>'+esc(w.label)+'</b>'+(v?.meaning?'　'+esc(v.meaning):'')+'</div><div class="row"><span class="meta">'+(m?'熟練':v?'已練習':'未練習')+'</span><button class="sound-btn" data-core-audio="'+esc(w.head)+'">發音</button></div></div>';
    }).join('')||'<p class="sub">沒有符合的單字。</p>';
    $('core-list').querySelectorAll('[data-core-audio]').forEach(b=>b.onclick=()=>speakWord(b.dataset.coreAudio,$('core-voice-status')));
    $('word-page').textContent=(page+1)+' / '+max+' 頁 · '+list.length+' 條';
    $('prev-page').disabled=page===0;$('next-page').disabled=page>=max-1;
  };
  $('word-search').oninput=()=>{page=0;draw();};
  $('word-status').onchange=()=>{page=0;draw();};
  $('prev-page').onclick=()=>{page--;draw();};$('next-page').onclick=()=>{page++;draw();};draw();
  $('weak-practice').onclick=()=>nav('review');
}
async function customView() {
  $('main').innerHTML='<section class="exercise"><h1>自訂基礎教材</h1><p class="sub">貼上新聞或一般短文，改寫為國中基礎英文十題填空。AI 生成內容未經人工查證；請勿貼私人資料，按下生成後，文章、難度與練習單字會送至 OpenAI，需連網並使用自己的 API 金鑰，可能產生費用。</p><form id="customform" class="panel"><label for="material">文章文字（30–4000 字元）</label><textarea id="material" maxlength="4000" required minlength="30" placeholder="貼上新聞摘要或一般短文..."></textarea><label for="source">來源網址（選填，僅標記來源）</label><input id="source" type="text" maxlength="500" placeholder="https://..."><label for="difficulty">難度</label><select id="difficulty"><option value="A1">基礎 A1</option><option value="A2" selected>國中 A2</option></select><p class="sub" style="margin:12px 0">優先使用課綱字彙，並嘗試融入尚未練習及待複習的單字。</p><button class="primary" id="generate">生成填空題 →</button><p id="message" role="status" class="sub" style="margin:15px 0 0"></p></form></section>';
  const generateButton=$('generate');
  generateButton.disabled=true;
  try {
    const cfg=await api('/api/settings');
    if (!generateButton.isConnected) return;
    generateButton.disabled=!cfg.ai;
    $('message').textContent=cfg.ai?'AI 已設定。':'AI 尚未啟用。請參閱壓縮檔內的「使用說明」設定金鑰與模型。';
  } catch { if(generateButton.isConnected) $('message').textContent='無法讀取本機設定。'; return; }
  $('customform').onsubmit=async e=>{
    e.preventDefault();
    const material=$('material').value.trim(),source=$('source').value.trim(),difficulty=$('difficulty').value;
    if(material.length<30){$('message').textContent='請輸入至少 30 字元的文章。';return;}
    let url='';
    if(source){try{const u=new URL(source);if(!['https:','http:'].includes(u.protocol))throw Error();url=u.href;}catch{$('message').textContent='請輸入有效的 HTTP 或 HTTPS 網址。';return;}}
    const btn=$('generate'),message=$('message');
    btn.disabled=true;message.textContent='正在生成十題教材…';
    try{
      const generated=await api('/api/generate',{mode:'source',material,difficulty,weak:weakWords(),targets:practiceTargets(vocabulary)});
      const lesson={...assembleCustom(generated),id:'custom-'+Date.now(),cat:'自訂',color:'lavender',symbol:'✎',source:'使用者素材 · AI 改寫（未查證）',url};
      if(!Array.isArray(lesson.answers)||lesson.answers.length!==10||!Array.isArray(lesson.parts)||lesson.parts.length!==11)throw Error();
      custom.push(lesson);if(!await save())return;if(view==='custom'&&btn.isConnected)open(lesson);
    }catch(error){if(message.isConnected)message.textContent=error.message;}
    finally{if(btn.isConnected)btn.disabled=false;}
  };
}
nav('home');


