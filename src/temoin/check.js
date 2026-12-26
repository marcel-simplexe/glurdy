const ctx = document.querySelector('canvas').getContext('2d')
const gesture = document.querySelector('button')
let narrow = false
function draw(t) {
  ctx.clearRect(0, 0, 1120, 580)
  ctx.globalCompositeOperation = 'lighter'
  for (let i = -54; i <= 54; i++) {
    const u = i / 54
    ctx.strokeStyle = i < 0 ? '#946bf458' : '#ff703e70'
    ctx.beginPath()
    for (let x = 0; x <= 1120; x += 4) {
      const a = x * Math.PI / 1120
      const phase = a * 4 + t
      const bend = 80 * Math.sin(phase + u * .65)
      const spread = u * (narrow ? 32 : 186) * Math.cos(a * 2 - t * .6 + u)
      ctx.lineTo(x, 290 + Math.sin(a) * (bend + spread))
    }
    ctx.stroke()
  }
}
function frame(ms) {
  draw(ms / 1000)
  requestAnimationFrame(frame)
}
gesture.onclick = () => {
  narrow = !narrow
  gesture.setAttribute('aria-pressed', String(narrow))
  gesture.textContent = narrow ? 'Déployer' : 'Resserrer'
  draw(performance.now() / 1000)
}
performance.mark('ready')
frame(0)
