export const cards=[
  {id:'A',word:'nuit',target:'brightness',value:-0.38,seconds:2},
  {id:'B',word:'marée',target:'rotate',value:0.65,seconds:2}
]
export function validate(plan) {
  if(!Array.isArray(plan)||!plan.length||plan.length>2) throw Error('Plan incomplet')
  const seen=new Set()
  for(const item of plan) {
    if(!item||Object.keys(item).sort().join()!=='id,seconds,target,value,word') throw Error('Signature inconnue')
    const {id,word,target,value,seconds}=item
    if(!cards.some(c=>c.id===id&&c.target===target)||seen.has(id)) throw Error('Cible inconnue ou répétée')
    seen.add(id)
    if(typeof word!=='string'||!word.trim()||word.length>40||/[<>\n"]/.test(word)) throw Error('Expression invalide')
    if(!Number.isFinite(value)||Math.abs(value)>(target==='rotate'?1:0.5)||
      !Number.isFinite(seconds)||seconds<0.25||seconds>8) throw Error('Valeur ou durée hors limites')
  }
  return structuredClone(plan)
}
export function normalize(s){return s.trim().toLocaleLowerCase('fr').replace(/\s+/gu,' ')}
export function request({line,context,allowContext,note,allowNote},pair,subject=pair[0]?.id) {
  const [a,b]=validate(pair)
  if(!b||normalize(a.word)===normalize(b.word)) throw Error('Deux expressions distinctes nécessaires')
  const supplied=[allowContext&&context,allowNote&&note,line].filter(Boolean).join('\n')
  if(!line.trim()||supplied.includes('<|')) throw Error('Passage vide ou marqueur réservé')
  return '<|im_start|>user\nReformule avec '+a.word+' et '+b.word+' : '+supplied+'<|im_end|>\n<|im_start|>assistant\nLa '+(subject===b.id?b.word:a.word)+' arrive'
}
export function resolve(raw,pair){
  if(![' avant',' après'].includes(raw)) throw Error('Réponse non reconnue')
  return validate(raw===' avant'?pair:[...pair].reverse())
}
