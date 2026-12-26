import test from 'node:test'
import assert from 'node:assert/strict'
import { unzipSync, strFromU8 } from 'fflate'
import { lireMotifs, ecrireMotifs, nommer, convertirFiches, motifA } from '../src/recital/motifs.js'
import { ecrireInstrument, lireInstrument, ecrireSession } from '../src/recital/fichiers.js'
import { lexique, lireLexique, separer, montrer } from '../src/recital/lexique.js'
import { bornes } from '../src/recital/bornes.js'
import { consigne, grammaire, verifier } from '../src/recital/langage.js'
import { motifs } from '../src/recital/standard.js'

const NOTES = 'Vos notes sont devenues les phrases de vos motifs : le souffleur les lira.'

test('les motifs de départ se relisent, se jouent et se disent au souffleur', () => {
  const lu = lireMotifs(ecrireMotifs(motifs))
  assert.deepEqual(lu, { motifs: motifs.map(({ nom, description, code }) => ({ nom, parametres: [], description, corps: code })), erreurs: [] })
  for (const { code } of motifs) verifier(code)
  verifier('mémoire()', lu.motifs)
  assert.throws(() => verifier('mémoire().kaleid(3).out(o0)', lu.motifs))
  assert.throws(() => verifier('memoire()', lu.motifs))
  assert.match(grammaire(lu.motifs), /"marée\("  "\)"/)
  const dit = consigne(lu.motifs, true)
  assert(dit.includes('marée() : L’horizon s’incline lentement, puis revient.') && !dit.includes(motifs[0].code))
})

test('un motif a un nom, une phrase, des réglages bornés et un code libre', () => {
  const lu = lireMotifs('motif houle(h 0..2, v -1..1) : Soulève.\nconst x = a ? 1 : 2\nosc(x)\n\n  .out(o0)\n\nfonction nu : Rien.\nsolid().out(o0)')
  assert.deepEqual(lu.erreurs, [])
  assert.deepEqual(lu.motifs, [
    { nom: 'houle', parametres: [{ nom: 'h', min: 0, max: 2 }, { nom: 'v', min: -1, max: 1 }], description: 'Soulève.', corps: 'const x = a ? 1 : 2\nosc(x)\n\n  .out(o0)' },
    { nom: 'nu', parametres: [], description: 'Rien.', corps: 'solid().out(o0)' }])
  const erreur = t => lireMotifs(t).erreurs[0]
  assert.match(erreur('motif osc : x\nosc().out()'), /déjà pris/)
  assert.equal(lireMotifs('motif osc : x\nosc().out()').motifs.length, 0)
  assert.match(erreur('motif f(h) : x\nosc().out()'), /min\.\.max/)
  assert.match(erreur('motif f :\nosc().out()'), /une phrase/)
  assert.match(erreur('motif f : x\nosc().out()\n\nmotif f : y\nosc().out()'), /deux fois/)
  assert.match(erreur('osc().out()'), /commencer par/)
})

test('un nom reste jouable et ne remplace rien', () => {
  assert.equal(nommer(' étoile filante ! '), 'étoile_filante')
  assert.equal(nommer('kaleid'), 'kaleid_2')
  assert.equal(nommer('new'), 'new_2')
  assert.equal(nommer('nuit', ['nuit', 'nuit_2']), 'nuit_3')
  assert.equal(nommer('3 lunes'), '_3_lunes')
  assert.equal(nommer('…'), 'motif')
})

test('les anciennes fiches et fonctions deviennent des motifs', () => {
  assert.equal(convertirFiches('grand vent : Souffle.\nosc().out()\n\ncube :\ncube(1)\n\nfonction cube(v 0..3) : Tourne.\nosc(v)\nx : y\n  .out()\n'),
    'motif grand_vent : Souffle.\nosc().out()\n\nmotif cube_2 : cube\ncube(1)\n\nmotif cube(v 0..3) : Tourne.\nosc(v)\nx : y\n  .out()\n')
})

