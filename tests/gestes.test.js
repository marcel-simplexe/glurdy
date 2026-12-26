import test from 'node:test'
import assert from 'node:assert/strict'
import { unzipSync, strFromU8 } from 'fflate'
import { lireGestes, ecrireGestes, nommer, convertirFiches, gesteA } from '../src/live/gestes.js'
import { ecrireInstrument, lireInstrument, ecrireSession } from '../src/live/fichiers.js'
import { lexique, lireLexique, separer, montrer } from '../src/live/lexique.js'
import { bornes } from '../src/live/bornes.js'
import { consigne, grammaire, verifier } from '../src/live/langage.js'
import { gestes } from '../src/live/standard.js'

test('les gestes de départ se relisent, se jouent et se disent au souffleur', () => {
  const lu = lireGestes(ecrireGestes(gestes))
  assert.deepEqual(lu, { gestes: gestes.map(({ nom, description, code }) => ({ nom, parametres: [], description, corps: code })), erreurs: [] })
  for (const { code } of gestes) verifier(code)
  verifier('mémoire()', lu.gestes)
  assert.throws(() => verifier('mémoire().kaleid(3).out(o0)', lu.gestes))
  assert.throws(() => verifier('memoire()', lu.gestes))
  assert.match(grammaire(lu.gestes), /"marée\("  "\)"/)
  const dit = consigne(lu.gestes, true)
  assert(dit.includes('marée() : L’horizon s’incline lentement.') && !dit.includes(gestes[0].code))
})

test('un geste a un nom, une phrase, des réglages bornés et un code libre', () => {
  const lu = lireGestes('geste houle(h 0..2, v -1..1) : Soulève.\nconst x = a ? 1 : 2\nosc(x)\n\n  .out(o0)\n\nfonction nu : Rien.\nsolid().out(o0)')
  assert.deepEqual(lu.erreurs, [])
  assert.deepEqual(lu.gestes, [
    { nom: 'houle', parametres: [{ nom: 'h', min: 0, max: 2 }, { nom: 'v', min: -1, max: 1 }], description: 'Soulève.', corps: 'const x = a ? 1 : 2\nosc(x)\n\n  .out(o0)' },
    { nom: 'nu', parametres: [], description: 'Rien.', corps: 'solid().out(o0)' }])
  const erreur = t => lireGestes(t).erreurs[0]
  assert.match(erreur('geste osc : x\nosc().out()'), /déjà pris/)
  assert.equal(lireGestes('geste osc : x\nosc().out()').gestes.length, 0)
  assert.match(erreur('geste f(h) : x\nosc().out()'), /min\.\.max/)
  assert.match(erreur('geste f :\nosc().out()'), /une phrase/)
  assert.match(erreur('geste f : x\nosc().out()\n\ngeste f : y\nosc().out()'), /deux fois/)
  assert.match(erreur('osc().out()'), /commencer par/)
})

test('un nom reste jouable et ne remplace rien', () => {
  assert.equal(nommer(' étoile filante ! '), 'étoile_filante')
  assert.equal(nommer('kaleid'), 'kaleid_2')
  assert.equal(nommer('new'), 'new_2')
  assert.equal(nommer('nuit', ['nuit', 'nuit_2']), 'nuit_3')
  assert.equal(nommer('3 lunes'), '_3_lunes')
  assert.equal(nommer('…'), 'geste')
})

test('les anciennes fiches et fonctions deviennent des gestes', () => {
  assert.equal(convertirFiches('grand vent : Souffle.\nosc().out()\n\ncube :\ncube(1)\n\nfonction cube(v 0..3) : Tourne.\nosc(v)\nx : y\n  .out()\n'),
    'geste grand_vent : Souffle.\nosc().out()\n\ngeste cube_2 : cube\ncube(1)\n\ngeste cube(v 0..3) : Tourne.\nosc(v)\nx : y\n  .out()\n')
})

test('l’instrument se relit, les fichiers étrangers sont refusés', () => {
  const i = { code: 'osc().out()', gestes: 'geste pluie : b\nosc().out()', lexique: 'osc : vagues\n', moteur: 'aucun' }
  assert.deepEqual(lireInstrument(ecrireInstrument(i)), { ...i, ancien: false })
  const lire = (version, reste) => lireInstrument(JSON.stringify({ format: 'glurdy-instrument', version, code: i.code, moteur: 'aucun', ...reste }))
  const fiches = 'pluie : b\nosc().out()'
  assert.deepEqual(lire(1, { fiches }), { ...i, lexique, ancien: true })
  assert.deepEqual(lire(2, { fiches: fiches + '\n\n' + lexique + '\nmer : x\nsrc(o1).out(o0)\n' }),
    { ...i, gestes: i.gestes + '\n\ngeste mer : x\nsrc(o1).out(o0)\n', lexique, ancien: true })
  assert.deepEqual(lire(3, { fiches, lexique: i.lexique }), { ...i, ancien: true })
  assert.throws(() => lire(3, { fiches }), /incomplet/)
  assert.throws(() => lire(4, { fiches, lexique }), /incomplet/)
  assert.throws(() => lireInstrument('non'), /pas un instrument/)
  assert.throws(() => lireInstrument('null'), /pas un instrument/)
  assert.throws(() => lireInstrument(JSON.stringify({ format: 'glurdy-instrument', version: 99 })), /plus récente/)
  assert.throws(() => lireInstrument(JSON.stringify({ format: 'glurdy-instrument', version: 1, code: 3 })), /incomplet/)
})

test('la session contient ses cinq fichiers', () => {
  const zip = unzipSync(ecrireSession({ debut: 'd', instrument: 'a', instrumentFinal: 'b', poeme: 'é', journal: [{ ms: 1 }] }))
  assert.deepEqual(Object.keys(zip).sort(), ['instrument-depart.glurdy', 'instrument-fin.glurdy', 'journal.json', 'poeme.txt', 'session.json'])
  assert.equal(strFromU8(zip['poeme.txt']), 'é')
  assert.equal(JSON.parse(strFromU8(zip['session.json'])).version, 2)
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
  const texte = 'geste mer : note\nosc().out()\n\ngeste houle(h 0..2, v -1..1) : x\nosc(h).out(o0)\n'
  assert.equal(gesteA(texte, 1), 'mer()')
  assert.equal(gesteA(texte, 5), 'houle(1, 0)')
  assert.equal(gesteA('', 1), '')
  const lignes = lexique.split('\n').filter(l => l.includes(' : '))
  for (const ligne of lignes) verifier(montrer(ligne))
  assert.equal(montrer('lexique du temps'), '')
})
