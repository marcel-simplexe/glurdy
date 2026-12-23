import {Tokenizer} from '@huggingface/tokenizers'
import {blob} from './runtime.js'
let tokenizer
export async function embed(engine,s) {
  tokenizer??=new Tokenizer(JSON.parse(await blob('tokens','application/json').text()),{})
  const {ids}=tokenizer.encode(s)
  if(ids.length>128)throw Error('Extrait trop long pour E5')
  await engine.kvClear()
  return engine.embeddings(ids)
}
