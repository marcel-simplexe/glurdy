import {build} from 'esbuild'
import {chromium} from 'playwright-core'
import binary from '@sparticuz/chromium'
import {readFileSync, writeFileSync, mkdirSync} from 'node:fs'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'

const dir = resolve('reports')
mkdirSync(dir,{recursive:true})
const url = file => pathToFileURL(dir+'/'+file).href
const save = (file,data) => writeFileSync(dir+'/'+file,data)
const ways = ['R','A']
for (const way of ways) {
  const {outputFiles:[bundle]} = await build({entryPoints:['lab/scene.js'],
    alias:{engine:resolve('lab/hydra.js')}, bundle:true, write:false,
    define:{global:'window',WAY:JSON.stringify(way)}, minify:true})
  const scene = `<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval' data:; style-src 'unsafe-inline'">
    <style>body{background:#19191e;color:white;font:18px monospace}canvas{width:90vw;image-rendering:pixelated}button{padding:1em}</style>
    <p>Glurdy · 01.2 · ${way}</p><canvas width="64" height="36"></canvas><p><button>Changer la fréquence</button></p>
    <script>${bundle.text.replaceAll(/<\/script/gi,'<\\/script')}</script>`
  save(way+'.html',`<!doctype html><meta charset=utf-8><title>Glurdy · ${way}</title>
    <body style="margin:0;background:#19191e"><iframe sandbox="allow-scripts" style="border:none;width:100vw;height:99vh"></iframe>
    <script>window.carnet='TÉMOIN FICTIF';const f=document.querySelector('iframe');f.srcdoc=(location.hash?'<script>window.manualClock=true<'+'/script>':'')+decodeURIComponent("${encodeURIComponent(scene)}")</script>`)
}
const browser = await chromium.launch({executablePath:await binary.executablePath(),
  args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--enable-precise-memory-info']})
async function run(way,end) {
  const p = await browser.newPage({offline:true})
  try {
    p.on('pageerror',e=>console.error(e.message.slice(0,200)))
    p.on('console',m=>{ if (['error','warning'].includes(m.type())) console.error(m.text().slice(0,180)) })
    await p.goto(url(way+'.html')+'#test')
    const frame = p.frames()[1]
    await frame.waitForFunction(()=>window.measure!==undefined, null,{timeout:5000})
    return await frame.evaluate(n=>window.measure(n),end)
  } finally {await p.close()}
}
const delta = (a,b) => a.reduce((s,x,i)=>s+(i%4===0 && a.slice(i,i+4).some((v,j)=>v!==b[i+j])?1:0),0)
let ref
try {
  for (const way of ways) {
    const r = await run(way,600)
    ref ??= r
    const {frames,trace,...stats} = r
    const differences = {}
    for (const [n,f] of Object.entries(frames)) {
      save(way+n+'.rgba',Buffer.from(f))
      differences[n] = delta(f,ref.frames[n])
    }
    save(way+'.json',JSON.stringify({stats,differences,trace}))
    console.log(way,readFileSync(dir+'/'+way+'.html').length,stats,differences,
      createHash('sha256').update(Buffer.from(frames[600])).digest('hex'))
    assert.notDeepEqual(frames[1],frames[60])
    assert.deepEqual(r.events,[[12,'TypeError']])
    if (way==='A') assert.deepEqual(Object.values(differences),Array(7).fill(0))
    if (way !== 'R') assert.equal(trace.length,600)
  }
} finally { await browser.close() }
