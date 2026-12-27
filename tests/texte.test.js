import test from 'node:test'
import assert from 'node:assert/strict'
import { dureeLecture, avecVers, avecCode, aLire, confronter, ecrireImage } from '../src/recital/texte.js'
import { pourSouffleur } from '../src/recital/motifs.js'
import { motifs } from '../src/recital/standard.js'

const connus = [...motifs.map(m => ({ nom: m.nom, parametres: [], corps: m.code })),
  { nom: 'houle', parametres: [{ nom: 'h', min: 0, max: 2 }], corps: 'src(o1).scale(h).out()' },
  { nom: 'boucle', parametres: [], corps: 'boucle()' }]
// Dans les attendus, ‹vers› tient lieu du morceau qui pose le vers, avec sa durée.
const VERS = '\n  .layer(src(s3).color(1, 1, 1, () => Math.max(0, Math.min((time - vu) * 2, 1, vu + 2.5 - time))))\n  '
const donne = (code, attendu) => assert.equal(avecVers(code, connus, 'la mer'), attendu.replace('‹vers›', VERS))

test('le vers entre après l’image de départ, avant les transformations', () => {
  donne('src(o1).kaleid(3).out(o0)', 'vu = time; src(o1)‹vers›.kaleid(3).out(o0)')
  donne('osc(3).out(o2)\nshape(3).add(osc(5)).out()', 'osc(3).out(o2)\nvu = time; shape(3)‹vers›.add(osc(5)).out()')
  donne('// src(o1).out(o0)\nosc("(").out(o0)', '// src(o1).out(o0)\nvu = time; osc("(")‹vers›.out(o0)')
})

