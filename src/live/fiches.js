// Les correspondances, « fiches » dans le code et les fichiers, sont un texte. Un bloc commence par « mot : note », puis vient son geste.
//   marée : L’horizon s’incline.
//   src(o1).rotate(vers(0, 0.5, 10)).out(o0)
// Une fonction de l’artiste se déclare de la même façon :
//   fonction houle(hauteur 0..2) : Soulève la surface de l’eau.
//   ...son code JavaScript
import { bornes } from './bornes.js'

const FONCTION = /^fonction\s+([A-Za-z_$][\w$]*)\s*\(([^)]*)\)\s*:\s*(.*)$/
const FICHE = /^([^\s():;=.{}?][^():;=.{}?]*?)\s+:(?:\s+(.*))?$/
const RESERVES = ['src', 'out', 'vers', 'son', 'o0', 'o1', 'o2', 'o3', ...Object.keys(bornes)]

function decouper(texte) {
  const blocs = [], erreurs = []
  let bloc = null, vide = true
  for (const [i, ligne] of texte.replaceAll('\r\n', '\n').split('\n').entries()) {
    const f = vide && ligne.match(FONCTION), c = vide && !f && ligne.match(FICHE)
    if (f) {
      const parametres = f[2].split(',').map(s => s.trim()).filter(Boolean).map(s => {
        const m = s.match(/^([A-Za-z_$][\w$]*)\s+(-?[\d.]+)\s*\.\.\s*(-?[\d.]+)$/)
        const p = m && { nom: m[1], min: Number(m[2]), max: Number(m[3]) }
        if (!p || !(p.min <= p.max)) erreurs.push(f[1] + ' : écrire chaque paramètre « nom min..max »')
        return p
      }).filter(Boolean)
      if (RESERVES.includes(f[1])) erreurs.push(f[1] + ' est déjà un nom d’Hydra ou de Glurdy')
      bloc = { ligne: i + 1, nom: f[1], parametres, description: f[3].trim(), corps: '' }
      blocs.push(bloc)
    } else if (c) {
      bloc = { ligne: i + 1, mot: c[1].trim(), note: (c[2] ?? '').trim(), corps: '' }
      blocs.push(bloc)
    } else if (bloc) bloc.corps += ligne + '\n'
    else if (ligne.trim()) erreurs.push('texte hors correspondance : ' + ligne.trim().slice(0, 40))
    vide = !ligne.trim()
  }
  return { blocs, erreurs }
}
const enFiche = ({ mot, note, corps }) => ({ mot, note, code: corps.trim() })
const enFonction = ({ nom, parametres, description, corps }) => ({ nom, parametres, description, corps: corps.trim() })

export function lireFiches(texte) {
  const { blocs, erreurs } = decouper(texte)
  return {
    fiches: blocs.filter(b => b.mot).map(enFiche).filter(f => f.code),
    fonctions: blocs.filter(b => b.nom).map(enFonction).filter(f => f.corps && !RESERVES.includes(f.nom)),
    erreurs
  }
}

// Le geste de la fiche où se trouve le curseur. Une fonction s’essaie au milieu de ses bornes.
export function gesteA(texte, ligne) {
  const bloc = decouper(texte).blocs.findLast(b => b.ligne <= ligne)
  if (!bloc?.corps.trim()) return ''
  return bloc.mot ? bloc.corps.trim() : bloc.nom + '(' + bloc.parametres.map(p => (p.min + p.max) / 2).join(', ') + ')'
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
