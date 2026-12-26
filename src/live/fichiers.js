// Formats d’échange. La clé API n’y a aucune place : elle n’est jamais passée à ce module.
import { strFromU8, strToU8, zipSync } from 'fflate'

// Version 2 : le texte des fiches peut porter un lexique.
export const VERSION = 2
const VERSION_SESSION = 1
const LIMITE = 20 * 1024 * 1024

export const ecrireInstrument = ({ code, fiches, moteur }) =>
  JSON.stringify({ format: 'glurdy-instrument', version: VERSION, code, fiches, moteur }, null, 2) + '\n'

// Ouvrir ne joue rien.
export function lireInstrument(texte) {
  if (texte.length > LIMITE) throw Error('fichier trop lourd')
  let lu
  try { lu = JSON.parse(texte) } catch { throw Error('ce fichier n’est pas un instrument Glurdy') }
  if (lu?.format !== 'glurdy-instrument' || !Number.isInteger(lu.version) || lu.version < 1) throw Error('ce fichier n’est pas un instrument Glurdy')
  if (lu.version > VERSION) throw Error('cet instrument vient d’une version plus récente de Glurdy')
  if (typeof lu.code !== 'string' || typeof lu.fiches !== 'string') throw Error('instrument incomplet')
  return { version: lu.version, code: lu.code, fiches: lu.fiches, moteur: typeof lu.moteur === 'string' ? lu.moteur : 'aucun' }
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
