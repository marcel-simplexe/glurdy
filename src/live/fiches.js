// Les fiches sont un texte. Un bloc commence par « mot : note », puis vient son geste.
//   marée : L’horizon s’incline.
//   src(o1).rotate(vers(0, 0.5, 10)).out(o0)
// Une fonction de l’artiste se déclare de la même façon :
//   fonction houle(hauteur 0..2) : Soulève la surface de l’eau.
//   ...son code JavaScript
// Le lexique dit au modèle ce que chaque fonction évoque, jusqu’à la prochaine ligne vide :
//   lexique de la couleur
//   brightness : jour, éblouissement ; plus bas, nuit
import { bornes } from './bornes.js'

const FONCTION = /^fonction\s+([A-Za-z_$][\w$]*)\s*\(([^)]*)\)\s*:\s*(.*)$/
const FICHE = /^([^\s():;=.{}?][^():;=.{}?]*?)\s+:(?:\s+(.*))?$/
const LEXIQUE = /^lexique(?:\s[^:]*)?$/
const ENTREE = /^([A-Za-z_$][\w$]*)([^:]*?)\s+:\s+(.+)$/
const RESERVES = ['src', 'out', 'vers', 'son', 'o0', 'o1', 'o2', 'o3', ...Object.keys(bornes)]
const DICIBLES = new Set(['vers', 'son', ...Object.keys(bornes)])

export function lireFiches(texte) {
  const fiches = [], fonctions = [], lexique = [], erreurs = []
  let bloc = null, vide = true
  for (const ligne of texte.replaceAll('\r\n', '\n').split('\n')) {
    if (vide && LEXIQUE.test(ligne.trim())) { bloc = 'lexique'; vide = false; continue }
    if (bloc === 'lexique') {
      const e = ligne.trim().match(ENTREE)
      if (!ligne.trim()) bloc = null
      else if (!e) erreurs.push('lexique : écrire « fonction : ce qu’elle évoque »')
      else if (!DICIBLES.has(e[1])) erreurs.push('lexique : fonction inconnue, ' + e[1])
      else lexique.push({ nom: e[1], precision: e[2], sens: e[3] })
      vide = !ligne.trim()
      continue
    }
    const f = vide && ligne.match(FONCTION), c = vide && !f && ligne.match(FICHE)
    if (f) {
      const parametres = f[2].split(',').map(s => s.trim()).filter(Boolean).map(s => {
        const m = s.match(/^([A-Za-z_$][\w$]*)\s+(-?[\d.]+)\s*\.\.\s*(-?[\d.]+)$/)
        const p = m && { nom: m[1], min: Number(m[2]), max: Number(m[3]) }
        if (!p || !(p.min <= p.max)) erreurs.push(f[1] + ' : écrire chaque paramètre « nom min..max »')
        return p
      }).filter(Boolean)
      if (RESERVES.includes(f[1])) erreurs.push(f[1] + ' est déjà un nom d’Hydra ou de Glurdy')
      bloc = { nom: f[1], parametres, description: f[3].trim(), corps: '' }
      fonctions.push(bloc)
    } else if (c) {
      bloc = { mot: c[1].trim(), note: (c[2] ?? '').trim(), corps: '' }
      fiches.push(bloc)
    } else if (bloc) bloc.corps += ligne + '\n'
    else if (ligne.trim()) erreurs.push('texte hors fiche : ' + ligne.trim().slice(0, 40))
    vide = !ligne.trim()
  }
  return {
    fiches: fiches.map(({ mot, note, corps }) => ({ mot, note, code: corps.trim() })).filter(f => f.code),
    fonctions: fonctions.map(f => ({ ...f, corps: f.corps.trim() })).filter(f => f.corps && !RESERVES.includes(f.nom)),
    lexique,
    erreurs
  }
}

export const ecrireFiches = fiches => fiches.map(f => f.mot + ' : ' + f.note + '\n' + f.code).join('\n\n') + '\n'

// Forme de comparaison. Le vers et la fiche gardent leur écriture.
const mots = s => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replaceAll('œ', 'oe').split(/[^\p{L}\p{N}]+/u).filter(Boolean)
const pareil = (a, b) => a === b || a === b + 's' || a === b + 'x' || b === a + 's' || b === a + 'x'
export function trouver(vers, fiches) {
  const lus = mots(vers)
  return fiches.filter(({ mot }) => {
    const cherches = mots(mot)
    return cherches.length && lus.some((_, i) => cherches.every((c, j) => lus[i + j] !== undefined && pareil(lus[i + j], c)))
  })
}
