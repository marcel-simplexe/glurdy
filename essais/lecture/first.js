import {read} from './read.js'
import {cards} from './plan.js'
window.first=async line=>{
 const trace={}
 const plan=await read({line,context:'vers sans permission 503',note:'note privée 707'},cards,trace)
 return {trace,plan,timings}
}
