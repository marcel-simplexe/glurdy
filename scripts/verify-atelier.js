// Contrôle d’atelier.html, puis de son instrument ouvert dans recital.html.
import { readFileSync, writeFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { chromium } from 'playwright-core'
import assert from 'node:assert/strict'
import { lexique, montrer } from '../src/recital/lexique.js'
import { OPTIONS, attendre, coller, ajouterImages } from './verify-recital.js'

export async function verifierAtelier(built, root, executablePath) {
  const browser = await chromium.launch({ executablePath, args: OPTIONS })
  const erreurs = []
  const ouvrir = async nom => {
    const file = root + '/' + nom + ' pour atelier.html'
    writeFileSync(file, built[nom])
    const page = await browser.newPage({ viewport: { width: 640, height: 360 } })
    page.setDefaultTimeout(8000)
    page.on('pageerror', e => erreurs.push(e.message))
    page.on('console', m => { if (m.type() === 'error') erreurs.push(m.text()) })
    page.on('request', r => { if (/^(https?|wss?):/.test(r.url())) erreurs.push(r.url()) })
    await page.goto(pathToFileURL(file).href)
    return page
  }
  try {
    const page = await ouvrir('atelier')
    assert.equal(await page.locator('#nom').textContent(), 'glurdy/atelier')
    await attendre(page, c => c.some(v => v > 20))
    const texte = m => page.locator('#' + m + ' .cm-content')
    const voix = page.locator('#voix')

    // Scène de départ
    await coller(page, 'solid(0, 0, 1).out(o1)\nsrc(o1).out(o0)')
    await page.click('#jouer')
    await attendre(page, c => c[2] > 200 && c[0] < 30)

    // Motifs : on joue celui du curseur ; l’un attend, un autre est fautif sans gêner
    await page.keyboard.press('Escape')
    await coller(page, 'motif rouge : tout brûle\nawait new Promise(r => setTimeout(r, 20))\nsolid(1, 0, 0).out(o0)\n\nmotif casse : x\nosc((\n\nmotif moitie(sur 1..4) : Une valeur.\nreturn () => sur / 2\n\nmotif verdir(force 0..2) : L’herbe pousse.\nsolid(0, moitie(2 * force), 0).out(o0)')
    await page.keyboard.press('Control+Enter')
    await attendre(page, c => c[1] > 200 && c[0] < 30)
    await page.keyboard.press('Control+Home')
    await page.keyboard.press('Control+Enter')
    await attendre(page, c => c[0] > 200 && c[1] < 30)

    // Lexique : chaque ligne se montre sans erreur
    await page.keyboard.press('Escape')
    await page.keyboard.press('Control+Home')
    let montrees = 0
    for (const ligne of lexique.trimEnd().split('\n')) {
      const motif = montrer(ligne)
      if (motif) {
        await page.keyboard.press('Control+Enter')
        await page.waitForFunction(attendu => {
          const voix = document.querySelector('#voix')
          return voix.className === 'erreur' || voix.textContent === attendu
        }, motif)
        assert.equal(await voix.textContent(), motif)
        montrees++
      }
      // La fin de ligne, puis un pas : « flèche bas » suivrait les lignes repliées.
      for (const touche of ['End', 'End', 'ArrowRight']) await page.keyboard.press(touche)
    }
    assert(montrees >= 51, 'fonctions montrées : ' + montrees)

    // Des images : ajoutées, essayées à la place de la scène, l’une retirée. Jouer la scène la ramène.
    await page.click('[data-mode=scene-depart]')
    await ajouterImages(page, { rouge: '#f00', verte: '#0f0' })
    await page.locator('#vignettes').getByText('verte').click()
    await page.click('[data-mode=scene-depart]')
    await page.keyboard.press('Control+End')
    await coller(page, 'solid(0, 0, 1).out(o1)\nsrc(o1).out(o0)')
    await page.keyboard.press('Control+Shift+Enter')
    await attendre(page, c => c[2] > 200 && c[1] < 30)
    await page.locator('#vignettes').getByText('verte').click()
    await attendre(page, c => c[1] > 200 && c[2] < 30)
    await page.getByRole('button', { name: 'retirer verte' }).click()
    await attendre(page, c => c[2] > 200 && c[1] < 30)
    await page.locator('#vignettes').getByText('ok').click()
    await page.click('[data-mode=lexique]')

    // Une faute se signale, l’enregistrement reste possible
    await coller(page, 'pixelate : neige\ninconnue : x')
    await page.keyboard.press('Escape')
    assert.match(await voix.textContent(), /inconnue/)
    await page.click('[data-mode=lexique]')
    await coller(page, 'pixelate : neige')
    const [fichier] = await Promise.all([page.waitForEvent('download'), page.click('#enregistrer')])
    const chemin = await fichier.path()
    const instrument = JSON.parse(readFileSync(chemin, 'utf8'))
    assert.equal(instrument.version, 7)
    assert.deepEqual(instrument.images.map(i => i.nom), ['rouge'])
    assert.match(instrument.images[0].donnees, /^data:image\/webp;base64,/)
    assert.equal(instrument.lexique, 'pixelate : neige')

    // Le même choix de source et le même réglage que dans Récital
    await page.click('#son')
    await page.locator('#voix').getByText('Fake Audio Input 1').click()
    await page.waitForFunction(() => document.querySelector('#son').getAttribute('aria-pressed') === 'true')
    await page.locator('#reglages').getByText('couper').click()

    // Le même instrument dans Récital, puis de retour dans Atelier
    const recital = await ouvrir('recital')
    await attendre(recital, c => c.some(v => v > 20))
    const choisir = async (p, avant) => {
      await avant?.()
      const [choix] = await Promise.all([p.waitForEvent('filechooser'), p.click('#ouvrir')])
      await choix.setFiles(chemin)
      await p.waitForFunction(() => /rien n’est joué/.test(document.querySelector('#voix').textContent))
    }
    await choisir(recital, () => recital.click('#plus'))
    await recital.click('#jouer')
    await attendre(recital, c => c[2] > 200 && c[0] < 30)
    await recital.click('[data-mode=code]')
    await coller(recital, 'rouge()')
    await recital.keyboard.press('Control+Enter')
    await attendre(recital, c => c[0] > 200 && c[2] < 30)
    await page.click('[data-mode=motifs]')
    await coller(page, 'motif autre : x\nosc().out()')
    await choisir(page)
    await page.click('[data-mode=motifs]')
    assert.match(await texte('motifs').textContent(), /tout brûle/)

    assert.deepEqual(erreurs, [])
    console.log('atelier.html : contrôle réussi, instrument joué dans recital.html')
  } finally {
    await browser.close()
  }
}
