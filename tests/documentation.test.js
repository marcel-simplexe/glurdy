import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { dirname, join } from 'node:path'

const read = file => readFileSync(file, 'utf8')
const ignored = /(^|\/)(node_modules|\.git|\.cache|dist|reports|private)(\/|$)/
const docs = (function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const path = join(dir, entry.name)
    if (ignored.test(path)) return []
    return entry.isDirectory() ? walk(path) : path.endsWith('.md') ? [path] : []
  })
})('.')
const archived = docs.filter(file => file.startsWith('archive/'))
const slug = title => title.toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu, '').trim().replaceAll(' ', '-')

test('la racine contient les références actuelles et elles seules', () => {
  assert.deepEqual(docs.filter(file => !file.includes('/')).sort(),
    ['AGENTS.md', 'ARCHITECTURE.md', 'DECISIONS.md', 'README.md', 'VISION.md'])
})

test('liens locaux et ancres de tous les documents, archives comprises', () => {
  for (const file of docs) {
    for (const [, url] of read(file).matchAll(/\]\(([^)\s]+)\)/g)) {
      if (/^https?:/.test(url)) continue
      const [target, anchor] = url.split('#')
      const path = target ? join(dirname(file), target) : file
      assert.ok(existsSync(path), file + ' → ' + url)
      if (anchor) assert.ok([...read(path).matchAll(/^#+ (.+)$/gm)]
        .some(m => slug(m[1]) === decodeURIComponent(anchor)), file + ' → ' + url)
    }
  }
})

test('chaque archive annonce qu’elle ne fait plus foi', () => {
  assert.ok(archived.length > 1)
  for (const file of archived) assert.match(read(file).slice(0, 200), /ne f(?:ait|ont) plus foi/, file)
})

test('la licence est le texte de l’AGPL version 3', () => {
  const text = read('LICENSE')
  assert.match(text, /GNU AFFERO GENERAL PUBLIC LICENSE\s+Version 3, 19 November 2007/)
  assert.match(text, /13\. Remote Network Interaction/)
  assert.match(text, /END OF TERMS AND CONDITIONS/)
  assert.equal(JSON.parse(read('package.json')).license, 'AGPL-3.0-or-later')
})
