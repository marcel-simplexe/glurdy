import {open} from '../moteur/hydra.js'
import {cards,validate,normalize} from './plan.js'
import {search} from './neighbors.js'
import {read} from './read.js'
const el=id=>document.getElementById(id)
const status=text=>el('result').textContent=text
const play=el('play')
const e=open(document.querySelector('canvas'),[])
const {osc,o0,src}=e.api
const params={brightness:0,rotate:0}
osc(()=>9,[.1,.24]).rotate(()=>params.rotate).brightness(()=>params.brightness)
  .blend(src(o0),.65).out(o0)
let active=[],pending=[],trace={},last=0,revision=0
function frame(t){
  if(t-last>=40){
    const step=active[0]
    if(step){
      step.start??=t
      const u=Math.min(1,(t-step.start)/(1000*step.seconds))
      params[step.target]=u*step.value
      if(u===1) active.shift()
    }
    e.step(t-last)
    e.trace.length=0
    last=t
  }
  requestAnimationFrame(frame)
}
requestAnimationFrame(frame)
function reset(){
  active=[]
  params.brightness=params.rotate=0
}
el('reset').onclick=reset
const labels={brightness:'Luminosité',rotate:'Rotation'}
for(const c of cards){
  const block=document.createElement('fieldset')
  block.className='row'
  block.innerHTML=`<label>Expression ${c.id}<input type="text" spellcheck="false" maxlength="40" id="word${c.id}" value="${c.word}"></label>
  <label>${labels[c.target]}<input type="number" step=".01" id="value${c.id}" value="${c.value}"></label>
  <label>Secondes<input type="number" step=".25" id="seconds${c.id}" value="${c.seconds}"></label>`
  el('cards').append(block)
}
const current=()=>cards.map(c=>({...c,word:el('word'+c.id).value,
  value:el('value'+c.id).valueAsNumber,seconds:el('seconds'+c.id).valueAsNumber}))
function invalidate(){
  revision++
  play.disabled=true
  pending=[]
  trace={}
  el('trace').textContent=''
  status('Passage ou fiche modifié · relancer la lecture.')
}
document.addEventListener('input',invalidate)
function report(){
  el('trace').textContent=JSON.stringify({...trace,timings},null,2)
}
el('submit').onclick=async()=>{
  const ticket=++revision
  const mode=el('mode').value
  const line=el('line').value
  const fields={line,context:el('context').value,note:el('note').value,
    allowNote:el('allowNote').checked,allowContext:el('allowContext').checked}
  const record=trace={revision,mode,line}
  pending=[]
  play.disabled=true
  el('submit').disabled=true
  status('Consultation des fiches locales…')
  try {
    if(line.length>1024)throw Error('Passage trop long pour cet essai')
    if(!line.trim()) throw Error('Saisir une expression.')
    const pair=validate(current())
    if(normalize(pair[0].word)===normalize(pair[1].word)) throw Error('Fiches ambiguës.')
    record.cards=pair
    const hits=await search(line,pair,mode,record)
    if(ticket!==revision)return
    if(!hits.length)throw Error('Aucun voisin assez distinct. Vérifier les rangs ou définir une fiche.')
    if(hits.length===2)status('Qwen compose l’ordre des gestes sur cet appareil…')
    const result=hits.length===2?await read(fields,hits,record):hits
    if(ticket!==revision)return
    pending=validate(result)
    record.plan=pending
    const route=record.search?.map(x=>x.via||(x.semantic?'E5':'lexique')).join(' + ')||'fiches fixes'
    status(route+(record.raw?' → Qwen':' · sans inférence générative')+' · proposition à vérifier\n'+
      pending.map(c=>c.word+' → '+labels[c.target]+' '+c.value+' en '+c.seconds+' s').join('   puis   '))
    play.disabled=false
  } catch(err){
    if(ticket===revision){
      record.error=err.message
      status('Lecture refusée · '+err.message+' Les fiches exactes restent disponibles.')
    }
  } finally{
    el('submit').disabled=false
    if(ticket===revision)report()
  }
}
play.onclick=()=>{
  if(!pending.length)return
  try{
    const checked=validate(pending)
    if(JSON.stringify(current())!==JSON.stringify(trace.cards))throw Error('Fiches modifiées')
    reset()
    active=structuredClone(checked)
    trace.played=checked
    report()
    status('En jeu · '+checked.map(c=>c.word).join(' → '))
  }catch(err){status('Refus intégral · '+err.message)}
  pending=[]
  play.disabled=true
}
