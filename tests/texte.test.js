import test from 'node:test'
import assert from 'node:assert/strict'
import { avecVers } from '../src/recital/texte.js'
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
