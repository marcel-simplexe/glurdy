// Les motifs de l’artiste sont un texte. Une ligne nomme le motif et dit ce qu’il évoque, son code vient dessous :
//   motif marée : L’horizon s’incline.
//   src(o1).rotate(0.3).out(o0)
// Il peut se régler :
//   motif houle(hauteur 0..2) : Soulève la surface de l’eau.
//   ...son code JavaScript
// Le nom se joue, la phrase guide le souffleur, le code reste chez l’artiste.
import { bornes } from './bornes.js'

const MOTIF = /^(?:motif|geste|fonction)\s+([\p{L}_$][\p{L}\p{N}_$]*)\s*(?:\(([^)]*)\))?\s*:\s*(.*)$/u
const RESERVES = new Set([...Object.keys(bornes), ...(
  'out o0 o1 o2 o3 s0 s1 s2 s3 a a0 a1 a2 a3 r g b sum time speed bpm fps width height mouse stats update afterUpdate render hush tick ' +
  'setFunction setResolution loadScript screencap vidRecorder hydraSynth window self top parent document location name eval ' +
  'await break case catch class const continue debugger default delete do else enum export extends false finally for function if ' +
  'import in instanceof let new null return static super switch this throw true try typeof var void while with yield').split(' ')])

function decouper(texte) {
  const motifs = [], erreurs = []
  let motif = null, vide = true
  for (const [i, ligne] of texte.replaceAll('\r\n', '\n').split('\n').entries()) {
    const m = vide && ligne.normalize('NFC').match(MOTIF)
    if (m) {
      const [, nom, reglages = '', phrase] = m
      const parametres = reglages.split(',').map(s => s.trim()).filter(Boolean).map(s => {
        const m = s.match(/^([A-Za-z_$][\w$]*)\s+(-?[\d.]+)\s*\.\.\s*(-?[\d.]+)$/)
        const p = m && { nom: m[1], min: Number(m[2]), max: Number(m[3]) }
        if (!p || !(p.min <= p.max)) erreurs.push(nom + ' : écrire chaque réglage « nom min..max »')
        return p
      }).filter(Boolean)
      if (RESERVES.has(nom)) erreurs.push(nom + ' est déjà pris, choisir un autre nom')
      if (motifs.some(g => g.nom === nom)) erreurs.push(nom + ' existe deux fois')
      if (!phrase.trim()) erreurs.push(nom + ' : dire en une phrase ce que ce motif évoque')
      motif = { ligne: i + 1, nom, parametres, description: phrase.trim(), corps: '' }
      motifs.push(motif)
    } else if (motif) motif.corps += ligne + '\n'
    else if (ligne.trim()) erreurs.push('commencer par « motif nom : ce qu’il évoque »')
    vide = !ligne.trim()
  }
  return { motifs, erreurs }
}

export function lireMotifs(texte) {
  const { motifs, erreurs } = decouper(texte)
  return {
    motifs: motifs.map(({ nom, parametres, description, corps }) => ({ nom, parametres, description, corps: corps.trim() }))
      .filter(g => g.corps && !RESERVES.has(g.nom)),
    erreurs
  }
}

// Un motif peut aussi rendre une valeur, à placer dans un autre : return () => Math.sin(time). Il ne se joue pas seul.
// Le souffleur ne choisit jamais une image : un motif qui en charge une ne lui est pas confié.
export const pourSouffleur = m => donneImage(m) && !/\binitImage\b/.test(m.corps)
export const donneImage = ({ corps }) => !/\breturn\b/.test(corps) || /\.out\(/.test(corps)

// L’appel du motif où se trouve le curseur, au milieu de ses réglages.
export function motifA(texte, ligne) {
  const motif = decouper(texte).motifs.findLast(g => g.ligne <= ligne)
  return motif?.corps.trim() ? motif.nom + '(' + motif.parametres.map(p => (p.min + p.max) / 2).join(', ') + ')' : ''
}

export const ecrireMotifs = motifs => motifs.map(g => 'motif ' + g.nom + ' : ' + g.description + '\n' + g.code).join('\n\n') + '\n'

// Un nom jouable et libre, au plus près des mots donnés.
export function nommer(mots, pris = []) {
  let nom = mots.normalize('NFC').trim().replace(/[^\p{L}\p{N}_$]+/gu, '_').replace(/^_+|_+$/g, '') || 'motif'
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
    if (FONCTION.test(ligne)) return ligne.replace(/^fonction/, 'motif')
    const f = ligne.match(FICHE)
    if (!f) return ligne
    const nom = nommer(f[1], pris)
    pris.push(nom)
    return 'motif ' + nom + ' : ' + (f[2]?.trim() || f[1])
  }).join('\n')
}

// Jusqu’à la version 5, Glurdy ajoutait à Hydra vers() et son(). Un instrument qui s’en sert les garde, comme ses propres motifs.
const RETIRES = {
  vers: `motif vers(depart -1000..1000, arrivee -1000..1000, secondes 0.25..60) : Passe doucement d’une valeur à une autre, puis s’y tient.
let debut
return ({ time }) => {
  debut ??= time
  const u = Math.min(1, Math.max(0, (time - debut) / secondes))
  return depart + (arrivee - depart) * u * u * (3 - 2 * u)
}`,
  son: `motif son(bande 0..3, min -1000..1000, max -1000..1000) : Suit le son, du silence au plus fort.
return () => (min ?? 0) + ((max ?? 1) - (min ?? 0)) * Math.min(1, a.fft[bande] || 0)`
}
export function rendreRetires(code, motifs) {
  const utiles = Object.keys(RETIRES).filter(nom => RegExp('(?<![\\w$.])' + nom + '\\(').test(code + '\n' + motifs))
  return { noms: utiles, motifs: [motifs.trimEnd(), ...utiles.map(nom => RETIRES[nom])].filter(Boolean).join('\n\n') + '\n' }
}
