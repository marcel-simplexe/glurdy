import {embed} from './embed.js'
import {normalize} from './plan.js'
import {model} from './runtime.js'

const grams=s=>{
  const word=normalize(s)
  return new Set([...word].map((_,i)=>word.slice(i,i+2)).filter(x=>x.length===2))
}
export function lexical(text,pair) {
  const tokens=normalize(text).split(/[^\p{L}\p{N}]+/u)
  return pair.map(c=>{
    const ref=grams(c.word)
    const score=Math.max(...tokens.map(token=>{
      const g=grams(token)
      return 2*[...g].filter(x=>ref.has(x)).length/(g.size+ref.size||1)
    }))
    return {id:c.id,score}
  }).sort((a,b)=>b.score-a.score)
}
export async function semantic(text,pair){
  const m=await model('E5')
  const vector=s=>embed(m,s)
  const q=await vector('query: '+text)
  const ranks=[]
  for(const c of pair){
    const v=await vector('passage: '+c.word)
    const score=v.reduce((s,x,i)=>s+x*q[i],0)
    if(!Number.isFinite(score)) throw Error('Vecteur non valide')
    ranks.push({id:c.id,score})
  }
  return ranks.sort((a,b)=>b.score-a.score)
}
export async function search(line,pair,mode,trace){
  const exact=pair.find(x=>normalize(x.word)===normalize(line))
  if(mode==='fixed')return pair
  if(mode==='exact'||(mode==='all'&&exact)){
    trace.search=[{via:'exact',id:exact?.id}]
    return exact?[exact]:[]
  }
  const fragments=mode==='all'?line.split(/\b(?:avant|après|puis|ensuite)\b(?:\s+que)?|[,;]/iu):[line]
  const found=new Set()
  trace.search=[]
  for(const part of fragments.map(x=>x.trim()).filter(Boolean)){
    const begin=performance.now()
    const item={part}
    trace.search.push(item)
    if(mode!=='sem')item.lex=lexical(part,pair)
    if(mode!=='lex'&&(!item.lex||item.lex[0].score<.65))
      item.semantic=await semantic(part,pair)
    const ranks=item.semantic||item.lex
    const limit=item.semantic ? .8 : .65
    if(ranks[0].score>=limit&&ranks[0].score-ranks[1].score>(item.semantic ? .01 : 0)){
      item.selected=ranks[0].id
      found.add(item.selected)
    }
    item.ms=performance.now()-begin
  }
  if(trace.search.some(x=>!x.selected))return []
  return pair.filter(c=>found.has(c.id))
}
