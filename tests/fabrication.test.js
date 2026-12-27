import test from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { cpSync, mkdtempSync, readdirSync, rmSync, symlinkSync, writeFileSync } from 'node:fs'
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
  symlinkSync(process.cwd() + '/node_modules', cwd + '/node_modules')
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
  assert.deepEqual(readdirSync(cwd + '/dist'), ['atelier.html', 'autre.html', 'recital.html', 'temoin.html'])
  rmSync(cwd + '/dist', { recursive: true })
  rmSync(cwd + '/src/temoin/check.js')
  assert.equal(run('build', cwd).status, 1)
  assert(!readdirSync(cwd).includes('dist'))
})

test('distribution exacte, refus des altérations et des fichiers en trop', async t => {
  const dir = fixture(t)
  const built = await inspect('dist')
  for (const [page, html] of Object.entries(built)) writeFileSync(dir + '/' + page + '.html', html)
  await inspect(dir)
  writeFileSync(dir + '/temoin.html', 'incomplet')
  await assert.rejects(inspect(dir), /différent/)
  writeFileSync(dir + '/temoin.html', built.temoin)
  writeFileSync(dir + '/extra', '')
  await assert.rejects(inspect(dir), /extra/)
})

test('recital.html embarque ses bibliothèques, leurs notices et une politique par empreintes', async () => {
  const recital = (await inspect('dist')).recital.toString()
  for (const nom of ['hydra-synth 1.4.0', 'meyda', '@wllama/wllama', '@codemirror/view', 'fflate', '@fontsource/share-tech-mono 6.0.0 · OFL-1.1']) assert(recital.includes(nom), nom)
  const politique = recital.match(/Content-Security-Policy" content="([^"]*)/)[1]
  const scripts = politique.match(/script-src ([^;]*)/)[1]
  assert.equal(scripts.match(/'sha256-/g).length, 2)
  assert(!scripts.includes('unsafe-inline'))
  assert(!recital.includes('{{'))
})
