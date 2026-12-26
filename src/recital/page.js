// Ce que Récital et Atelier ont en commun dans la page : la voix, les fichiers, l’aide.
import { lireInstrument } from './fichiers.js'

export const $ = id => document.getElementById(id)
const TAILLE_MAX = 100 * 1024 * 1024

let silence
export function dire(texte, { erreur = false, choix = [], reste = false } = {}) {
  clearTimeout(silence)
  const voix = $('voix')
  voix.className = erreur ? 'erreur' : ''
  voix.replaceChildren(texte, ...choix.map(([mot, action]) => bouton(mot, action)))
  if (texte && !reste && !choix.length) silence = setTimeout(() => dire(''), erreur ? 12000 : 5000)
}
export function bouton(mot, action) {
  const b = document.createElement('button')
  b.textContent = mot
  b.onclick = action
  return b
}
// Une valeur sur laquelle on glisse, à la souris ou aux flèches. poser(v) reçoit la valeur voulue.
export function glissiere(classe, nom, { min, max }, lire, poser) {
  const dom = document.createElement('div'), texte = document.createElement('span'), jauge = document.createElement('i')
  dom.className = classe
  dom.tabIndex = 0
  dom.setAttribute('role', 'slider')
  dom.setAttribute('aria-label', nom)
  dom.setAttribute('aria-valuemin', min)
  dom.setAttribute('aria-valuemax', max)
  dom.append(texte, jauge)
  let origine
  dom.onpointerdown = e => { origine = { x: e.clientX, v: lire() }; dom.setPointerCapture(e.pointerId); poser(origine.v) }
  dom.onpointermove = e => { if (origine) poser(origine.v + (e.clientX - origine.x) / 300 * (max - min)) }
  dom.onpointerup = dom.onpointercancel = () => { origine = null }
  dom.addEventListener('keydown', e => {
    const pas = e.target === dom && { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[e.key]
    if (pas) { e.preventDefault(); poser(lire() + pas * (max - min) / 50) }
  })
  return { dom, texte, montrer(v) {
    texte.textContent = nom + ' ' + v.toFixed(2)
    dom.setAttribute('aria-valuenow', v.toFixed(2))
    jauge.style.transform = 'scaleX(' + Math.min(1, Math.max(0, (v - min) / (max - min))) + ')'
  } }
}
export const ecrit = () => document.body.classList.add('ecrit')

export function sauver(nom, contenu, type) {
  const url = URL.createObjectURL(new Blob([contenu], { type }))
  const a = document.createElement('a')
  a.href = url
  a.download = nom
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 10000)
}
export const date = () => new Date().toISOString().slice(0, 16).replace('T', '-').replace(':', 'h')

// Un instrument s’ouvre par le bouton ou en déposant le fichier. Rien n’est joué. Les images déposées vont à ajouter.
export function accueillirFichiers(ouvrir, ajouter) {
  const lire = async fichier => {
    try {
      if (fichier.size > TAILLE_MAX) throw Error('fichier trop lourd')
      const lu = lireInstrument(await fichier.text())
      ouvrir(lu, fichier.name)
      if (lu.annonce) dire('instrument converti, rien n’est joué. ' + lu.annonce, { reste: true })
      else dire('instrument ouvert, rien n’est joué')
    } catch (e) { dire(e.message, { erreur: true }) }
  }
  const recevoir = async fichiers => {
    const images = fichiers.filter(f => f.type.startsWith('image/')), autre = fichiers.find(f => !images.includes(f))
    if (autre) await lire(autre)
    if (images.length) await ajouter(images)
  }
  $('ouvrir').addEventListener('click', () => {
    const choix = document.createElement('input')
    choix.type = 'file'
    choix.accept = '.glurdy,image/*'
    choix.multiple = true
    choix.onchange = () => recevoir([...choix.files])
    choix.click()
  })
  addEventListener('dragover', e => { if (e.dataTransfer.types.includes('Files')) e.preventDefault() })
  addEventListener('drop', e => {
    if (!e.dataTransfer.files.length) return
    e.preventDefault()
    recevoir([...e.dataTransfer.files])
  }, true)
}
