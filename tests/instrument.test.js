import test from 'node:test'
import assert from 'node:assert/strict'
import { bornes, duree } from '../essais/instrument/bornes.js'
import { vers } from '../essais/instrument/duree.js'
import { scene, repos, fiches } from '../essais/instrument/standard.js'

// Rejoue un code sans image et relève les appels.
function appels(code) {
  const vus = []
  const chaine = new Proxy({}, { get: (_, nom) => (...args) => { vus.push([nom, args]); return chaine } })
  const noms = Object.keys(bornes)
  const portee = Object.fromEntries(noms.map(nom => [nom, (...args) => chaine[nom](...args)]))
  Object.assign(portee, { o0: chaine, o1: chaine, vers: (...plage) => ({ plage }) })
  new Function(...Object.keys(portee), code)(...Object.values(portee))
  return vus
}

test('la scène et les fiches proposées respectent les bornes proposées', () => {
  for (const code of [scene, repos, ...fiches.map(f => f.code)]) {
    for (const [nom, args] of appels(code)) {
      if (nom === 'out') continue
      assert.ok(Object.hasOwn(bornes, nom), nom)
      const { entree, args: limites } = bornes[nom]
      const valeurs = entree ? args.slice(1) : args
      assert.ok(valeurs.length <= limites.length, code)
      valeurs.forEach((valeur, i) => {
        const [a, b, secondes = duree.min] = valeur.plage ?? [valeur, valeur]
        for (const v of [a, b]) assert.ok(v >= limites[i].min && v <= limites[i].max, nom + ' ' + v)
        assert.ok(secondes >= duree.min && secondes <= duree.max, nom)
      })
    }
  }
})

test('vers part de la première image jouée, tient l’arrivée et refuse une saisie incomplète', () => {
  const f = vers(1, 3, 4)
  assert.deepEqual([100, 102, 104, 200].map(time => f({ time })), [1, 2, 3, 3])
  assert.equal(vers(0, 4, 4, true)({ time: 0 }), 0)
  for (const args of [[0.4, 8], [0, 1, 0], [0, NaN, 2]]) assert.throws(() => vers(...args))
})
