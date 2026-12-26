// Ce que Live et Studio ont en commun dans la page : la voix, les fichiers, l’aide.
import { lireInstrument } from './fichiers.js'

export const $ = id => document.getElementById(id)
const TAILLE_MAX = 20 * 1024 * 1024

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

// Un instrument s’ouvre par le bouton ou en déposant le fichier. Rien n’est joué.
export function accueillirInstruments(ouvrir) {
  const lire = async fichier => {
    try {
      if (fichier.size > TAILLE_MAX) throw Error('fichier trop lourd')
      const lu = lireInstrument(await fichier.text())
      ouvrir(lu, fichier.name)
      if (lu.ancien) dire('instrument converti, rien n’est joué. Vos notes sont devenues les phrases de vos motifs : le souffleur les lira.', { reste: true })
      else dire('instrument ouvert, rien n’est joué')
    } catch (e) { dire(e.message, { erreur: true }) }
  }
  $('ouvrir').addEventListener('click', () => {
    const choix = document.createElement('input')
    choix.type = 'file'
    choix.accept = '.glurdy'
    choix.onchange = () => choix.files[0] && lire(choix.files[0])
    choix.click()
  })
  addEventListener('dragover', e => { if (e.dataTransfer.types.includes('Files')) e.preventDefault() })
  addEventListener('drop', e => {
    if (!e.dataTransfer.files.length) return
    e.preventDefault()
    lire(e.dataTransfer.files[0])
  }, true)
}
