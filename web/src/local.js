import {matchWord} from '../shared/vocabulary.js';
let revision;
export async function api(path, body) {
  const options = body === undefined ? {} : {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)};
  const response=await fetch(path,options);
  const data=await response.json();
  if (!response.ok) throw Error(data.error || '本機服務暫時無法使用。');
  return data;
}
export async function profile(){
  const state=await api('/api/profile');
  revision=state.revision;
  return state;
}
export async function saveProfile(state){
  document.body.inert=true;
  try {
    const result=await api('/api/profile',{...state,revision});
    revision=result.revision;
    return true;
  } catch(error) {
    alert('儲存未確認。'+error.message+' 重新載入已儲存的進度。');
    location.reload();
    return false;
  } finally {document.body.inert=false;}
}
export function assembleCustom(data){
  const fail=()=>{throw Error('AI 回傳的題目或翻譯不完整，請重新生成。');};
  if(typeof data?.title!=='string'||typeof data.zh!=='string'||!Array.isArray(data.rows)||data.rows.length!==10) fail();
  const lesson={title:data.title,zh:data.zh,parts:[''],answers:[],meanings:[],explanations:[],sentenceTranslations:[],morphology:[]};
  for(const r of data.rows){
    if(!r||!['sentence','answer','zh','meaning','explanation'].every(k=>typeof r[k]==='string'&&r[k].trim())||
       !/^[A-Za-z]+$/.test(r.answer)||r.sentence.split('___').length!==2||!/^([^.!?§]+)[.!?]$/.test(r.sentence.trim())) fail();
    const [before,after]=r.sentence.split('___');
    lesson.parts[lesson.parts.length-1]+=(lesson.answers.length?' ':'')+before;
    lesson.parts.push(after);
    lesson.answers.push(r.answer);
    lesson.meanings.push(r.meaning);
    lesson.explanations.push(r.explanation);
    lesson.sentenceTranslations.push(r.zh);
    lesson.morphology.push(r.morphology||null);
  }
  if(new Set(lesson.answers.map(w=>w.toLowerCase())).size!==10||lesson.answers.filter(matchWord).length<8) fail();
  return lesson;
}
