import {model} from './runtime.js'
import {request,resolve} from './plan.js'
export async function read(fields,pair,trace){
  const prompt=request(fields,pair)
  const m=await model()
  const tokens=(await m.tokenize(prompt,true)).length
  if(tokens>478) throw Error('Contexte trop long. Réduire les extraits autorisés.')
  const grammar='root ::= "A" | "B"'
  Object.assign(trace,{prompt,tokens,grammar})
  const start=performance.now()
  trace.raw=await m.createCompletion(prompt,{sampling:{temp:0,grammar},nPredict:1,useCache:false})
  trace.inference=performance.now()-start
  return resolve(trace.raw,pair)
}
