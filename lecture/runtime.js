import {Wllama} from '@wllama/wllama/esm/index.js'

export function blob(key,type) {
  const parts=[]
  for(const node of document.querySelectorAll('script[data-key="'+key+'"]')) {
    parts.push(Uint8Array.fromBase64(node.textContent))
  }
  if(!parts.length) throw Error('Ressource absente')
  return new Blob(parts,{type})
}

const engines = new Map()
async function load(key) {
  const start = performance.now()
  const file=blob(key,'application/octet-stream')
  const decoded=performance.now()
  const url='data:application/wasm;base64,'+document.querySelector('[data-key=wasm]').textContent
  const engine=new Wllama({'single-thread/wllama.wasm':url})
  await engine.loadModel([file],{n_ctx:512,n_batch:128,n_threads:1,embeddings:key==='E5'})
  window.timings[key]={decode:decoded-start,total:performance.now()-start}
  return engine
}
window.timings={}
export async function model(key='model') {
  if(!engines.has(key)) engines.set(key,load(key))
  try {return await engines.get(key)}
  catch(e) {engines.delete(key);throw e}
}
