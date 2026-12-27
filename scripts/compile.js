import { existsSync, readFileSync, readdirSync, lstatSync } from 'node:fs'
import { resolve } from 'node:path'
import { gzipSync } from 'node:zlib'
import { createHash } from 'node:crypto'
import assert from 'node:assert/strict'

// Un dossier de src/ donne un HTML autonome du même nom dans dist/.
// check.js est inséré tel quel. main.js est regroupé avec ses bibliothèques.
export const pages = () => readdirSync('src').sort()

export function sources(page) {
  const dir = 'src/' + page + '/'
  const script = existsSync(dir + 'main.js') ? 'main.js' : 'check.js'
  const lire = name => {
    const text = readFileSync(dir + name, 'utf8').replaceAll('\r\n', '\n')
    assert(text.trim(), dir + name + ' vide')
    return text
  }
  const html = lire('index.html')
  // Une page peut reprendre l’allure d’une autre avec {{style recital}}.
  const style = lire('style.css').replace(/\{\{style (\w+)\}\}/, (_, autre) => readFileSync('src/' + autre + '/style.css', 'utf8').replaceAll('\r\n', '\n'))
  const code = lire(script)
  // Les adresses permises par la politique de sécurité de la page sont les seules admises.
  const politique = html.match(/<meta http-equiv="Content-Security-Policy"[^>]*>/)?.[0]
  assert(politique, 'Politique de sécurité absente : ' + page)
  const controle = [html.replace(politique, ''), style, script === 'check.js' ? code : ''].join('\n')
    .replace(/\{\{(style|script|notices|version)\}\}/g, '')
  assert(!/\b(?:src|href)\s*=|@import|url\s*\(|https?:|\{\{/i.test(controle),
    'Référence externe ou marqueur non résolu')
  return { html, style, code, script, dir }
}

const empreinte = texte => "'sha256-" + createHash('sha256').update(texte).digest('base64') + "'"
const inserable = texte => texte.replaceAll(/<\/script/gi, '<\\/script').replaceAll('<!--', '<\\!--')

async function regrouper({ dir }) {
  const { build } = await import('esbuild')
  const paquets = new Set()
  const options = { bundle: true, minify: true, write: false, metafile: true, logLevel: 'silent',
    absWorkingDir: process.cwd(), legalComments: 'none', loader: { '.woff2': 'binary' }, define: { global: 'window' } }
  const noter = meta => Object.keys(meta.inputs).forEach(input => {
    const nom = input.match(/node_modules\/((?:@[^/]+\/)?[^/]+)\//)?.[1]
    if (nom) paquets.add(nom)
  })
  const scene = await build({ ...options, entryPoints: ['src/recital/scene.js'] })
  noter(scene.metafile)
  const codeScene = inserable(scene.outputFiles[0].text)
  const wasm = resolve('node_modules/@wllama/wllama/esm/wasm/wllama.wasm')
  const main = await build({ ...options, entryPoints: [dir + 'main.js'], plugins: [{
    name: 'glurdy',
    setup(b) {
      const module = (filtre, contenu) => {
        b.onResolve({ filter: filtre }, a => ({ path: a.path, namespace: 'glurdy' }))
        b.onLoad({ filter: filtre, namespace: 'glurdy' }, () => ({ contents: 'export default ' + JSON.stringify(contenu()) }))
      }
      module(/^glurdy:scene$/, () => codeScene)
      module(/^glurdy:version$/, () => JSON.parse(readFileSync('package.json')).version)
      module(/^glurdy:wasm$/, () => gzipSync(readFileSync(wasm), { level: 9 }).toString('base64'))
      // Un worker de type module ne démarre pas depuis un fichier local.
      b.onLoad({ filter: /wllama\/esm\/index\.js$/ }, ({ path }) => {
        const texte = readFileSync(path, 'utf8')
        const avant = 'new Worker(workerURL, { type: "module" })'
        assert.equal(texte.split(avant).length, 2, 'wllama a changé')
        return { contents: texte.replace(avant, 'new Worker(workerURL)') }
      })
    }
  }] })
  noter(main.metafile)
  const notices = [...paquets].sort().map(nom => {
    const base = 'node_modules/' + nom + '/'
    const { version, license } = JSON.parse(readFileSync(base + 'package.json'))
    const fichier = readdirSync(base).find(f => /^licen[cs]e/i.test(f))
    assert(fichier, 'Licence absente : ' + nom)
    return nom + ' ' + version + ' · ' + license + '\n\n' + readFileSync(base + fichier, 'utf8').trim()
  }).join('\n\n———\n\n')
  const script = inserable(main.outputFiles[0].text)
  return { script, notices, empreintes: empreinte(script) + ' ' + empreinte(codeScene) }
}

export async function render(page) {
  const lu = sources(page)
  const { script, notices, empreintes } = lu.script === 'main.js' ? await regrouper(lu) : { script: lu.code, notices: '', empreintes: '' }
  return lu.html
    .replace('{{style}}', () => lu.style)
    .replace('{{notices}}', () => notices.replaceAll('&', '&amp;').replaceAll('<', '&lt;'))
    .replace('{{empreintes}}', () => empreintes)
    .replaceAll('{{version}}', () => JSON.parse(readFileSync('package.json')).version ?? '')
    .replace('{{script}}', () => script)
}

export async function inspect(dir) {
  const names = pages()
  assert(names.length, 'src/ vide')
  assert.deepEqual(readdirSync(dir).sort(), names.map(page => page + '.html').sort())
  const built = {}
  for (const page of names) {
    const file = dir + '/' + page + '.html'
    assert(lstatSync(file).isFile())
    built[page] = readFileSync(file)
    assert(built[page].equals(Buffer.from(await render(page))), file + ' différent des sources')
  }
  return built
}
