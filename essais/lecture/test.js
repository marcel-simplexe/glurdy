import {chromium} from 'playwright-core'
import binary from '@sparticuz/chromium'
import {pathToFileURL} from 'node:url'
import {copyFileSync,mkdtempSync,unlinkSync} from 'node:fs'
import assert from 'node:assert/strict'
import {tmpdir} from 'node:os'
const [path,mode='study']=process.argv.slice(2)
const only=mkdtempSync(tmpdir()+'/lecture-')+'/essai local.html'
copyFileSync(path,only)
const browser=await chromium.launch({executablePath:await binary.executablePath(),
 args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--enable-precise-memory-info']})
try{
  const page=await browser.newPage({offline:true})
  const requests=[],errors=[]
  const url=pathToFileURL(only).href
  page.on('request',r=>{if(r.url()!==url&&!r.url().startsWith('blob:')) requests.push(r.url().slice(0,80))})
  page.on('pageerror',e=>{errors.push(e.message);console.error(e.message.slice(0,200))})
  page.on('console',m=>{if(['warning','error'].includes(m.type()))console.error(m.text().slice(0,200))})
  await page.goto(url,{timeout:120000})
  console.log(browser.version(),await page.evaluate(()=>[performance.now(),performance.memory.usedJSHeapSize]))
  if(mode==='study')console.log(await page.evaluate(k=>window.study(k),path.endsWith('E5.html')?'E5':'model'))
  else await (await import('./'+mode+'.js')).default(page)
  assert.deepEqual(requests,[])
  assert.deepEqual(errors,[])
  console.log('hors ligne OK')
} finally {await browser.close();unlinkSync(only)}
