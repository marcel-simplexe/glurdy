import { readFileSync, readdirSync, lstatSync } from 'node:fs'
import assert from 'node:assert/strict'

export function render() {
  function source(name) {
    const file = 'src/' + name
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
  assert.deepEqual(readdirSync(dir), ['glurdy.html'])
  const file = dir + '/glurdy.html'
  assert(lstatSync(file).isFile())
  const bytes = readFileSync(file)
  assert(bytes.equals(Buffer.from(render())), 'HTML différent des sources')
  return bytes
}
