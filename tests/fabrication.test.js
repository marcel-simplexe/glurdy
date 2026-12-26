import test from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { cpSync, mkdtempSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { inspect } from '../scripts/compile.js'

function fixture(t) {
  const cwd = mkdtempSync(tmpdir() + '/glurdy-test-')
  t.after(() => rmSync(cwd, { recursive: true, force: true }))
  return cwd
}
function sources(t) {
  const cwd = fixture(t)
  for (const name of ['src', 'scripts', 'package.json', '.node-version']) {
    cpSync(name, cwd + '/' + name, { recursive: true })
  }
  return cwd
}
const run = (cmd, cwd) => spawnSync('./scripts/' + cmd, { cwd, encoding: 'utf8' })

test('la préparation et la compilation refusent une source manquante', t => {
  const cwd = sources(t)
  rmSync(cwd + '/src/temoin/style.css')
  for (const cmd of ['prepare', 'build']) {
    const result = run(cmd, cwd)
    assert.equal(result.status, 1)
    assert.match(result.stderr, /ENOENT.*src\/temoin\/style.css/)
  }
})

test('refus d’une référence externe dans les sources', t => {
  const cwd = sources(t)
  writeFileSync(cwd + '/src/temoin/style.css', '@import "outside.css"')
  assert.match(run('build', cwd).stderr, /Référence externe/)
})

test('un dossier de src donne un HTML, sans sortie partielle en cas d’échec', t => {
  const cwd = sources(t)
  cpSync(cwd + '/src/temoin', cwd + '/src/autre', { recursive: true })
  assert.equal(run('build', cwd).status, 0)
  assert.deepEqual(readdirSync(cwd + '/dist'), ['autre.html', 'temoin.html'])
  rmSync(cwd + '/dist', { recursive: true })
  rmSync(cwd + '/src/temoin/check.js')
  assert.equal(run('build', cwd).status, 1)
  assert(!readdirSync(cwd).includes('dist'))
})

test('distribution exacte, refus des altérations et des fichiers en trop', t => {
  const dir = fixture(t)
  const built = inspect('dist')
  for (const [page, html] of Object.entries(built)) writeFileSync(dir + '/' + page + '.html', html)
  inspect(dir)
  writeFileSync(dir + '/temoin.html', 'incomplet')
  assert.throws(() => inspect(dir), /différent/)
  writeFileSync(dir + '/temoin.html', built.temoin)
  writeFileSync(dir + '/extra', '')
  assert.throws(() => inspect(dir), /extra/)
})
