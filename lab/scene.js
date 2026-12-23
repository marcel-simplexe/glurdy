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