test('un motif appelé par son nom laisse voir son code', () => {
  for (const m of motifs) assert.match(avecVers(m.nom + '()', connus, 'la mer'), /^vu = time; src\(o1\)\n  \.layer\(src\(s3\)\.color/, m.nom)
  donne('houle(1.5)', 'vu = time; ((h) => {\nsrc(o1)‹vers›.scale(h).out()\n})(1.5)')
})

test('sans image vers o0, le vers n’entre pas', () => {
  for (const code of ['osc(3).out(o2)', 'osc(', 'boucle()', 'render(o1)', '']) donne(code, '')
})

test('la durée d’affichage suit la longueur du vers', () => {
  assert.equal(dureeLecture('mer'), 2.5)
  assert.equal(dureeLecture('un cœur bat sous la neige'), 3)
  assert.equal(dureeLecture('x'.repeat(60)), 5.5)
  assert.match(avecCode('osc().out()', connus, 'x'.repeat(60)), /vu \+ 5\.5 - time/)
  assert.match(avecVers('osc().out()', connus, 'x'.repeat(60)), /vu \+ 5\.5 - time/)
  assert.match(avecCode('osc(' + '1'.repeat(400) + ').out()', connus), /vu \+ 10 - time/)
})

test('code affiché : le code et le vers entrent dans l’image, et la composition de l’artiste est gardée', () => {
  const pose = avecCode('src(o1)\n  .kaleid(3).out(o0)', connus, 'la mer')
  assert.match(pose, /^vu = time; src\(o1\)\n  \.layer\(src\(s2\)\.color\(1, 1, 1, 0\.45\)\.layer\(src\(s3\)\)\.color\(1, 1, 1, \(\) => .*\)\)\n  \.kaleid\(3\)\.out\(o0\)$/)
  assert.equal(avecCode(pose, connus, 'la mer'), pose)
  const compose = 'src(o1).mask(src(s3)).layer(src(s2).color(1, 1, 1, 0.2)).out(o0)'
  assert.equal(avecCode(compose, connus, 'la mer'), compose)
  assert(!avecCode('osc().out()', connus).includes('s3'))
  assert.equal(avecCode('osc().out(o1)', connus, 'la mer'), '')
  assert.match(avecCode('houle(1)', connus), /^vu = time; \(\(h\) => \{/)
  assert.match(avecCode('// la\nosc().out(o1)\n\n// motif\nosc(2).out(o0)', connus), /^\/\/ la\nosc\(\)\.out\(o1\)\n\n\/\/ motif\nvu = time; osc\(2\)/)
})

test('le public ne lit que le motif : ni commentaire, ni adresse, ni le morceau qui pose le texte', () => {
  const motif = 'src(o1) // chut\n  .kaleid(3) /* secret */\n  .out(o0)'
  assert.equal(aLire(motif), 'src(o1).kaleid(3).out(o0)')
  assert.equal(aLire(avecCode(motif, connus, 'la mer')), 'src(o1).kaleid(3).out(o0)')
  assert.equal(aLire('await loadScript("https://prive.test/a.js")\nosc().out(o1)\n\n// motif\nosc(2).out(o0)'), 'osc(2).out(o0)')
  assert.equal(aLire('marée()'), 'marée()')
  const vers = avecVers('src(o1).kaleid(3).out(o0)', connus, 'la mer')
  assert.equal(aLire(vers), 'src(o1).kaleid(3).out(o0)')
  assert.equal(avecCode(vers, connus, 'la mer').match(/vu = time/g).length, 1)
})

test('la proposition et le code joué se confrontent, sans rien attribuer à tort au souffleur', () => {
  const lien = { vers: 'la mer', origine: 'src(o1).scale(1.2).out(o0)' }
  assert.deepEqual(confronter('src(o1).scale(1.2).out(o0)', connus, lien), { vers: 'la mer', lignes: [['souffleur', 'src(o1).scale(1.2).out(o0)']] })
  assert.deepEqual(confronter('src(o1).scale(a0(1, 1)).out(o0)', connus, lien).lignes, [['souffleur', 'src(o1).scale(1.2).out(o0)'], ['joué', 'src(o1).scale(a0(1, 1)).out(o0)']])
  assert.deepEqual(confronter('osc(3).out(o0)', connus, lien), { vers: '', lignes: [['', 'osc(3).out(o0)']] })
  assert.equal(confronter('osc(3).out(o0)', connus, { ...lien, direct: true }).lignes.length, 2)
  assert.deepEqual(confronter('osc(3).out(o0)', connus, null).vers, '')
  const nomme = connus.find(m => m.nom === 'braise')
  assert.equal(confronter(nomme.corps, connus, { vers: 'v', origine: 'braise()' }).lignes.length, 1)
})

test('le code d’une image se place avant le motif et remplace le précédent', () => {
  const un = ecrireImage('osc().out(o1)\n\n// motif\nnuit()\n', 'port').texte
  assert.equal(un, 'osc().out(o1)\n\n// image\ns0.initImage("port")\nsrc(s0).scale(1.16).modulate(noise(2, 0.12), a0(0.05, 0.03)).out(o1)\n\n// motif\nnuit()\n')
  const deux = ecrireImage(un, 'la "mer"')
  assert.equal(deux.texte, un.replace('"port"', '"la \\"mer\\""'))
  assert.equal(deux.texte.slice(0, deux.place).split('\n').at(-1), 'src(s0).scale(1.16).modulate(noise(2, 0.12), a0(0.05, 0.03)).out(o1)')
  assert.equal(ecrireImage('a\n', 'x').texte, 'a\n\n// image\ns0.initImage("x")\nsrc(s0).scale(1.16).modulate(noise(2, 0.12), a0(0.05, 0.03)).out(o1)\n')
  assert.equal(ecrireImage(ecrireImage('a\n', 'x').texte, 'x').texte, ecrireImage('a\n', 'x').texte)
  assert.equal(ecrireImage('', 'x').texte, '// image\ns0.initImage("x")\nsrc(s0).scale(1.16).modulate(noise(2, 0.12), a0(0.05, 0.03)).out(o1)\n')
})

test('un motif qui charge une image n’est pas confié au souffleur', () => {
  assert(pourSouffleur({ corps: 'osc().out(o0)' }))
  assert(!pourSouffleur({ corps: 's0.initImage("port")\nsrc(s0).out(o1)' }))
})
