import { KokoroTTS } from 'https://cdn.jsdelivr.net/npm/kokoro-js@1.2.1/dist/kokoro.web.js';
let model;
let queue=Promise.resolve();
self.onmessage=({data})=>{
  const {id,text,voice,speed}=data;
  queue=queue.then(async()=>{
    try{
      if(!model){
        self.postMessage({id,type:'status',text:'首次載入 Kokoro 模型，可能需要下載逾 80 MB。'});
        model=await KokoroTTS.from_pretrained('onnx-community/Kokoro-82M-v1.0-ONNX',{dtype:'q8',device:'wasm',progress_callback:p=>{
          if(p.status==='progress'&&Number.isFinite(p.progress)) self.postMessage({id,type:'status',text:'下載語音模型 '+Math.round(p.progress)+'%'});
        }});
      }
      self.postMessage({id,type:'status',text:'正在合成自然語音…'});
      let audio;
      if(text.length<300){audio=await model.generate(text,{voice,speed});}
      else {
        const chunks=[];let size=0;
        for await(const part of model.stream(text,{voice,speed,split_pattern:/(?<=[.!?])\s+/})){
          audio=part.audio;chunks.push(audio.audio);size+=audio.audio.length;
        }
        const joined=new Float32Array(size);let pos=0;
        for(const samples of chunks){joined.set(samples,pos);pos+=samples.length;}
        audio.audio=joined;
      }
      const blob=audio.toBlob();
      if(!blob||!blob.size)throw Error('empty audio');
      self.postMessage({id,type:'audio',blob});
    }catch(e){
      self.postMessage({id,type:'error',text:String(e?.message||e)});
    }
  });
};


