import test from 'node:test'
import assert from 'node:assert/strict'
import { bornes } from '../src/recital/bornes.js'
import { lireMotifs, donneImage, rendreRetires } from '../src/recital/motifs.js'
import { scene, repos, motifs } from '../src/recital/standard.js'

// Rejoue un code sans image et relève les appels.
function appels(code) {
  const vus = []
  const chaine = new Proxy({}, { get: (_, nom) => (...args) => { vus.push([nom, args]); return chaine } })
  const noms = Object.keys(bornes)
  const portee = Object.fromEntries(noms.map(nom => [nom, (...args) => chaine[nom](...args)]))
  Object.assign(portee, { o0: chaine, o1: chaine })
  const tableaux = code.replace(/\]\.fast\([\d.]+\)\.smooth\(\)/g, ']')
  new Function(...Object.keys(portee), tableaux)(...Object.values(portee))
  return vus
}

test('la scène et les motifs proposés respectent les bornes proposées', () => {
  for (const code of [scene, repos, ...motifs.map(f => f.code)]) {
    for (const [nom, args] of appels(code)) {
      if (nom === 'out') continue
      assert.ok(Object.hasOwn(bornes, nom), nom)
      const { entree, args: limites } = bornes[nom]
      const valeurs = entree ? args.slice(1) : args
      assert.ok(valeurs.length <= limites.length, code)
      valeurs.forEach((valeur, i) => {
        for (const v of [valeur].flat()) assert.ok(v >= limites[i].min && v <= limites[i].max, nom + ' ' + v)
      })
    }
  }
})

test('un ancien instrument garde vers() et son() comme ses propres motifs', () => {
  const { noms, motifs: texte } = rendreRetires('osc(vers(1, 3, 4)).out()', 'motif nu : b\nosc(son(0)).out()\n')
  assert.deepEqual(noms, ['vers', 'son'])
  const lu = lireMotifs(texte)
  assert.deepEqual(lu.erreurs, [])
  assert.deepEqual(lu.motifs.map(m => [m.nom, donneImage(m)]), [['nu', true], ['vers', false], ['son', false]])
  const [, vers, son] = lu.motifs.map(m => new Function('a', ...m.parametres.map(p => p.nom), m.corps))
  const f = vers(null, 1, 3, 4)
  assert.deepEqual([100, 102, 104, 200].map(time => f({ time })), [1, 2, 3, 3])
  assert.deepEqual([son({ fft: [0.5] }, 0)(), son({ fft: [9] }, 0, 1, 3)(), son({ fft: [0] }, 0, 1, 3)()], [0.5, 3, 1])
  assert.deepEqual(rendreRetires('noter.vers(1); reson(2)', 'x').noms, [])
})
