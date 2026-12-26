import test from 'node:test'
import assert from 'node:assert/strict'
import { unzipSync, strFromU8 } from 'fflate'
import { lireFiches, ecrireFiches, trouver } from '../src/live/fiches.js'
import { ecrireInstrument, lireInstrument, ecrireSession } from '../src/live/fichiers.js'
import { fiches } from '../src/live/standard.js'

test('les fiches s’écrivent et se relisent sans perte', () => {
  assert.deepEqual(lireFiches(ecrireFiches(fiches)), { fiches, fonctions: [], erreurs: [] })
})

test('une fiche garde son code libre, une fonction déclarée ses bornes', () => {
  const lu = lireFiches('grand vent : souffle\nconst x = a ? 1 : 2\nosc(x)\n\n  .out(o0)\n\nfonction houle(h 0..2, v -1..1) : Soulève.\nosc(h).out(o0)\n')
  assert.deepEqual(lu.erreurs, [])
  assert.equal(lu.fiches[0].code, 'const x = a ? 1 : 2\nosc(x)\n\n  .out(o0)')
  assert.deepEqual(lu.fonctions[0], { nom: 'houle', parametres: [{ nom: 'h', min: 0, max: 2 }, { nom: 'v', min: -1, max: 1 }],
    description: 'Soulève.', corps: 'osc(h).out(o0)' })
  assert.equal(lireFiches('fonction osc() : x\nosc().out()').fonctions.length, 0)
  assert.equal(lireFiches('fonction f(h) : x\nosc().out()').erreurs.length, 1)
})

test('un vers retrouve ses fiches, sans accents ni pluriels', () => {
  const mots = v => trouver(v, fiches).map(f => f.mot)
  assert.deepEqual(mots('Les Marees montent dans la nuit'), ['marée', 'nuit'])
  assert.deepEqual(mots('minuit, l’orageux'), [])
  assert.deepEqual(mots('l’orage'), ['orage'])
})

test('l’instrument se relit, les fichiers étrangers sont refusés', () => {
  const i = { code: 'osc().out()', fiches: 'a : b\nosc().out()', moteur: 'aucun' }
  assert.deepEqual(lireInstrument(ecrireInstrument(i)), i)
  assert.throws(() => lireInstrument('non'), /pas un instrument/)
  assert.throws(() => lireInstrument('null'), /pas un instrument/)
  assert.throws(() => lireInstrument(JSON.stringify({ format: 'glurdy-instrument', version: 99 })), /plus récente/)
  assert.throws(() => lireInstrument(JSON.stringify({ format: 'glurdy-instrument', version: 1, code: 3 })), /incomplet/)
})

test('la session contient ses cinq fichiers', () => {
  const zip = unzipSync(ecrireSession({ debut: 'd', instrument: 'a', instrumentFinal: 'b', poeme: 'é', journal: [{ ms: 1 }] }))
  assert.deepEqual(Object.keys(zip).sort(), ['instrument-depart.glurdy', 'instrument-fin.glurdy', 'journal.json', 'poeme.txt', 'session.json'])
  assert.equal(strFromU8(zip['poeme.txt']), 'é')
  assert.equal(JSON.parse(strFromU8(zip['session.json'])).version, 1)
})
