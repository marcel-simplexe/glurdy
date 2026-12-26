import Hydra from 'hydra-synth'

export function open(canvas, trace) {
  const h = new Hydra({canvas, width:canvas.width, height:canvas.height,
    numSources:1, numOutputs:1, autoLoop:false, makeGlobal:false,
    detectAudio:false, enableStreamCapture:false, precision:'highp'})
  const o = h.synth.o0
  if (WAY === 'A') {
    const draw = o.tick.bind(o)
    o.tick = props => {
      trace.push([props.time, o.pingPongIndex])
      draw(props)
    }
  }
  return {
    api:h.synth, trace:o.events || trace,
    loadScript:h.loadScript.bind(h),
    step:dt => h.tick(dt),
    pixels:() => h.regl.read({framebuffer:o.getCurrent()})
  }
}
