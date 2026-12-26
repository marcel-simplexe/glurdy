import { readFileSync, readdirSync, lstatSync } from 'node:fs'
import assert from 'node:assert/strict'

// Un dossier de src/ donne un HTML autonome du même nom dans dist/.
export const pages = () => readdirSync('src').sort()

export function render(page) {
  function source(name) {
    const file = 'src/' + page + '/' + name
    const text = readFileSync(file, 'utf8').replaceAll('\r\n', '\n')
    assert(text.trim(), file + ' vide')
    return text
  }
  const html = source('index.html')
    .replace('{{style}}', () => source('style.css'))
    .replace('{{script}}', () => source('check.js'))
  assert(!/\b(?:src|href)\s*=|@import|url\s*\(|https?:|\{\{/i.test(html),
    'Référence externe ou marqueur non résolu')
  return html
}

export function inspect(dir) {
  const names = pages()
  assert(names.length, 'src/ vide')
  assert.deepEqual(readdirSync(dir).sort(), names.map(page => page + '.html').sort())
  return Object.fromEntries(names.map(page => {
    const file = dir + '/' + page + '.html'
    assert(lstatSync(file).isFile())
    const bytes = readFileSync(file)
    assert(bytes.equals(Buffer.from(render(page))), file + ' différent des sources')
    return [page, bytes]
  }))
}
