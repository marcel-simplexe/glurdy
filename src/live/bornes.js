// Pour chaque fonction visuelle de hydra-synth 1.4.0, sauf sum() qui ne compile pas :
// ses arguments numériques dans l’ordre, avec [minimum, maximum].
// « entree » : la fonction reçoit d’abord une autre image.
const n = (nom, min, max) => ({ nom, min, max })
const image = (...args) => ({ entree: true, args })
const seul = (...args) => ({ args })

export const bornes = {
  // Sources
  noise: seul(n('scale', 0.5, 60), n('offset', 0, 1)),
  voronoi: seul(n('scale', 1, 60), n('speed', 0, 2), n('blending', 0, 1)),
  osc: seul(n('frequency', 1, 120), n('sync', -0.5, 0.5), n('offset', 0, 3.2)),
  shape: seul(n('sides', 2, 24), n('radius', 0.05, 0.9), n('smoothing', 0.001, 1)),
  gradient: seul(n('speed', 0, 2)),
  src: image(),
  solid: seul(n('r', 0, 1), n('g', 0, 1), n('b', 0, 1), n('a', 0, 1)),
  prev: seul(),
  // Géométrie
  rotate: seul(n('angle', -6.3, 6.3), n('speed', -1, 1)),
  scale: seul(n('amount', 0.2, 5), n('xMult', 0.2, 5), n('yMult', 0.2, 5), n('offsetX', 0, 1), n('offsetY', 0, 1)),
  pixelate: seul(n('pixelX', 4, 400), n('pixelY', 4, 400)),
  repeat: seul(n('repeatX', 1, 12), n('repeatY', 1, 12), n('offsetX', 0, 1), n('offsetY', 0, 1)),
  repeatX: seul(n('reps', 1, 12), n('offset', 0, 1)),
  repeatY: seul(n('reps', 1, 12), n('offset', 0, 1)),
  kaleid: seul(n('nSides', 2, 24)),
  scroll: seul(n('scrollX', -1, 1), n('scrollY', -1, 1), n('speedX', -0.5, 0.5), n('speedY', -0.5, 0.5)),
  scrollX: seul(n('scrollX', -1, 1), n('speed', -0.5, 0.5)),
  scrollY: seul(n('scrollY', -1, 1), n('speed', -0.5, 0.5)),
  // Couleur
  posterize: seul(n('bins', 2, 16), n('gamma', 0.2, 2)),
  shift: seul(n('r', -1, 1), n('g', -1, 1), n('b', -1, 1), n('a', 0, 0)),
  invert: seul(n('amount', 0, 1)),
  contrast: seul(n('amount', 0.3, 3)),
  brightness: seul(n('amount', -0.6, 0.6)),
  luma: seul(n('threshold', 0, 0.8), n('tolerance', 0.01, 0.5)),
  thresh: seul(n('threshold', 0.1, 0.8), n('tolerance', 0.01, 0.5)),
  color: seul(n('r', -1, 2), n('g', -1, 2), n('b', -1, 2), n('a', 1, 1)),
  saturate: seul(n('amount', 0, 4)),
  hue: seul(n('hue', -1, 1)),
  colorama: seul(n('amount', 0, 1)),
  r: seul(n('scale', 0.3, 2), n('offset', 0, 0.5)),
  g: seul(n('scale', 0.3, 2), n('offset', 0, 0.5)),
  b: seul(n('scale', 0.3, 2), n('offset', 0, 0.5)),
  a: seul(n('scale', 0.3, 2), n('offset', 0, 0.5)),
  // Mélanges
  add: image(n('amount', 0, 1)),
  sub: image(n('amount', 0, 1)),
  layer: image(),
  blend: image(n('amount', 0, 0.95)),
  mult: image(n('amount', 0, 1)),
  diff: image(),
  mask: image(),
  // Modulations
  modulate: image(n('amount', -0.5, 0.5)),
  modulateScale: image(n('multiple', -2, 2), n('offset', 0.5, 2)),
  modulatePixelate: image(n('multiple', 1, 200), n('offset', 3, 100)),
  modulateRotate: image(n('multiple', -3.2, 3.2), n('offset', -3.2, 3.2)),
  modulateHue: image(n('amount', -50, 50)),
  modulateRepeat: image(n('repeatX', 1, 12), n('repeatY', 1, 12), n('offsetX', 0, 1), n('offsetY', 0, 1)),
  modulateRepeatX: image(n('reps', 1, 12), n('offset', 0, 1)),
  modulateRepeatY: image(n('reps', 1, 12), n('offset', 0, 1)),
  modulateKaleid: image(n('nSides', 2, 24)),
  modulateScrollX: image(n('scrollX', -1, 1), n('speed', -0.5, 0.5)),
  modulateScrollY: image(n('scrollY', -1, 1), n('speed', -0.5, 0.5))
}
// Vitesse d’un tableau de valeurs, [a, b].fast(vitesse). Au tempo de départ d’Hydra, 0.2 donne dix secondes par valeur.
export const vitesse = { nom: 'vitesse', min: 0.05, max: 4 }
