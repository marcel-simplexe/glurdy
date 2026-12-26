import test from 'node:test'
import assert from 'node:assert/strict'
import { unzipSync, strFromU8 } from 'fflate'
import { lireFiches, ecrireFiches, trouver, gesteA } from '../src/live/fiches.js'
import { ecrireInstrument, lireInstrument, ecrireSession } from '../src/live/fichiers.js'
import { lexique, lireLexique, separer, montrer } from '../src/live/lexique.js'
import { bornes } from '../src/live/bornes.js'
import { consigne, verifier } from '../src/live/langage.js'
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
  const i = { code: 'osc().out()', fiches: 'a : b\nosc().out()', lexique: 'osc : vagues\n', moteur: 'aucun' }
  assert.deepEqual(lireInstrument(ecrireInstrument(i)), i)
  const ancien = (version, fiches) => lireInstrument(JSON.stringify({ format: 'glurdy-instrument', version, code: i.code, fiches, moteur: 'aucun' }))
  assert.deepEqual(ancien(1, i.fiches), { ...i, lexique })
  assert.deepEqual(ancien(2, i.fiches + '\n\n' + lexique + '\nmer : x\nsrc(o1).out(o0)\n'), { ...i, fiches: i.fiches + '\n\nmer : x\nsrc(o1).out(o0)\n', lexique })
  assert.throws(() => ancien(3, i.fiches), /incomplet/)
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

test('le lexique de départ dit chaque fonction', () => {
  const { entrees, erreurs } = lireLexique(lexique)
  assert.deepEqual(erreurs, [])
  assert.deepEqual([...new Set(entrees.map(e => e.nom))].sort(), ['vers', 'son', ...Object.keys(bornes)].sort())
  assert.match(consigne([], true, entrees), /\npixelate : oubli, ruine/)
})

test('un autre lexique remplace celui de départ', () => {
  const { entrees, erreurs } = lireLexique('lexique à moi\npixelate : neige\ninconnue : x')
  assert.equal(erreurs.length, 1)
  assert.deepEqual(entrees, [{ nom: 'pixelate', precision: '', sens: 'neige' }])
  assert(!consigne([], true, entrees).includes('oubli'))
  assert.deepEqual(separer('mer : x\nosc().out()\n'), { fiches: 'mer : x\nosc().out()\n', lexique: '' })
})

test('Studio trouve le geste sous le curseur et montre chaque fonction du lexique', () => {
  const texte = 'mer : note\nosc().out()\n\nfonction houle(h 0..2, v -1..1) : x\nosc(h).out(o0)\n'
  assert.equal(gesteA(texte, 1), 'osc().out()')
  assert.equal(gesteA(texte, 5), 'houle(1, 0)')
  assert.equal(gesteA('', 1), '')
  const lignes = lexique.split('\n').filter(l => l.includes(' : '))
  for (const ligne of lignes) verifier(montrer(ligne))
  assert.equal(montrer('lexique du temps'), '')
})
