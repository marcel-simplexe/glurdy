import Hydra from 'hydra-synth'
import { bornes } from '../../src/live/bornes.js'
import { vers } from '../../src/live/duree.js'
import { scene, repos, motifs } from '../../src/live/standard.js'

const el = id => document.getElementById(id)
const canvas = document.querySelector('canvas')
if (location.hash === '#mesure') Object.assign(canvas, { width: 160, height: 70 })
const hydra = new Hydra({ canvas, width: canvas.width, height: canvas.height, autoLoop: false,
  makeGlobal: false, detectAudio: false, enableStreamCapture: false, precision: 'highp' })
let doux = true
const portee = { ...hydra.synth, vers: (a, b, s) => vers(a, b, s, !doux) }
// Hydra garde l’ancienne image et écrit dans la console quand un motif ne compile pas.
// On relève ce message pour pouvoir le dire à l’écran.
function jouer(code) {
  const console_ = { log: console.log, warn: console.warn, error: console.error }
  let echec
  for (const k of Object.keys(console_)) {
    console[k] = (...m) => { if (/could not compile/.test(m.join(' '))) echec = m.map(x => x?.message || x).join(' ').split('\n')[0] }
  }
  try { new Function(...Object.keys(portee), code)(...Object.values(portee)) }
  finally { Object.assign(console, console_) }
  if (echec) throw Error(echec)
}
jouer(scene)
jouer(repos)

const etat = texte => { el('etat').textContent = texte }
const boutons = motifs.map(motif => {
  const b = document.createElement('button')
  b.textContent = motif.nom
  b.onclick = () => {
    boutons.forEach(x => x.setAttribute('aria-pressed', x === b))
    el('note').textContent = motif.description
    el('code').value = motif.code
    etat('Motif prêt.')
  }
  el('mots').append(b)
  return b
})
boutons[0].click()
el('jouer').onclick = () => {
  try {
    jouer(el('code').value)
    etat('En jeu.')
  } catch (e) { etat('Le motif n’a pas été joué : ' + e.message) }
}
el('retour').onclick = () => { jouer(scene); jouer(repos); etat('Retour à la scène.') }
el('doux').onclick = () => {
  doux = !doux
  el('doux').setAttribute('aria-pressed', doux)
  etat(doux ? 'Mouvement adouci au prochain Jouer.' : 'Vitesse constante au prochain Jouer.')
}

const sources = ['noise', 'voronoi', 'osc', 'shape', 'gradient', 'solid', 'prev']
const seconde = { layer: 'osc(6).luma(0.5)', mask: 'shape(4, 0.5, 0.2)', src: 'o1' }
function appel(nom, valeurs) {
  const { entree } = bornes[nom]
  const args = [...(entree ? [seconde[nom] || 'noise(3, 0.1)'] : []), ...valeurs]
  const f = nom + '(' + args.join(', ') + ')'
  return (nom === 'src' || sources.includes(nom) ? f : 'src(o1).' + f) + '.out(o0)'
}
for (const nom of Object.keys(bornes)) el('fonction').add(new Option(nom))
function montrer(e) {
  const nom = el('fonction').value
  const defauts = hydra.generator?.glslTransforms?.[nom]?.inputs || []
  el('curseurs').replaceChildren(...bornes[nom].args.map(({ nom: arg, min, max }) => {
    const ligne = document.createElement('label')
    const curseur = Object.assign(document.createElement('input'),
      { type: 'range', min, max, step: Math.max((max - min) / 200, 0.001) })
    const defaut = defauts.find(d => d.name === arg)?.default ?? (min + max) / 2
    curseur.value = Math.min(max, Math.max(min, defaut))
    const valeur = document.createElement('b')
    valeur.textContent = curseur.value
    curseur.oninput = () => { valeur.textContent = curseur.value; appliquer() }
    const texte = t => Object.assign(document.createElement('span'), { textContent: t })
    ligne.append(texte(arg), texte(min), curseur, texte(max), valeur)
    return ligne
  }))
  if (!bornes[nom].args.length) el('curseurs').textContent = 'Aucune valeur numérique à borner.'
  appliquer(!e)
}
function appliquer(muet) {
  const nom = el('fonction').value
  const code = appel(nom, [...el('curseurs').querySelectorAll('input')].map(i => i.value))
  el('appel').textContent = code
  if (muet !== true) jouer(code)
}
el('fonction').value = 'rotate'
el('fonction').onchange = montrer
montrer()

let dernier
function image(t) {
  hydra.tick(Math.min(100, t - (dernier ?? t)))
  dernier = t
  requestAnimationFrame(image)
}
window.essai = { bornes, appel, jouer, scene, repos, motifs,
  avancer: ms => hydra.tick(ms),
  pixels: () => hydra.regl.read({ framebuffer: hydra.synth.o0.getCurrent(), x: 0, y: 0, width: canvas.width, height: canvas.height }) }
if (location.hash !== '#mesure') requestAnimationFrame(image)
