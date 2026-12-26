import { build } from 'esbuild'
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

process.chdir(fileURLToPath(new URL('.', import.meta.url)))
const { outputFiles: [bundle], metafile } = await build({ absWorkingDir: process.cwd(), entryPoints: ['app.js'], bundle: true,
  minify: true, write: false, metafile: true, define: { global: 'window' } })
const paquets = new Set(Object.keys(metafile.inputs).map(p => p.match(/^(.*node_modules\/(?:@[^/]+\/)?[^/]+)\//)?.[1]).filter(Boolean))
const notices = [...paquets].sort().map(dir => {
  const { name, version, license } = JSON.parse(readFileSync(dir + '/package.json'))
  const file = readdirSync(dir).find(f => /^licen[cs]e/i.test(f))
  return name + ' ' + version + ' · ' + license + '\n' + (file ? readFileSync(dir + '/' + file, 'utf8') : 'Aucun fichier de licence joint au paquet.')
}).join('\n\n').replaceAll('&', '&amp;').replaceAll('<', '&lt;')
const html = readFileSync('page.html', 'utf8').replace('{{notices}}', () => notices)
  .replace('{{script}}', () => bundle.text.replaceAll(/<\/script/gi, '<\\/script'))
mkdirSync('../../reports', { recursive: true })
writeFileSync('../../reports/essai-gestes.html', html)
console.log('reports/essai-gestes.html', html.length, [...paquets].map(p => p.split('node_modules/').pop()).join(' '))
