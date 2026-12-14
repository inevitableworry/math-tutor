import { pipeline, env, TextStreamer } from 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1';
const MODEL='onnx-community/SmolLM2-135M-Instruct-ONNX';
env.allowLocalModels=false;
env.useBrowserCache=true;
env.backends.onnx.wasm.numThreads=1;
let generator, loading, device='wasm';
const files=new Map();
function progress(p){
 if(p.file && p.status==='initiate') files.set(p.file,{loaded:0,total:0});
 if(p.file && p.status==='progress')files.set(p.file,{loaded:p.loaded||0,total:p.total||0});
 if(p.file && p.status==='done' && files.has(p.file)){let f=files.get(p.file);f.loaded=f.total;}
 let loaded=0,total=0;for(let f of files.values()){loaded+=f.loaded;total+=f.total}
 self.postMessage({type:'progress',loaded,total,text:total?'Downloading model':'Preparing model'});
}
async function load(){
 if(generator)return generator;
 if(loading)return loading;
 loading=(async()=>{
   // CPU/WASM works on more phones and avoids requiring WebGPU or cross-origin isolation.
   generator=await pipeline('text-generation',MODEL,{device,dtype:'q8',progress_callback:progress});
   self.postMessage({type:'ready',device,model:'SmolLM2 135M'});
   return generator;
 })();
 try{return await loading}finally{loading=null}
}
self.onmessage=async({data:m})=>{
 try{
  if(m.type==='load'){await load();return}
  if(m.type!=='ask')return;
  await load();
  const system='You are a patient middle-school math tutor. Only discuss school mathematics and study skills. Use clear, short sentences. Ask one question at a time and help the learner reason. Never ask for personal details. Never insult or shame. If the request is unrelated to math, redirect to a math topic. If unsure, say so. Do not claim that an unverified result is correct. If provided a verified calculation, use it exactly and do not invent a different result. Avoid markdown headings, emoji, and long introductions.';
  const chat=[{role:'system',content:system},...m.context.filter(x=>x.role==='user'||x.role==='assistant').slice(-6)];
  if(chat.at(-1)?.content!==m.question)chat.push({role:'user',content:m.question});
  if(m.verified)chat.push({role:'user',content:'Verified calculation for the previous problem: '+m.verified+'\nExplain the reasoning briefly. Do not change the verified calculation.'});
  let text='';
  const streamer=new TextStreamer(generator.tokenizer,{skip_prompt:true,skip_special_tokens:true,callback_function:chunk=>{text+=chunk;self.postMessage({type:'token',id:m.id,text})}});
  const out=await generator(chat,{max_new_tokens:160,do_sample:false,return_full_text:false,streamer});
  const generated=out[0]?.generated_text;
  const result=typeof generated==='string'?generated:generated?.at(-1)?.content;
  const answer=(result||text).trim();
  if(!answer)throw Error('Empty model response');
  self.postMessage({type:'answer',id:m.id,text:answer});
 }catch(e){self.postMessage({type:'error',id:m.id,error:String(e.message||e)})}
};