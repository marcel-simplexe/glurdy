// Les gestes de l’artiste sont un texte. Une ligne nomme le geste et dit ce qu’il évoque, son code vient dessous :
//   geste marée : L’horizon s’incline.
//   src(o1).rotate(vers(0, 0.5, 10)).out(o0)
// Il peut se régler :
//   geste houle(hauteur 0..2) : Soulève la surface de l’eau.
//   ...son code JavaScript
// Le nom se joue, la phrase guide le souffleur, le code reste chez l’artiste.
import { bornes } from './bornes.js'

const GESTE = /^(?:geste|fonction)\s+([\p{L}_$][\p{L}\p{N}_$]*)\s*(?:\(([^)]*)\))?\s*:\s*(.*)$/u
const RESERVES = new Set([...Object.keys(bornes), ...(
  'out vers son o0 o1 o2 o3 s0 s1 s2 s3 a r g b sum time speed bpm fps width height mouse stats update afterUpdate render hush tick ' +
  'setFunction setResolution loadScript screencap vidRecorder hydraSynth window self top parent document location name eval ' +
  'await break case catch class const continue debugger default delete do else enum export extends false finally for function if ' +
  'import in instanceof let new null return static super switch this throw true try typeof var void while with yield').split(' ')])

function decouper(texte) {
  const gestes = [], erreurs = []
  let geste = null, vide = true
  for (const [i, ligne] of texte.replaceAll('\r\n', '\n').split('\n').entries()) {
    const m = vide && ligne.normalize('NFC').match(GESTE)
    if (m) {
      const [, nom, reglages = '', phrase] = m
      const parametres = reglages.split(',').map(s => s.trim()).filter(Boolean).map(s => {
        const m = s.match(/^([A-Za-z_$][\w$]*)\s+(-?[\d.]+)\s*\.\.\s*(-?[\d.]+)$/)
        const p = m && { nom: m[1], min: Number(m[2]), max: Number(m[3]) }
        if (!p || !(p.min <= p.max)) erreurs.push(nom + ' : écrire chaque réglage « nom min..max »')
        return p
      }).filter(Boolean)
      if (RESERVES.has(nom)) erreurs.push(nom + ' est déjà pris, choisir un autre nom')
      if (gestes.some(g => g.nom === nom)) erreurs.push(nom + ' existe deux fois')
      if (!phrase.trim()) erreurs.push(nom + ' : dire en une phrase ce que ce geste évoque')
      geste = { ligne: i + 1, nom, parametres, description: phrase.trim(), corps: '' }
      gestes.push(geste)
    } else if (geste) geste.corps += ligne + '\n'
    else if (ligne.trim()) erreurs.push('commencer par « geste nom : ce qu’il évoque »')
    vide = !ligne.trim()
  }
  return { gestes, erreurs }
}

export function lireGestes(texte) {
  const { gestes, erreurs } = decouper(texte)
  return {
    gestes: gestes.map(({ nom, parametres, description, corps }) => ({ nom, parametres, description, corps: corps.trim() }))
      .filter(g => g.corps && !RESERVES.has(g.nom)),
    erreurs
  }
}

// L’appel du geste où se trouve le curseur, au milieu de ses réglages.
export function gesteA(texte, ligne) {
  const geste = decouper(texte).gestes.findLast(g => g.ligne <= ligne)
  return geste?.corps.trim() ? geste.nom + '(' + geste.parametres.map(p => (p.min + p.max) / 2).join(', ') + ')' : ''
}

export const ecrireGestes = gestes => gestes.map(g => 'geste ' + g.nom + ' : ' + g.description + '\n' + g.code).join('\n\n') + '\n'

// Un nom jouable et libre, au plus près des mots donnés.
export function nommer(mots, pris = []) {
  let nom = mots.normalize('NFC').trim().replace(/[^\p{L}\p{N}_$]+/gu, '_').replace(/^_+|_+$/g, '') || 'geste'
  if (/^\p{N}/u.test(nom)) nom = '_' + nom
  const libre = n => !RESERVES.has(n) && !pris.includes(n)
  if (libre(nom)) return nom
  let i = 2
  while (!libre(nom + '_' + i)) i++
  return nom + '_' + i
}

// Jusqu’à la version 3, un instrument mêlait des fonctions et des fiches « mot : note ».
export function convertirFiches(texte) {
  const FONCTION = /^fonction\s+([A-Za-z_$][\w$]*)\s*\(/
  const FICHE = /^([^\s():;=.{}?][^():;=.{}?]*?)\s+:(?:\s+(.*))?$/
  const lignes = texte.replaceAll('\r\n', '\n').split('\n')
  const debut = i => !i || !lignes[i - 1].trim()
  const pris = lignes.flatMap((l, i) => debut(i) && l.match(FONCTION)?.[1] || [])
  return lignes.map((ligne, i) => {
    if (!debut(i)) return ligne
    if (FONCTION.test(ligne)) return ligne.replace(/^fonction/, 'geste')
    const f = ligne.match(FICHE)
    if (!f) return ligne
    const nom = nommer(f[1], pris)
    pris.push(nom)
    return 'geste ' + nom + ' : ' + (f[2]?.trim() || f[1])
  }).join('\n')
}
