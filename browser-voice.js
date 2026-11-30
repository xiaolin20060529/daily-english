// Kokoro-js, Apache-2.0. Local neural synthesis; no speech API key.
// https://github.com/hexgrad/kokoro
const synth=window.speechSynthesis;
let mode='kokoro:af_heart';
try{mode=localStorage.getItem('daily-english-pages-voice')||mode;}catch{}
let worker=null, request=0, player=null, currentURL='', timer=null;
let statusNode=null, activeText='', pending=false, context=null;
const cache=new Map();
function status(text){if(statusNode?.isConnected)statusNode.textContent=text;}
function stop(){
  clearTimeout(timer);
  if(player){player.pause();player=null;}
  if(currentURL){URL.revokeObjectURL(currentURL);currentURL='';}
  if(synth)synth.cancel();
}
function nativeVoice(){
  const english=(synth?.getVoices()||[]).filter(v=>/^en(?:[-_]|$)/i.test(v.lang));
  return english.find(v=>mode.startsWith('system:')&&v.voiceURI===mode.slice(7))||english.find(v=>/google.*us/i.test(v.name))||english.find(v=>/natural|neural|premium/i.test(v.name))||english.find(v=>v.lang==='en-US')||english[0];
}
function fallback(reason){
  pending=false;clearTimeout(timer);
  if(!synth||typeof SpeechSynthesisUtterance==='undefined'){status(reason+'；此裝置也沒有可用的英文朗讀。');return;}
  try{
    const u=new SpeechSynthesisUtterance(activeText);const v=nativeVoice();
    if(v){u.voice=v;u.lang=v.lang;}else u.lang='en-US';
    u.rate=.94;u.pitch=1;
    status(reason+' · '+(v?.name||'裝置語音'));
    u.onerror=e=>{if(e.error!=='canceled'&&e.error!=='interrupted')status('語音無法播放，請重試。');};
    synth.speak(u);
  }catch{status('語音無法播放，請重試。');}
}
async function playBlob(blob,id){
  if(id!==request)return;
  pending=false;clearTimeout(timer);
  try{
    if(context&&context.state==='running'){
      const buf=await context.decodeAudioData(await blob.arrayBuffer());
      if(id!==request)return;
      const src=context.createBufferSource();src.buffer=buf;src.connect(context.destination);
      player={pause:()=>{try{src.stop();}catch{}}};
      src.start();status('Kokoro AI · '+(mode.endsWith('af_heart')?'美式女聲 Heart':mode.endsWith('af_bella')?'美式女聲 Bella':'美式男聲 Michael'));
    }else{
      currentURL=URL.createObjectURL(blob);player=new Audio(currentURL);
      await player.play();if(id!==request)return;
      status('Kokoro AI 語音');
    }
  }catch{if(id===request)fallback('Kokoro 音檔無法播放，改用備援');}
}
function refresh(){
  const select=document.getElementById('voice-choice');if(!select)return;
  select.replaceChildren(new Option('Kokoro · 美式女聲 Heart','kokoro:af_heart'),new Option('Kokoro · 美式女聲 Bella','kokoro:af_bella'),new Option('Kokoro · 美式男聲 Michael','kokoro:am_michael'),new Option('裝置英文語音（備援）','system:'));
  (synth?.getVoices()||[]).filter(v=>/^en(?:[-_]|$)/i.test(v.lang)).forEach(v=>select.add(new Option(v.name+' · '+v.lang,'system:'+v.voiceURI)));
  select.value=[...select.options].some(o=>o.value===mode)?mode:'kokoro:af_heart';
}
synth?.addEventListener?.('voiceschanged',refresh);
export function mountVoicePicker(){
  const select=document.getElementById('voice-choice');if(!select)return;
  document.getElementById('voice-status').textContent='Kokoro 首次使用需連網下載模型。可選裝置語音立即朗讀。';
  refresh();
  select.onchange=()=>{mode=select.value;request++;pending=false;stop();try{localStorage.setItem('daily-english-pages-voice',mode);}catch{}};
  document.getElementById('voice-preview').onclick=()=>speakWord('Welcome to Daily English.',document.getElementById('voice-status'));
}
export async function speakWord(text,node){
  if(!text)return;
  const id=++request;stop();statusNode=node||document.getElementById('voice-status');activeText=String(text).trim().slice(0,2400);pending=false;
  if(mode.startsWith('system:')){fallback('裝置朗讀');return;}
  // Unlock audio in the actual click handler, before asynchronous model inference.
  try{const AC=window.AudioContext||window.webkitAudioContext;if(AC){context=context||new AC();context.resume().catch(()=>{});}}catch{}
  const key=mode+'|'+activeText;
  if(cache.has(key)){await playBlob(cache.get(key),id);return;}
  try{
    if(!worker){
      worker=new Worker(new URL('./browser-kokoro.js',import.meta.url),{type:'module'});
      worker.onmessage=({data})=>{
        if(data.id!==request)return;
        if(data.type==='status')status(data.text);
        if(data.type==='error'&&pending)fallback('Kokoro 無法初始化或合成，改用備援');
        if(data.type==='audio'&&pending){
          if(cache.size>=100)cache.delete(cache.keys().next().value);
          cache.set(mode+'|'+activeText,data.blob);playBlob(data.blob,data.id);
        }
      };
      worker.onerror=()=>{worker?.terminate();worker=null;if(pending)fallback('語音模型載入失敗，改用備援');};
    }
    pending=true;status('載入 Kokoro 英文語音，首次使用需下載模型…');
    timer=setTimeout(()=>{if(id===request&&pending){worker?.terminate();worker=null;fallback('語音模型逾時，改用備援');}},180000);
    worker.postMessage({id,text:activeText,voice:mode.slice(7),speed:.95});
  }catch{fallback('裝置不支援 Kokoro，改用備援');}
}


