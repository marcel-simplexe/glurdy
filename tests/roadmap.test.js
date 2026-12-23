import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'

const read = file => readFileSync(file, 'utf8')
const plan = read('docs/SESSIONS.md')
const history = read('docs/CORRESPONDANCE.md')
const ids = counts => counts.flatMap((count, i) =>
  Array.from({length: count}, (_, j) => '0' + (i + 1) + '.' + (j + 1)))
const active = ids([10, 9, 6, 8, 9, 8, 7])
const titles = [...plan.matchAll(/^### (0\d\.\d+) · (.+)$/gm)]
const ordered = ['00', ...active]

test('57 fiches, sept essais de conception et arbitrage après 01.3', () => {
  assert.deepEqual(titles.map(m => m[1]), active)
  assert.equal(titles.find(m => m[1] === '02.1')[2], 'Couvrir le langage Hydra')
  assert.match(plan, /Arbitrage obligatoire à la sortie de 01\.3/)
  const passes = plan.split(/^## 0\d · /m).slice(1)
  assert.equal(passes.length, 7)
  passes.forEach((pass, i) => {
    assert.match(pass, /\*\*Essai de conception\.\*\*/)
    assert.match(pass, /\*\*Sortie\*\*/)
    const count = pass.match(/^### 0\d\.\d+ · /gm).length
    assert.ok(read('ROADMAP.md').includes('0'+(i+1)+'.1–0'+(i+1)+'.'+count))
  })
  for (const id of plan.match(/\b0\d\.\d+\b/g)) assert.ok(active.includes(id), id)
})

test('les plans historiques de 21 et 54 sessions renvoient au plan actif', () => {
  const initial = [...history.matchAll(/^\| (0\d\.\d+) \| [^|]+ \| ([^|]+) \|$/gm)]
  assert.deepEqual(initial.map(m => m[1]), ids([6,3,2,2,3,3,2]))
  for (const [, , links] of initial) {
    for (const range of links.split(', ')) {
      const [start, end = start] = range.split('–')
      assert.ok(active.includes(start) && active.indexOf(start) <= active.indexOf(end), range)
    }
  }
  const study = [...history.matchAll(/^\| (0\d\.\d+) · [^|]+ \| ([^|]+) \|$/gm)]
  assert.deepEqual(study.map(m => m[1]), ids([9,8,6,8,9,8,6]))
  assert.deepEqual(study.flatMap(m => m[2].split(' / ')),
    titles.map(m => m[1] + ' · ' + m[2]))
})

test('139 engagements avec cinq étapes ordonnées et une preuve attendue', () => {
  const rows = read('docs/MATRICE.md').split('\n').filter(l => /^\| [A-Z]+\d/.test(l))
  const spec = read('docs/Glurdy-Cahier-fonctionnel-v1.9.md')
  const expected = [...spec.matchAll(/^#{3,4} ([A-Z]+[\d.]+) — (.+)$/gm)]
  assert.equal(rows.length, 139)
  assert.deepEqual(rows.map(line => {
    const [label, ...cells] = line.split('|').slice(1,-1).map(s => s.trim())
    assert.equal(cells.length, 6)
    assert.ok(cells.pop())
    let previous = 0
    for (const id of cells) {
      const index = ordered.indexOf(id)
      assert.ok(index >= previous, label + ' → ' + id)
      previous = index
    }
    assert.match(cells.at(-1), /^07\.[67]$/)
    return label.replace(/ \([1-9](,[1-9])*\)$/, '')
  }).sort(), expected.map(m => m[1] + ' · ' + m[2].trim()).sort())
})

test('liens locaux des documents de reprise, du plan et du suivi', () => {
  for (const file of ['README','REPRISE','AGENTS','DIALOGUE','DECISIONS','DEVELOPPEMENT',
    'ROADMAP','EXIGENCES','docs/SESSIONS','docs/MATRICE','docs/CORRESPONDANCE']) {
    for (const [, url] of read(file + '.md').matchAll(/\]\(([^)]+)\)/g)) {
      if (/^https?:/.test(url)) continue
      const [target, anchor] = url.split('#')
      const body = read(join(dirname(file), target))
      if (anchor) assert.ok([...body.matchAll(/^#+ (.+)$/gm)].some(m =>
        m[1].toLowerCase().replaceAll(' ', '-') === anchor), url)
    }
  }
})
