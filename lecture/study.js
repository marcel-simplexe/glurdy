import {model} from './runtime.js'
window.study=async key=>{
  const m=await model(key)
  const start=performance.now()
  const input='La lune pâlit après le retour des hirondelles. Quel événement a lieu en premier ? Réponds en français.'
  const output=key==='E5'? (await m.createEmbedding('query: la mer monte',{skipEOS:true,skipBOS:true})).slice(0,5):
    await m.createCompletion('<|im_start|>user\n'+input+'<|im_end|>\n<|im_start|>assistant\n',{nPredict:20,sampling:{temp:0},useCache:false})
  return {input,output,ms:performance.now()-start,timings}
}
