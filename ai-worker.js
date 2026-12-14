import { pipeline } from 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.3.2';
let generator;
self.onmessage=async({data:m})=>{
 try{
 if(m.type==='load'){
   generator=await pipeline('text-generation','onnx-community/SmolLM2-135M-Instruct-ONNX-MHA',{device:'wasm',dtype:'q4',progress_callback:p=>{if(p.status==='progress'&&Number.isFinite(p.progress))self.postMessage({type:'progress',text:'Downloading AI · '+Math.round(p.progress)+'%'});else if(p.status==='initiate')self.postMessage({type:'progress',text:'Preparing local AI…'})}});
   self.postMessage({type:'ready'});
 }else if(m.type==='ask'){
   if(!generator)throw Error('Model not loaded');
   const chat=[{role:'system',content:'You are a kind pre-algebra tutor. Teach one small step at a time using simple English. Help the learner understand, not just copy an answer. Ask for missing information. Stay on math and learning. Do not request personal information. Do not invent facts or pretend to verify calculations. Keep the response under 100 words.'},...m.context.filter(x=>x.role==='user'||x.role==='assistant')];
   if(chat.at(-1)?.content!==m.question)chat.push({role:'user',content:m.question});
   const out=await generator(chat,{max_new_tokens:128,do_sample:false,return_full_text:false});
   const generated=out[0].generated_text;
   const answer=typeof generated==='string'?generated:generated.at(-1)?.content;
   if(typeof answer!=='string'||!answer.trim())throw Error('Empty response');
   self.postMessage({type:'answer',id:m.id,text:answer.trim()});
 }
 }catch(e){self.postMessage({type:'error',id:m.id,error:String(e.message||e)})}
};