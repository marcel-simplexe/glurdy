import {build} from 'esbuild'
import {createHash} from 'node:crypto'
import {readdirSync,appendFileSync,readFileSync,writeFileSync,statSync} from 'node:fs'
import {resolve} from 'node:path'
import {fileURLToPath} from 'node:url'

process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const [dir,name,entry='study']=process.argv.slice(2)
const root=resolve(dir)
const integrated=entry==='app'
const out=root+'/'+(integrated?'glurdy':name)+'.html'
const {outputFiles:[bundle]}=await build({entryPoints:[resolve(entry+".js")],bundle:true,write:false,
  minify:true,plugins:[{name:'file-worker',setup(b){b.onLoad({filter:/wllama\/esm\/index.js$/},({path})=>({contents:readFileSync(path,'utf8').replace('new Worker(workerURL, { type: "module" })','new Worker(workerURL)')}))}}],define:{global:'window',WAY:'"A"'}})
const head=`<!doctype html><html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval' blob:; worker-src blob:; connect-src blob: data:; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'">
<title>Glurdy · ${name}</title><body>`
writeFileSync(out,head)
const add=s=>appendFileSync(out,s)
function pack(key,path,hash){
  const b=readFileSync(path)
  const sum=createHash('sha256').update(b).digest('hex')
  console.log(key,b.length,sum)
  if(hash && hash!==sum) throw Error('Empreinte invalide '+key)
  for(let i=0;i<b.length;i+=3*1024**2)
    add('<script type="application/octet-stream" data-key="'+key+'">'+b.subarray(i,i+3*1024**2).toString('base64')+'</script>\n')
}
const hashes={E5:'6661b6e1ccb06e3044e2cd7aa25ca0b837ef7224a2cb5aff3a9e6807c60d01f1',Smol:'2e8040ceae7815abe0dcb3540b9995eaa1fa0d2ca9e797d0a635ae4433c68c2d',Qwen:'74a4da8c9fdbcd15bd1f6d01d621410d31c6fc00986f5eb687824e7b93d7a9db'}
const text=p=>readFileSync(p,'utf8')
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;')
if(integrated) {
  if(name!=='Qwen')throw Error('Profil Qwen requis')
  add(text('screen.html'))
  const notices=[text('node_modules/@huggingface/tokenizers/LICENSE')]
  for(const name of readdirSync('node_modules').filter(n=>!n.startsWith('.')&&!n.startsWith('@'))){
    const path='node_modules/'+name
    const file=readdirSync(path).find(n=>/^licen[cs]e(\..*)?$/i.test(n))
    if(file)notices.push(name+'\n'+text(path+'/'+file))
  }
  add('<details><summary>Hydra et dépendances · sources disponibles dans dev/mand-02</summary><pre>'+esc(notices.join('\n'))+'</pre></details>')
}
add('<details><summary>Notices</summary><pre>'+esc([name,'Qwen2.5 0.5B Instruct ou SmolLM2 135M Instruct selon la variante · Apache 2.0', 'multilingual-e5-small · MIT',text(root+'/Microsoft'),text(root+'/Apache'),text(root+'/llama'),text('node_modules/@wllama/wllama/LICENCE')].join('\n'))+'</pre></details>')
pack('wasm','node_modules/@wllama/wllama/esm/single-thread/wllama.wasm')
pack(name==='E5'?'E5':'model',root+'/'+name+'.gguf',hashes[name])
if(integrated)pack('E5',root+'/E5.gguf',hashes.E5)
if(integrated||name==='E5')pack('tokens',root+'/tokenizer.json','0b44a9d7b51c3c62626640cda0e2c2f70fdacdc25bbbd68038369d14ebdf4c39')
add('<script>'+bundle.text.replaceAll(/<\/script/gi,'<\\/script')+'</script></body></html>')
console.log('HTML',statSync(out).size)
