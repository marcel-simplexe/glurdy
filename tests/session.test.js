import test from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { inspect } from '../scripts/compile.js'

const read = path => readFileSync(path, 'utf8')

test('131 rubriques et 8 scénarios, libellés et passes', () => {
  const spec = read('docs/Glurdy-Cahier-developpement-v1.8.md')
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