test('l’instrument se relit, les fichiers étrangers sont refusés', () => {
  const i = { code: 'osc().out()', motifs: 'motif pluie : b\nosc().out()', lexique: 'osc : vagues\n', moteur: 'aucun', images: [] }
  assert.deepEqual(lireInstrument(ecrireInstrument(i)), { ...i, annonce: '' })
  const lire = (version, reste) => lireInstrument(JSON.stringify({ format: 'glurdy-instrument', version, code: i.code, moteur: 'aucun', ...reste }))
  const fiches = 'pluie : b\nosc().out()'
  assert.deepEqual(lire(1, { fiches }), { ...i, lexique, annonce: NOTES })
  assert.deepEqual(lire(2, { fiches: fiches + '\n\n' + lexique + '\nmer : x\nsrc(o1).out(o0)\n' }),
    { ...i, motifs: i.motifs + '\n\nmotif mer : x\nsrc(o1).out(o0)\n', lexique, annonce: NOTES })
  assert.deepEqual(lire(3, { fiches, lexique: i.lexique }), { ...i, annonce: NOTES })
  assert.deepEqual(lire(4, { code: 'a\n// geste\nb', gestes: 'geste pluie : b\nosc().out()\n\ngeste mer : x\ngeste (1)\n', lexique: i.lexique }),
    { ...i, code: 'a\n// motif\nb', motifs: i.motifs + '\n\nmotif mer : x\ngeste (1)\n', annonce: '' })
  const retire = lire(5, { code: 'osc(vers(0, 1, 2)).out()', motifs: i.motifs, lexique: 'osc : vagues\nvers, en 2 secondes : x\nson : y\n' })
  assert.match(retire.motifs, /\n\nmotif vers\(/)
  assert.equal(retire.lexique, i.lexique)
  assert.match(retire.annonce, /^vers\(\) :/)
  assert.throws(() => lire(3, { fiches }), /incomplet/)
  assert.throws(() => lire(4, { fiches, lexique }), /incomplet/)
  assert.throws(() => lire(5, { gestes: '', lexique }), /incomplet/)
  assert.throws(() => lireInstrument('non'), /pas un instrument/)
  assert.throws(() => lireInstrument('null'), /pas un instrument/)
  assert.throws(() => lireInstrument(JSON.stringify({ format: 'glurdy-instrument', version: 99 })), /plus récente/)
  assert.throws(() => lireInstrument(JSON.stringify({ format: 'glurdy-instrument', version: 1, code: 3 })), /incomplet/)
})

test('la session contient ses cinq fichiers', () => {
  const zip = unzipSync(ecrireSession({ debut: 'd', instrument: 'a', instrumentFinal: 'b', poeme: 'é', journal: [{ ms: 1 }] }))
  assert.deepEqual(Object.keys(zip).sort(), ['instrument-depart.glurdy', 'instrument-fin.glurdy', 'journal.json', 'poeme.txt', 'session.json'])
  assert.equal(strFromU8(zip['poeme.txt']), 'é')
  assert.equal(JSON.parse(strFromU8(zip['session.json'])).version, 5)
})

test('le lexique de départ dit chaque fonction', () => {
  const { entrees, erreurs } = lireLexique(lexique)
  assert.deepEqual(erreurs, [])
  assert.deepEqual([...new Set(entrees.map(e => e.nom))].sort(), Object.keys(bornes).sort())
  assert.match(consigne([], true, entrees), /\npixelate : oubli, ruine/)
})

test('un autre lexique remplace celui de départ', () => {
  const { entrees, erreurs } = lireLexique('lexique à moi\npixelate : neige\ninconnue : x')
  assert.equal(erreurs.length, 1)
  assert.deepEqual(entrees, [{ nom: 'pixelate', precision: '', sens: 'neige' }])
  assert(!consigne([], true, entrees).includes('oubli'))
  assert.deepEqual(separer('mer : x\nosc().out()\n'), { fiches: 'mer : x\nosc().out()\n', lexique: '' })
})

test('Atelier trouve le motif sous le curseur et montre chaque fonction du lexique', () => {
  const texte = 'motif mer : note\nosc().out()\n\nmotif houle(h 0..2, v -1..1) : x\nosc(h).out(o0)\n'
  assert.equal(motifA(texte, 1), 'mer()')
  assert.equal(motifA(texte, 5), 'houle(1, 0)')
  assert.equal(motifA('', 1), '')
  const lignes = lexique.split('\n').filter(l => l.includes(' : '))
  for (const ligne of lignes) verifier(montrer(ligne))
  assert.equal(montrer('lexique du temps'), '')
})
