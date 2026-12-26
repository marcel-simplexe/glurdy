import test from 'node:test'
import assert from 'node:assert/strict'
import { verifier, grammaire, consigne } from '../src/live/langage.js'
import { motifs } from '../src/live/standard.js'

const houle = [{ nom: 'houle', parametres: [{ nom: 'hauteur', min: 0, max: 2 }], description: 'Soulève.', corps: '' }]

test('les motifs de l’instrument standard et les formes permises passent', () => {
  for (const { code } of motifs) verifier(code)
  verifier('src(o1).rotate(son(0, -1, 1)).out(o0)')
  verifier('osc(10, -.1).modulate(noise(3).rotate(1), 0.2)\n  .out();')
  verifier('src(o1).add(o0, 0.5).out(o0)')
  verifier('houle(1.5)', houle)
})

test('tout ce qui sort de la liste fermée est refusé', () => {
  for (const code of [
    '', 'src(o1)', 'src(o1).out(o1)', 'src(s0).out(o0)', 'src(o1).sum(1).out(o0)',
    'src(o1).rotate(() => time).out(o0)', 'src(o1).rotate(time).out(o0)', 'src(o1).rotate(99).out(o0)',
    'src(o1).rotate(vers(0, 99, 5)).out(o0)', 'src(o1).rotate(vers(0, 1, 900)).out(o0)', 'src(o1).rotate(vers(0, 1)).out(o0)',
    'src(o1).rotate(son(4, 0, 1)).out(o0)', 'src(o1).rotate(son(0, 0, 99)).out(o0)',
    'src(o1).constructor(1).out(o0)', 'src(o1).__proto__(1).out(o0)', 'constructor(1).out(o0)', 'toString().out(o0)',
    'fetch("https://exemple.fr").out(o0)', 'src(o1).out(o0); alert(1)', 'src(o1).out(o0) // suite', 'src(o1)["out"](o0)',
    'setFunction(1)', 'loadScript(1)', 's0.initCam()', 'src(o1).modulate(1).out(o0)', 'src(o1).rotate(1e9).out(o0)',
    'src(o1).rotate(1).noise(3).out(o0)', 'rotate(1).out(o0)', 'a = 1', '`x`', 'src(o1)' + '.rotate(1)'.repeat(20) + '.out(o0)',
    'houle(1)'
  ]) assert.throws(() => verifier(code), Error, code)
  for (const code of ['houle(3)', 'houle()', 'houle(1, 1)', 'houle(alert)', 'houle(1).out(o0)']) assert.throws(() => verifier(code, houle), Error, code)
})

test('la consigne et la grammaire suivent la même liste', () => {
  assert(!consigne().includes('sum('))
  assert(consigne(houle).includes('houle(hauteur 0..2)'))
  const g = grammaire(houle)
  assert(g.includes('"houle("'))
  const regles = new Set(g.split('\n').map(l => l.split(' ::= ')[0]))
  for (const nom of g.replace(/"[^"]*"|\[[^\]]*\]|\{[^}]*\}/g, ' ').match(/[a-z]\w*/g)) assert(regles.has(nom), nom)
})
