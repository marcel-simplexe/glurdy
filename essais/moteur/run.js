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
const ways = ['R','A','B','C']
const three = await build({stdin:{contents:"import * as THREE from 'three'; window.THREE=THREE",resolveDir:resolve('essais/moteur')},bundle:true,minify:true,write:false})
const library='data:text/javascript;base64,'+Buffer.from(three.outputFiles[0].contents).toString('base64')
// B transforme la copie en mémoire seulement. Arrêt en cas de changement amont.
const patch = {name:'output-trace',setup(b) {
  b.onLoad({filter:/hydra-synth\/src\/output\.js$/},({path})=>{
    const code=readFileSync(path,'utf8')
    assert.equal(code.split('this.draw(props)').length,2)
    return {contents:code.replace('this.pingPongIndex = 0','this.events = []; this.pingPongIndex = 0')
      .replace('this.draw(props)','this.events.push([props.time,this.pingPongIndex,props.resolution]); this.draw(props)')}
  })
}}
for (const way of ways) {
  const {outputFiles:[bundle]} = await build({entryPoints:['essais/moteur/scene.js'],
    plugins:way==='B'?[patch]:[], alias:{engine:resolve(way==='C'?'essais/moteur/own.js':'essais/moteur/hydra.js')}, bundle:true, write:false,
    define:{global:'window',WAY:JSON.stringify(way)}, minify:true})
  const scene = `<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval' data:; style-src 'unsafe-inline'">
    <style>body{background:#19191e;color:white;font:18px monospace}canvas{width:90vw;image-rendering:pixelated}button{padding:1em}</style>
    <p>Glurdy · 01.3 · ${way}</p><canvas width="64" height="36"></canvas><p><button>Changer la fréquence</button></p>
    <script>${bundle.text.replaceAll(/<\/script/gi,'<\\/script')}</script>`
  save(way+'.html',`<!doctype html><meta charset=utf-8><title>Glurdy · ${way}</title>
    <body style="margin:0;background:#19191e"><iframe sandbox="allow-scripts" style="border:none;width:100vw;height:99vh"></iframe>
    <script>window.carnet='TÉMOIN FICTIF';const f=document.querySelector('iframe');f.srcdoc=(location.hash?'<script>window.manualClock=true<'+'/script>':'')+decodeURIComponent("${encodeURIComponent(scene)}")</script>`)
}
const browser = await chromium.launch({executablePath:process.env.NATIVE || await binary.executablePath(),
  args:process.env.NATIVE ? [] : ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--enable-precise-memory-info']})
async function run(way,end) {
  const p = await browser.newPage({offline:true})
  try {
    p.on('pageerror',e=>console.error(e.message.slice(0,200)))
    p.on('console',m=>{ if (['error','warning'].includes(m.type())) console.error(m.text().slice(0,180)) })
    await p.goto(url(way+'.html')+'#test')
    const frame = p.frames()[1]
    await frame.waitForFunction(()=>window.measure!==undefined, null,{timeout:5000})
    const result = await frame.evaluate(n=>window.measure(n),end)
    if (end===30) {
      const continuation = await frame.evaluate(()=>window.measure(60))
      result.frames[60]=continuation.frames[60]
    }
    if (end===600) {
      const probe = await frame.evaluate(url=>window.probe(url),library)
      const {shader,three,...checks}=probe
      assert.equal(checks.privateRead,'SecurityError')
      assert(checks.blocked)
      assert.equal(checks.revision,'180')
      for (const img of [shader,three]) assert(new Set(img.filter((_,i)=>i%4===0)).size>1)
      Object.assign(result.frames,{shader,three})
      result.checks=checks
    }
    return result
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
    const replay={}
    if (way!=='R') for (const n of [10,30,60]) {
      const restored=await run(way,n)
      replay[n]=delta(restored.frames[n],frames[n])
      assert.equal(replay[n],0)
      if(n===30) {
        replay.continuation=delta(restored.frames[60],frames[60])
        assert.equal(replay.continuation,0)
      }
    }
    stats.replay=replay
    save(way+'.json',JSON.stringify({stats,differences,trace}))
    console.log(way,readFileSync(dir+'/'+way+'.html').length,stats,differences,
      createHash('sha256').update(Buffer.from(frames[600])).digest('hex'))
    assert.notDeepEqual(frames[1],frames[60])
    assert.deepEqual(r.events,[[12,'TypeError']])
    if (['A','B'].includes(way)) assert.deepEqual(Object.values(differences),Array(9).fill(0))
    if (way !== 'R') {
      assert.equal(trace.length,600)
      trace.forEach(([time,index],i)=>{
        assert(Math.abs(time-(i+1)/60)<1e-9)
        if(way!=='C') assert.equal(index,i%2)
      })
    }
    const page=await browser.newPage({offline:true})
    await page.goto(url(way+'.html'))
    const player=page.frames()[1]
    await player.waitForFunction(()=>window.live!==undefined)
    await player.evaluate(()=>window.measure(100))
    await player.locator('button').click()
    await player.waitForFunction(()=>window.currentFrequency()===29)
    await page.close()
  }
} finally { await browser.close() }
