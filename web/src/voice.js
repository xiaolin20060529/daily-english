// Kokoro-js, Apache-2.0. Local neural synthesis; no speech API key.
// https://github.com/hexgrad/kokoro
const synth=window.speechSynthesis;
let mode='kokoro:0';
try{mode=localStorage.getItem('daily-voice-v3')||mode;}catch{}
let request=0, player=null, currentURL='';
let statusNode=null, activeText='', context=null;
const cache=new Map();
function status(text){if(statusNode?.isConnected)statusNode.textContent=text;}
function stop(){
  
  if(player){player.pause();player=null;}
  if(currentURL){URL.revokeObjectURL(currentURL);currentURL='';}
  if(synth)synth.cancel();
}
function nativeVoice(){
  const english=(synth?.getVoices()||[]).filter(v=>v.localService&&/^en(?:[-_]|$)/i.test(v.lang));
  return english.find(v=>mode.startsWith('system:')&&v.voiceURI===mode.slice(7))||english.find(v=>/google.*us/i.test(v.name))||english.find(v=>/natural|neural|premium/i.test(v.name))||english.find(v=>v.lang==='en-US')||english[0];
}
function fallback(reason){
  
  if(!synth||typeof SpeechSynthesisUtterance==='undefined'){status(reason+'；此裝置也沒有可用的英文朗讀。');return;}
  try{
    const u=new SpeechSynthesisUtterance(activeText);const v=nativeVoice();
    if(!v){status(reason+'；請安裝 Windows 英文語音。');return;} u.voice=v;u.lang=v.lang;
    u.rate=.94;u.pitch=1;
    status(reason+' · '+(v?.name||'裝置語音'));
    u.onerror=e=>{if(e.error!=='canceled'&&e.error!=='interrupted')status('語音無法播放，請重試。');};
    synth.speak(u);
  }catch{status('語音無法播放，請重試。');}
}
async function playBlob(blob,id){
  if(id!==request)return;
  
  try{
    if(context&&context.state==='running'){
      const buf=await context.decodeAudioData(await blob.arrayBuffer());
      if(id!==request)return;
      const src=context.createBufferSource();src.buffer=buf;src.connect(context.destination);
      player={pause:()=>{try{src.stop();}catch{}}};
      src.start();status('Kokoro AI · '+(mode==='kokoro:0'?'英文聲線 1':mode==='kokoro:1'?'英文聲線 2':'英文聲線 3'));
    }else{
      currentURL=URL.createObjectURL(blob);player=new Audio(currentURL);
      await player.play();if(id!==request)return;
      status('Kokoro AI 語音');
    }
  }catch{if(id===request)fallback('Kokoro 音檔無法播放，改用備援');}
}
function refresh(){
  const select=document.getElementById('voice-choice');if(!select)return;
  select.replaceChildren(new Option('Kokoro · 英文聲線 1','kokoro:0'),new Option('Kokoro · 英文聲線 2','kokoro:1'),new Option('Kokoro · 英文聲線 3','kokoro:5'),new Option('裝置英文語音（備援）','system:'));
  (synth?.getVoices()||[]).filter(v=>v.localService&&/^en(?:[-_]|$)/i.test(v.lang)).forEach(v=>select.add(new Option(v.name+' · '+v.lang,'system:'+v.voiceURI)));
  select.value=[...select.options].some(o=>o.value===mode)?mode:'kokoro:0';
}
synth?.addEventListener?.('voiceschanged',refresh);
export function mountVoicePicker(){
  const select=document.getElementById('voice-choice');if(!select)return;
  refresh();
  select.onchange=()=>{mode=select.value;request++;stop();try{localStorage.setItem('daily-voice-v3',mode);}catch{}};
  document.getElementById('voice-preview').onclick=()=>speakWord('Welcome to Daily English.',document.getElementById('voice-status'));
}
export async function speakWord(text,node){
  if(!text)return;
  const id=++request;stop();statusNode=node||document.getElementById('voice-status');activeText=String(text).trim().slice(0,2400);
  if(mode.startsWith('system:')){fallback('裝置朗讀');return;}
  // Unlock audio in the actual click handler, before asynchronous model inference.
  try{const AC=window.AudioContext||window.webkitAudioContext;if(AC){context=context||new AC();context.resume().catch(()=>{});}}catch{}
  const key=mode+'|'+activeText;
  if(cache.has(key)){await playBlob(cache.get(key),id);return;}
  try{
    status('Kokoro 正在本機合成…');
    const response=await fetch('/api/speech',{method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({text:activeText,speaker:Number(mode.slice(7))})});
    if(!response.ok) throw Error();
    const blob=await response.blob();
    if(id!==request)return;
    if(cache.size>=24)cache.delete(cache.keys().next().value);
    cache.set(key,blob);await playBlob(blob,id);
  } catch {if(id===request)fallback('Kokoro 暫時無法播放');}
}

