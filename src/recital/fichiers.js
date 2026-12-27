// Formats d’échange. La clé API n’y a aucune place : elle n’est jamais passée à ce module.
import { lexique as depart, separer } from './lexique.js'
import { convertirFiches, rendreRetires } from './motifs.js'
import { strFromU8, strToU8, zipSync } from 'fflate'

// Version 1 : sans lexique. Version 2 : lexique mêlé aux fiches. Version 3 : lexique à part.
// Version 4 : les fiches et les fonctions deviennent des gestes. Version 5 : les gestes deviennent des motifs.
// Version 6 : seul le vocabulaire d’Hydra ; vers() et son() deviennent des motifs des instruments qui s’en servent.
// Version 7 : les images de l’artiste.
export const VERSION = 7
// Un geste gardé se note « fiche » en version 1, « geste » en version 2, « motif » en version 3.
// Version 5 : « image ajoutée » entre au journal. Version 6 : « code affiché », et `codeMontre` pour chaque motif joué.
const VERSION_SESSION = 6
const LIMITE = 100 * 1024 * 1024

export const ecrireInstrument = ({ code, motifs, lexique, moteur, images = [] }) =>
  JSON.stringify({ format: 'glurdy-instrument', version: VERSION, code, motifs, lexique, moteur, images }, null, 2) + '\n'

// Ouvrir ne joue rien.
export function lireInstrument(texte) {
  if (texte.length > LIMITE) throw Error('fichier trop lourd')
  let lu
  try { lu = JSON.parse(texte) } catch { throw Error('ce fichier n’est pas un instrument Glurdy') }
  if (lu?.format !== 'glurdy-instrument' || !Number.isInteger(lu.version) || lu.version < 1) throw Error('ce fichier n’est pas un instrument Glurdy')
  if (lu.version > VERSION) throw Error('cet instrument vient d’une version plus récente de Glurdy')
  const ancien = lu.version < 4
  if (typeof lu.code !== 'string' || typeof (ancien ? lu.fiches : lu.version === 4 ? lu.gestes : lu.motifs) !== 'string') throw Error('instrument incomplet')
  if (lu.version >= 3 && typeof lu.lexique !== 'string') throw Error('instrument incomplet')
  let { fiches, lexique } = lu.version === 1 ? { fiches: lu.fiches, lexique: depart }
    : lu.version === 2 ? separer(lu.fiches) : lu
  let motifs = ancien ? convertirFiches(fiches) : lu.version === 4 ? lu.gestes.replace(/(^|\n[ \t]*\n)geste(?=\s)/g, '$1motif') : lu.motifs
  const code = lu.version < 5 ? lu.code.replace(/^\/\/ geste$/gm, '// motif') : lu.code
  let annonce = ancien ? 'Vos notes sont devenues les phrases de vos motifs : le souffleur les lira.' : ''
  if (lu.version < 6) {
    const rendus = rendreRetires(code, motifs)
    if (rendus.noms.length) {
      motifs = rendus.motifs
      annonce += (annonce && ' ') + rendus.noms.map(n => n + '()').join(' et ') + ' : Glurdy ne les fournit plus, ils sont maintenant dans vos motifs.'
    }
    lexique = lexique.replace(/^(?:vers|son)\b[^:\n]*:.*(?:\n|$)/gm, '')
  }
  const images = lu.version < 7 ? [] : lu.images
  if (!Array.isArray(images) || !images.every(i => typeof i?.nom === 'string' && /^data:image\/(webp|png|jpeg);base64,[A-Za-z0-9+/]+=*$/.test(i.donnees))) throw Error('instrument incomplet')
  return { code, motifs, lexique, images: images.map(({ nom, donnees }) => ({ nom, donnees })), moteur: typeof lu.moteur === 'string' ? lu.moteur : 'aucun', annonce }
}

export function ecrireSession({ debut, instrument, instrumentFinal, poeme, journal }) {
  const session = { format: 'glurdy-session', version: VERSION_SESSION, debut, fin: new Date().toISOString(), evenements: journal.length }
  return zipSync({
    'session.json': strToU8(JSON.stringify(session, null, 2) + '\n'),
    'instrument-depart.glurdy': strToU8(instrument),
    'instrument-fin.glurdy': strToU8(instrumentFinal),
    'poeme.txt': strToU8(poeme),
    'journal.json': strToU8(JSON.stringify(journal, null, 1) + '\n')
  })
}
export { strFromU8 }
