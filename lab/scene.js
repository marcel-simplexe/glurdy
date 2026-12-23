import {open} from 'engine'
let seed = 41
Math.random = () => (seed = Math.imul(1664525, seed) + 1013904223 >>> 0) / 4294967296
const canvas = document.querySelector('canvas')
const engine = open(canvas, [])
const {osc,src,o0} = engine.api
let frequency = 9, n = 0
const events = []
function play() {
  osc(() => frequency, [0.1, 0.24]).blend(src(o0), 0.65).out(o0)
}
play()
function advance() {
  n++
  if (n === 12) {
    try { osc().unknownMethod() } catch (e) { events.push([n,e.name]) }
    osc().out(o0)
  }
  if (n === 14) play()
  if (n >= 20 && n <= 40) frequency = 9 + (n - 20) * 0.75
  if (n === 90) frequency = 15
  engine.step(1000/60)
}
const pixels = () => Array.from(engine.pixels())
window.measure = end => {
  const frames = {}, start = performance.now()
  let first
  while (n < end) {
    advance()
    if ([1,10,12,30,60,120,600].includes(n)) frames[n] = pixels()
    if (n === 1) first = performance.now()-start
  }
  const elapsed = performance.now()-start
  return {frames,events,first,elapsed,clock:engine.api.time,trace:engine.trace,
    heap:performance.memory?.usedJSHeapSize}
}
document.querySelector('button').onclick = () => {
  frequency = frequency === 15 ? 29 : 15
}
window.live = function live() {
  advance()
  requestAnimationFrame(live)
}
if (!window.manualClock) window.live()

window.probe = async url => {
  let privateRead, blocked=false, denial='resolved'
  try { privateRead=parent.carnet } catch(e) { privateRead=e.name }
  document.addEventListener('securitypolicyviolation',()=>{blocked=true})
  try { await engine.loadScript('https://example.invalid/refused.js') }
  catch { denial='rejected' }
  await engine.loadScript(url)
  const {s0,setFunction}=engine.api
  setFunction({name:'diagonal',type:'src',inputs:[],
    glsl:'return vec4(_st.x, _st.y, 0.25, 1.0);'})
  engine.api.diagonal().out(o0)
  engine.step(16)
  const shader=pixels()
  const renderer=new THREE.WebGLRenderer({preserveDrawingBuffer:true})
  renderer.setSize(64,36)
  const scene=new THREE.Scene()
  const camera=new THREE.OrthographicCamera(-1,1,1,-1,.1,10)
  camera.position.z=2
  const plane=new THREE.Mesh(new THREE.PlaneGeometry(1,1),
    new THREE.MeshBasicMaterial({color:0xff5500}))
  plane.position.y=.25
  scene.add(plane)
  renderer.render(scene,camera)
  s0.init({src:renderer.domElement})
  src(s0).out(o0)
  engine.step(16)
  const three=pixels()
  renderer.dispose()
  const gl=canvas.getContext('webgl')
  const ext=gl.getExtension('WEBGL_debug_renderer_info')
  return {privateRead,blocked,denial,revision:THREE.REVISION,shader,three,
    gpu:ext && gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)}
}
window.currentFrequency = () => frequency
