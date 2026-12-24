import {search} from './neighbors.js'
import {cards} from './plan.js'
window.study=async()=>{
 const out=[]
 for(const s of ['la mer monte','le jour disparaît','le flux des océans','le ciel se fait sombre','les eaux montent','le chat dort']){
   const trace={}
   await search(s,cards,'sem',trace)
   out.push(trace.search[0])
 }
 return JSON.stringify(out)
}
