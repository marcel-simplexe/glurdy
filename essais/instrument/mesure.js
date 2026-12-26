// Ouvre la page hors ligne, joue les gestes et essaie chaque fonction à ses bornes.
import { chromium } from 'playwright-core'
import binary from '@sparticuz/chromium'
import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'

const url = pathToFileURL(resolve(import.meta.dirname, '../../reports/essai-gestes.html')).href
const browser = await chromium.launch({ executablePath: await binary.executablePath(),
  args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] })
async function ouvrir(hash = '', viewport) {
  const page = await browser.newPage({ offline: true, viewport })
  const ennuis = []
  page.on('pageerror', e => ennuis.push(e.message))
  page.on('console', m => { if (m.type() === 'error' || /function does not|ERROR|shader/i.test(m.text())) ennuis.push(m.text()) })
  page.on('request', r => { if (r.url().split('#')[0] !== url) ennuis.push('réseau ' + r.url()) })
  await page.goto(url + hash)
  return { page, ennuis }
}
try {
  const { page, ennuis } = await ouvrir('#mesure')
  const lignes = await page.evaluate(() => {
    const { bornes, appel, jouer, scene, repos, motifs: standard, avancer, pixels } = window.essai
    const stat = () => {
      const p = pixels(); let s = 0, c = 0, n = 0
      for (let i = 0; i < p.length; i += 4) { const v = (p[i] + p[i + 1] + p[i + 2]) / 3; s += v; c += v * v; n++ }
      return { moyenne: Math.round(s / n), contraste: Math.round(Math.sqrt(Math.max(0, c / n - (s / n) ** 2))) }
    }
    const essayer = (nom, code, n = 6) => {
      jouer(scene); jouer(repos); avancer(16); avancer(16)
      try { jouer(code); for (let i = 0; i < n; i++) avancer(100) } catch (e) { return { nom, code, erreur: e.message } }
      return { nom, code, ...stat() }
    }
    const out = []
    for (const [nom, { args }] of Object.entries(bornes)) {
      const milieu = args.map(a => (a.min + a.max) / 2)
      out.push(essayer(nom, appel(nom, milieu)))
      args.forEach((a, i) => { for (const v of [a.min, a.max]) out.push(essayer(nom, appel(nom, milieu.with(i, v)))) })
    }
    const gestes = standard.map(f => essayer(f.nom, f.code, 160))
    // vers : départ exact, milieu, arrivée tenue
    window.lu = []
    const t = v => jouer('const f = vers(0, 0.5, 2); osc(10).rotate(p => { const x = f(p); window.lu.push([p.time, x]); return x }).out(o0)')
    t(); for (let i = 0; i < 40; i++) avancer(100)
    return { out, gestes, lu: window.lu }
  })
  const plats = lignes.out.filter(l => l.erreur || l.contraste < 2)
  console.log(Object.keys(Object.groupBy(lignes.out, l => l.nom)).length, 'fonctions,', lignes.out.length, 'réglages, dont', plats.length, 'en erreur ou unis')
  plats.forEach(l => console.log(' ', l.code, l.erreur || l.moyenne))
  console.table(lignes.gestes.map(({ nom, moyenne, contraste, erreur }) => ({ nom, moyenne, contraste, erreur })))
  const { lu } = lignes, debut = lu[0]
  assert.equal(debut[1], 0)
  const milieu = lu.find(([t]) => t - debut[0] >= 1 - 1e-6)
  assert(Math.abs(milieu[1] - 0.25) < 0.001)
  assert(lu.filter(([t]) => t - debut[0] >= 2).every(([, x]) => x === 0.5))
  console.log('vers : départ, milieu et arrivée exacts')
  assert.deepEqual(ennuis, [])
  assert.deepEqual(plats.filter(l => l.erreur), [])
  assert.deepEqual(lignes.gestes.filter(l => l.erreur || l.contraste < 2), [])
  await page.close()

  for (const [nom, viewport] of [['bureau', { width: 1200, height: 1100 }], ['mobile', { width: 390, height: 900 }]]) {
    const { page, ennuis } = await ouvrir('', viewport)
    await page.getByRole('button', { name: 'braise' }).click()
    assert.match(await page.locator('#etat').innerText(), /prêt/)
    await page.getByRole('button', { name: 'Jouer' }).click()
    assert.match(await page.locator('#etat').innerText(), /En jeu/)
    await page.waitForTimeout(3000)
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'débordement')
    await page.screenshot({ path: resolve(import.meta.dirname, '../../reports/gestes-' + nom + '.png'), fullPage: true })
    for (const code of ['src(o1).inconnue().out(o0)', 'src(o1).sum([1, 1, 1, 1]).out(o0)']) {
      await page.locator('#code').fill(code)
      await page.getByRole('button', { name: 'Jouer' }).click()
      assert.match(await page.locator('#etat').innerText(), /pas été joué/)
    }
    assert.deepEqual(ennuis, [])
    await page.close()
  }
  console.log('Page : jeu, erreur et largeur mobile vérifiés, aucune requête')
} finally { await browser.close() }
