import test from 'node:test'
import assert from 'node:assert/strict'
import { regler } from '../src/recital/son.js'

const neutre = { sensibilité: 1, silence: 0, douceur: 0 }
const son = Array.from({ length: 24 }, (_, i) => i < 6 ? 1 : 0.5) // 6 dans les graves, 3 dans les autres bandes
const bandes = liste => [0, 1, 2, 3].map(b => Math.round(liste.slice(b * 6, b * 6 + 6).reduce((x, y) => x + y, 0) * 1000) / 1000)

test('au départ, le réglage ne change pas les mesures', () => {
  assert.deepEqual(regler(son, neutre), son)
})
test('la sensibilité multiplie, le silence efface le bruit de fond, bande par bande', () => {
  assert.deepEqual(bandes(regler(son, { ...neutre, sensibilité: 2 })), [12, 6, 6, 6])
  assert.deepEqual(bandes(regler(son, { ...neutre, silence: 4 })), [2, 0, 0, 0])
  assert.deepEqual(bandes(regler(Array(24).fill(0), { ...neutre, silence: 4 })), [0, 0, 0, 0])
})
test('la douceur garde une part de la mesure précédente', () => {
  assert.deepEqual(bandes(regler(son, { ...neutre, douceur: 0.5 }, Array(24).fill(0))), [3, 1.5, 1.5, 1.5])
})
