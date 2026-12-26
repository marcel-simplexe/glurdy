import test from 'node:test'
import assert from 'node:assert/strict'
import { avecVers, ecrireImage } from '../src/recital/texte.js'
import { pourSouffleur } from '../src/recital/motifs.js'
import { motifs } from '../src/recital/standard.js'

const connus = [...motifs.map(m => ({ nom: m.nom, parametres: [], corps: m.code })),
  { nom: 'houle', parametres: [{ nom: 'h', min: 0, max: 2 }], corps: 'src(o1).scale(h).out()' },
  { nom: 'boucle', parametres: [], corps: 'boucle()' }]
const donne = (code, attendu) => assert.equal(avecVers(code, connus), attendu)

test('le vers entre après l’image de départ, avant les transformations', () => {
  donne('src(o1).kaleid(3).out(o0)', 'src(o1).layer(src(s3)).kaleid(3).out(o0)')
  donne('osc(3).out(o2)\nshape(3).add(osc(5)).out()', 'osc(3).out(o2)\nshape(3).layer(src(s3)).add(osc(5)).out()')
  donne('// src(o1).out(o0)\nosc("(").out(o0)', '// src(o1).out(o0)\nosc("(").layer(src(s3)).out(o0)')
})

test('un motif appelé par son nom laisse voir son code', () => {
  for (const m of motifs) assert.match(avecVers(m.nom + '()', connus), /^src\(o1\)\.layer\(src\(s3\)\)/, m.nom)
  donne('houle(1.5)', '((h) => {\nsrc(o1).layer(src(s3)).scale(h).out()\n})(1.5)')
})

test('sans image vers o0, le vers n’entre pas', () => {
  for (const code of ['osc(3).out(o2)', 'osc(', 'boucle()', 'render(o1)', '']) donne(code, '')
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
