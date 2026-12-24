import {model} from './runtime.js'
import {request,resolve} from './plan.js'
export async function read(fields,pair,trace){
  // L’ordre des mentions désigne le sujet, jamais l’ordre du jeu.
  const subject=trace.search?.[0]?.selected ?? pair[0].id
  const other=pair.find(c=>c.id!==subject)
  const anchor=pair.find(c=>c.id===subject)
  const prompt=request(fields,pair,subject)
  trace.subject=subject
  const m=await model()
  const tokens=(await m.tokenize(prompt,true)).length
  if(tokens>478) throw Error('Contexte trop long. Réduire les extraits autorisés.')
  const grammar='root ::= " avant" | " après"'
  Object.assign(trace,{prompt,tokens,grammar})
  const start=performance.now()
  trace.raw=await m.createCompletion(prompt,{sampling:{temp:0,grammar},nPredict:1,useCache:false})
  trace.inference=performance.now()-start
  return resolve(trace.raw,[anchor,other])
}
