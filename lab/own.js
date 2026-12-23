// Expérience C, une seule sortie et un sous-ensemble explicite des signatures.
export function open(canvas, trace) {
  const {width:w, height:h} = canvas
  const gl = canvas.getContext('webgl', {preserveDrawingBuffer:true, antialias:false})
  const buffer = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW)
  const texture = gl.createTexture()
  gl.bindTexture(gl.TEXTURE_2D,texture)
  for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D,k,gl.NEAREST)
  for (const k of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE)
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null)
  let render
  function compile(body) {
    const p = gl.createProgram()
    for (const [type,src] of [
      [gl.VERTEX_SHADER,'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'],
      [gl.FRAGMENT_SHADER,`precision highp float;
        uniform sampler2D history;
        uniform float freq,rate,time,weight;
        vec4 paint(vec2 _st){${body}}
        void main(){
          vec2 uv=gl_FragCoord.xy/vec2(${w}.,${h}.);
          gl_FragColor=mix(paint(uv),texture2D(history,uv),weight);
        }`]
    ]) {
      const shader = gl.createShader(type)
      gl.shaderSource(shader,src)
      gl.compileShader(shader)
      if (!gl.getShaderParameter(shader,gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(shader))
      gl.attachShader(p,shader)
      gl.deleteShader(shader)
    }
    gl.linkProgram(p)
    if (!gl.getProgramParameter(p,gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(p))
    gl.useProgram(p)
    const position = gl.getAttribLocation(p,'p')
    gl.enableVertexAttribArray(position)
    gl.vertexAttribPointer(position,2,gl.FLOAT,false,0,0)
    return p
  }
  const o0 = {}
  let source, program
  const api = {o0, time:0, s0:{init({src}) {source=src}},
    osc:(frequency=60,sync=.1) => chain(
      'return vec4(vec3(.5+.5*sin(freq*(_st.x+rate*time))),1.);',frequency,sync),
    src(input) {
      if (input === o0) return input
      if (input !== api.s0) throw Error('source')
      return chain('return texture2D(history,_st);',0,0,true)
    },
    setFunction({type,name,inputs,glsl}) {
      if (type !== 'src' || inputs.length) throw Error('signature hors témoin')
      api[name] = () => chain(glsl)
    }
  }
  function chain(body,f=0,s=0,external=false) {
    let weight=0
    return {
      blend(input,a=.5) {
        if (input!==o0) throw Error('feedback o0 uniquement')
        weight=a
        return this
      },
      out(target) {
        if (target!==o0) throw Error('sortie o0 uniquement')
        const previous=program
        program=compile(body)
        if (previous) gl.deleteProgram(previous)
        render = () => {
          if (external) gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,source)
          const freq = typeof f==='function' ? f() : f
          const rate = Array.isArray(s) ? s[Math.floor(api.time/2)%s.length] : s
          for (const [k,v] of Object.entries({freq,rate,time:api.time,weight}))
            gl.uniform1f(gl.getUniformLocation(program,k),v)
          trace.push([api.time,freq,rate,weight])
          gl.drawArrays(gl.TRIANGLES,0,3)
          gl.copyTexImage2D(gl.TEXTURE_2D,0,gl.RGBA,0,0,w,h,0)
        }
      }
    }
  }
  return {api,trace,step(dt){api.time+=dt*.001;render()},
    pixels(){
      const b=new Uint8Array(w*h*4)
      gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,b)
      return b
    },
    loadScript(url) {
      return new Promise((ok,fail)=>{
        const tag=document.createElement('script')
        tag.onload=ok
        tag.onerror=fail
        tag.src=url
        document.head.append(tag)
      })
    }}
}
