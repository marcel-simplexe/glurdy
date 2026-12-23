import test from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { inspect } from '../scripts/compile.js'

const read = path => readFileSync(path, 'utf8')
const functional = 'docs/Glurdy-Cahier-fonctionnel-v1.9.md'
const technical = 'docs/Glurdy-Cahier-developpement-v1.8.md'

test('131 rubriques et 8 scénarios, libellés et passes', () => {
  const spec = read(functional)
  const rows = read('EXIGENCES.md').split('\n').filter(line => /^\| [A-Z]+\d/.test(line))
    .map(line => line.split('|').slice(1, 4).map(s => s.trim()))
  const headings = [...spec.matchAll(/^(#### |### (?=G\d))(\S+) — (.+)$/gm)]
  assert.equal((spec.match(/^#### /gm) || []).length, 131)
  assert.equal(headings.length, 139)
  assert.equal(new Set(rows.map(([id]) => id)).size, 139)
  assert.deepEqual(rows.map(([id, title]) => [id, title]).sort(),
    headings.map(([, , id, title]) => [id, title.trim()]).sort())
  for (const [id,, pass] of rows) assert.match(pass, /^(00|[1-7])$/, id)
  for (let i = 1; i <= 8; i++) {
    assert(rows.some(([id]) => id === 'G0' + i))
    if (i <= 7) assert(rows.some(([id]) => id === 'C08.' + i))
  }
})

function fixture(t) {
  const cwd = mkdtempSync(tmpdir() + '/glurdy-test-')
  t.after(() => rmSync(cwd, { recursive: true, force: true }))
  return cwd
}

test('la préparation et la compilation refusent une source manquante', t => {
  const cwd = fixture(t)
  for (const name of ['src', 'scripts', 'package.json', '.node-version']) {
    cpSync(name, cwd + '/' + name, { recursive: true })
  }
  rmSync(cwd + '/src/style.css')
  for (const cmd of ['prepare', 'build']) {
    const result = spawnSync('./scripts/' + cmd, { cwd, encoding: 'utf8' })
    assert.equal(result.status, 1)
    assert.match(result.stderr, /ENOENT.*src\/style.css/)
  }
})

test('distribution exacte, refus des altérations et des fichiers en trop', t => {
  const dir = fixture(t)
  const html = inspect('dist')
  writeFileSync(dir + '/glurdy.html', 'incomplet')
  assert.throws(() => inspect(dir), /différent/)
  writeFileSync(dir + '/glurdy.html', html)
  writeFileSync(dir + '/extra', '')
  assert.throws(() => inspect(dir), /extra/)
})


test('doctrine, parcours et renvois aux contrôles techniques', () => {
  const spec = read(functional)
  assert.match(spec, /^\*\*Version 1\.9 ·/m)
  assert.deepEqual([...spec.matchAll(/^\*\*(DOCT-\d+) · /gm)].map(m => m[1]),
    Array.from({ length: 9 }, (_, i) => 'DOCT-0' + (i + 1)))
  const routes = spec.split('### 6.2. ')[1].split('### 6.3. ')[0]
  assert.equal(routes.match(/^\| (Un |Une |Deux )/gm)?.length, 5)
  for (const doc of [spec, read(technical)]) {
    assert.deepEqual([...doc.matchAll(/^#### (DEP\d+) — /gm)].map(m => m[1]),
      ['DEP01', 'DEP02', 'DEP03', 'DEP04'])
  }
  for (const file of ['AGENTS.md', 'REPRISE.md', 'README.md', 'EXIGENCES.md', 'DIALOGUE.md']) {
    assert.ok(read(file).includes('](' + functional + ')'), file)
  }
  for (const file of ['AGENTS.md', 'REPRISE.md']) {
    for (const target of [technical, 'DIALOGUE.md', 'DECISIONS.md']) {
      assert.ok(read(file).includes('](' + target + ')'), file + ' → ' + target)
    }
  }
})

test('traçabilité des cinq arbitrages du 23 décembre 2026', () => {
  const spec = read(functional)
  const decisions = read('DECISIONS.md')
  for (const [heading, id, answer] of [
    ['### 2.1.', 'ARB-001', 'A'], ['#### P01', 'ARB-002', 'A'],
    ['#### V05', 'ARB-003', 'A'], ['#### PJ03', 'ARB-004', 'A'],
    ['#### P05', 'ARB-005', 'B']
  ]) {
    const section = spec.split(heading)[1].split(/^#/m)[0]
    assert.ok(section.includes(id), heading)
    assert.ok(decisions.includes('**' + id + ' : ' + answer + '**'), id)
  }
  assert.ok(spec.split('#### D05')[1].split(/^#/m)[0].includes('ARB-003'))
})

test('refus d’une référence externe dans les sources', t => {
  const cwd = fixture(t)
  for (const name of ['src', 'scripts', 'package.json']) cpSync(name, cwd + '/' + name, {recursive:true})
  writeFileSync(cwd + '/src/style.css', '@import "outside.css"')
  assert.match(spawnSync('./scripts/build', {cwd, encoding:'utf8'}).stderr, /Référence externe/)
})
