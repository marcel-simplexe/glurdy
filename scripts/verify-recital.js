// Contrôle de recital.html dans un vrai navigateur, ouvert comme un fichier local.
// Simulés : le micro (son de test de Chromium), le modèle et son service (serveur local ci-dessous).
import { createServer } from 'node:http'
import { readFileSync, writeFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { unzipSync, strFromU8 } from 'fflate'
import { chromium } from 'playwright-core'
import assert from 'node:assert/strict'

const CLE = 'cle-de-controle-7f3a'
const REPONSES = ['fetch(1).out(o0)', '```js\nsrc(o1).kaleid(5).out(o0)\n```', 'src(o1).rotate(99).out(o0)',
  'src(o1).rotate(a0(2, -1)).out(o0)', 'braise()', 'src(o1).pixelate(8, 8).out(o0)']

export const OPTIONS = ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist',
  '--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream']

// Attend que la couleur au milieu d’une page de 640 × 360 convienne. Le texte, dont la place dépend
// des polices du poste, est rendu transparent pendant la capture : on mesure l’image seule.
export async function attendre(page, attendu) {
  let vu
  for (let i = 0; i < 40; i++) {
    const png = (await page.screenshot({ style: 'main, header, footer { opacity: 0 !important }' })).toString('base64')
    vu = await page.evaluate(async b64 => {
      const image = await createImageBitmap(new Blob([Uint8Array.from(atob(b64), c => c.charCodeAt(0))]))
      const c = new OffscreenCanvas(image.width, image.height).getContext('2d')
      c.drawImage(image, 0, 0)
      return [...c.getImageData(320, 240, 1, 1).data].slice(0, 3)
    }, png)
    if (attendu(vu)) return
    await page.waitForTimeout(100)
  }
  assert.fail('image inattendue ' + vu)
}

// Remplace un texte entier comme le ferait un collage.
// Dépose des images d’une couleur sur la fenêtre, comme depuis un dossier.
export const ajouterImages = (page, couleurs) => page.evaluate(async couleurs => {
  const dataTransfer = new DataTransfer()
  for (const [nom, couleur] of Object.entries(couleurs)) {
    const toile = new OffscreenCanvas(90, 300), c = toile.getContext('2d')
    c.fillStyle = couleur
    c.fillRect(0, 0, 90, 300)
    dataTransfer.items.add(new File([await toile.convertToBlob()], nom + '.png', { type: 'image/png' }))
  }
  document.activeElement.dispatchEvent(new DragEvent('drop', { dataTransfer, bubbles: true, cancelable: true }))
  while (document.querySelectorAll('#vignettes canvas').length < Object.keys(couleurs).length) await new Promise(ok => setTimeout(ok, 50))
}, couleurs)
export async function coller(page, texte) {
  await page.keyboard.press('Control+a')
  await page.evaluate(texte => {
    const clipboardData = new DataTransfer()
    clipboardData.setData('text/plain', texte)
    document.activeElement.dispatchEvent(new ClipboardEvent('paste', { clipboardData, bubbles: true, cancelable: true }))
  }, texte)
}

export async function verifierRecital(html, root, executablePath) {
  const recues = []
  const service = createServer((q, r) => {
    r.setHeader('access-control-allow-origin', '*')
    r.setHeader('access-control-allow-headers', 'authorization,content-type')
    if (q.method === 'OPTIONS') return r.end()
    let corps = ''
    q.on('data', d => { corps += d }).on('end', () => {
      recues.push({ url: q.url, cle: q.headers.authorization, corps })
      r.end(JSON.stringify(q.url === '/v1/models' ? { data: [{ id: 'essai' }] }
        : { choices: [{ message: { content: REPONSES[(recues.filter(x => x.corps).length - 1) % REPONSES.length] } }] }))
    })
  })
  await new Promise(ok => service.listen(0, '127.0.0.1', ok))
  const adresse = 'http://127.0.0.1:' + service.address().port + '/v1'
  const file = root + '/recital seul.html'
  writeFileSync(file, html)
  const url = pathToFileURL(file).href
  const browser = await chromium.launch({ executablePath, args: OPTIONS })
  try {
    const page = await browser.newPage({ viewport: { width: 640, height: 360 } })
    page.setDefaultTimeout(8000)
    const erreurs = [], sorties = []
    page.on('pageerror', e => erreurs.push(e.message))
    page.on('console', m => { if (m.type() === 'error') erreurs.push(m.text()) })
    page.on('request', r => { if (/^(https?|wss?):/.test(r.url())) sorties.push(r.url()) })
    const voix = page.locator('#voix')
    const dit = motif => page.waitForFunction(m => new RegExp(m).test(document.querySelector('#voix').textContent), motif)
    const joue = async (code, touches = 'Control+Shift+Enter') => {
      await page.click('[data-mode=code]')
      await coller(page, code)
      assert.equal((await page.locator('#code .cm-line').allTextContents()).join('\n'), code, 'saisie')
      await page.keyboard.press(touches)
    }
    const scene = () => page.frames()[1]
    const joueLigne = code => joue(code, 'Control+Enter')

    await page.route('https://exemple.test/**', r => r.request().url().endsWith('/lib.js')
      ? r.fulfill({ contentType: 'text/javascript', body: 'window.lib = 0.5' }) : r.abort())

    // Ouverture hors réseau, sur l’instrument standard
    await page.goto(url)
    await page.waitForFunction(() => document.querySelector('iframe') && document.querySelector('#vers .cm-content'))
    const image = attendu => attendre(page, attendu)
    await image(c => c.some(v => v > 20))
    assert.match(await page.title(), /^glurdy\/récital \d/)

    // Sans souffleur, un vers reste un vers
    const propositions = page.locator('.proposition')
    await page.keyboard.type('Le verre dans la nuit')
    await page.keyboard.press('Enter')
    await dit('souffleur est nécessaire')
    assert.equal(await propositions.count(), 0)

    // Un motif d’Atelier se joue par son nom
    await joue('braise()')
    await scene().waitForFunction(() => typeof window.braise === 'function')
    assert.notEqual(await voix.getAttribute('class'), 'erreur')
    await joue('solid(0, 1, 0).out(o0)')
    await image(c => c[1] > 200 && c[0] < 30 && c[2] < 30)

    // Code libre : une erreur se voit et laisse l’image, un motif qui ne compile pas aussi
    await joue('osc(')
    await dit('SyntaxError|Unexpected')
    await joue('src(o1).sum(1).out(o0)')
    await dit('ne compile pas')
    await image(c => c[1] > 200 && c[0] < 30)
    await joue('await new Promise(r => setTimeout(r, 50))\nsolid(0, 0, 1).out(o0)')
    await image(c => c[2] > 200 && c[1] < 30)
    // La scène ne voit pas Récital, et Récital n’évalue plus de texte
    assert.match(await scene().evaluate(() => { try { return String(parent.document.title) } catch (e) { return e.name } }), /SecurityError/)
    await joue('window.preuve = 1')
    await page.waitForTimeout(100)
    assert.equal(await scene().evaluate(() => window.preuve), 1)
    assert.equal(await page.evaluate(() => window.preuve), undefined)

    // Bibliothèque de l’artiste, réussie puis absente
    await joue('await loadScript("https://exemple.test/lib.js")\nsolid(lib * 2, lib * 2, 0).out(o0)')
    await image(c => c[0] > 200 && c[1] > 200 && c[2] < 30)
    await joue('await loadScript("https://exemple.test/absente.js")')
    await dit('introuvable')
    assert.deepEqual(sorties.splice(0), ['https://exemple.test/lib.js', 'https://exemple.test/absente.js'])

    // Ce qu’un cadre isolé retire à Hydra, et que Récital lui rend : caméra et écran (simulés), capture, enregistrement
    const capte = source => scene().waitForFunction(nom => {
      const video = window[nom].src
      if (!video?.videoWidth) return false
      const c = new OffscreenCanvas(8, 8).getContext('2d')
      c.drawImage(video, 0, 0, 8, 8)
      return c.getImageData(0, 0, 8, 8).data.some((v, i) => i % 4 < 3 && v > 40)
    }, source)
    await joue('s0.initCam()\nsrc(s0).out(o0)')
    await capte('s0')
    await joue('s1.initScreen()\nsrc(s1).out(o0)')
    await scene().waitForFunction(() => window.s1.src?.videoWidth > 0)
    const [cliche] = await Promise.all([page.waitForEvent('download'), joue('hush()\nscreencap()')])
    assert.match(cliche.suggestedFilename(), /^hydra-.*png$/)
    await joue('vidRecorder.start()')
    await scene().waitForFunction(() => vidRecorder.recordedBlobs?.length > 1)
    const [film] = await Promise.all([page.waitForEvent('download'), joue('vidRecorder.stop()')])
    assert.match(film.suggestedFilename(), /^hydra-.*webm$/)
    assert(await scene().evaluate(() => typeof hydraSynth.setResolution === 'function'))

    // Le code entend le clavier du motif, jamais le poème ni la clé
    await joue('window.touches = []\naddEventListener("keydown", e => touches.push(e.key))')
    await scene().waitForFunction(() => window.touches)
    await page.keyboard.press('k')
    await scene().waitForFunction(() => window.touches.includes('k'))
    await page.click('[data-mode=vers]')
    await page.keyboard.type('zyx')
    await page.evaluate(() => { document.querySelector('#ligne').hidden = false; document.querySelector('#ligne').focus() })
    await page.keyboard.type('wvu')
    await page.evaluate(() => { document.querySelector('#ligne').value = ''; document.querySelector('#ligne').hidden = true })
    await page.waitForTimeout(100)
    assert(!(await scene().evaluate(() => window.touches)).some(t => 'zyxwvu'.includes(t)), 'le poème ou la clé atteint la scène')
    await page.click('[data-mode=vers]')
    for (let i = 0; i < 3; i++) await page.keyboard.press('Backspace')

    // Son simulé, prendre et rendre
    await joue('src(o1).rotate(a0(3)).out(o0)')
    const valeur = page.locator('.liaison')
    await page.waitForTimeout(300)
    assert.equal(await valeur.count(), 0, 'pastille sans source de son')
    const entend = () => page.waitForFunction(() => parseFloat(document.querySelector('.liaison')?.getAttribute('aria-valuenow')) > 0.2)
    const source = async (nom, attendu) => {
      await page.click('#son')
      await voix.getByText(nom).click()
      await dit(attendu)
      await entend()
    }
    await source('Fake Audio Input 2', 'à l’écoute : Fake Audio Input 2')
    // Le réglage de la source : sans sensibilité, plus rien ne bouge ; « ok » le cache, « son » le rouvre
    const reglages = page.locator('#reglages'), sensibilite = page.getByRole('slider', { name: 'sensibilité' })
    await sensibilite.focus()
    for (let i = 0; i < 13; i++) await page.keyboard.press('ArrowLeft')
    assert.equal(await sensibilite.getAttribute('aria-valuenow'), '0.00')
    await page.waitForTimeout(200)
    assert.equal(await page.evaluate(async () => {
      let max = 0
      for (let i = 0; i < 60; i++) {
        await new Promise(requestAnimationFrame)
        max = Math.max(max, parseFloat(document.querySelector('.liaison').getAttribute('aria-valuenow')))
      }
      return max
    }), 0)
    for (let i = 0; i < 13; i++) await page.keyboard.press('ArrowRight')
    await entend()
    await reglages.getByText('ok').click()
    assert(!await reglages.isVisible())
    await page.click('#son')
    await reglages.getByText('couper').click()
    assert(!await reglages.isVisible())
    assert.equal(await page.getAttribute('#son', 'aria-pressed'), 'false')
    // Le son partagé (simulé) : l’image du partage est coupée ; quand la source s’arrête, Récital le dit
    await page.evaluate(() => {
      const m = navigator.mediaDevices, vrai = m.getDisplayMedia.bind(m)
      m.getDisplayMedia = async o => { const f = await vrai(o); window.partage = f.getTracks(); return f }
    })
    await source('onglet', 'à l’écoute')
    assert.deepEqual(await page.evaluate(() => window.partage.map(p => p.kind + ' ' + p.readyState).sort()), ['audio live', 'video ended'])
    await page.evaluate(() => window.partage.find(p => p.kind === 'audio').dispatchEvent(new Event('ended')))
    await dit('s’est arrêtée')
    assert.equal(await page.getAttribute('#son', 'aria-pressed'), 'false')
    await source('Fake Audio Input 1', 'à l’écoute')
    const boite = await valeur.boundingBox()
    await page.mouse.move(boite.x + 20, boite.y + 10)
    await page.mouse.down()
    await page.mouse.move(boite.x + 120, boite.y + 10, { steps: 3 })
    await page.mouse.up()
    const prise = await valeur.getAttribute('aria-valuenow')
    await page.waitForTimeout(700)
    assert.equal(await valeur.getAttribute('aria-valuenow'), prise)
    assert.equal(await valeur.getAttribute('class'), 'liaison prise')
    await valeur.getByText('rendre').click()
    await page.waitForFunction(p => {
      const l = document.querySelector('.liaison')
      return !l.classList.contains('prise') && l.getAttribute('aria-valuenow') !== p
    }, prise)
    await reglages.getByText('couper').click()

    // Code affiché : le motif joué se lit dans l’image, s’inscrit dans le code, puis s’efface ; éteint, tout disparaît
    const blanc = nom => scene().evaluate(nom => {
      const c = window[nom].src, d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data
      let n = 0
      for (let i = 3; i < d.length; i += 4) if (d[i] > 200) n++
      return n
    }, nom)
    await page.click('#affiche')
    await dit('le public lira')
    await joueLigne('solid(0, 0.2, 0).out(o0)')
    await page.waitForFunction(() => /vu = time; solid\(0, 0\.2, 0\)  \.layer\(src\(s2\)/.test(document.querySelector('#code').textContent))
    assert(await blanc('s2') > 100)
    assert(await scene().evaluate(() => document.fonts.check('20px "Share Tech Mono"') && [...document.fonts].length === 1))
    const clairs = async () => page.evaluate(async b64 => {
      const image = await createImageBitmap(new Blob([Uint8Array.from(atob(b64), c => c.charCodeAt(0))]))
      const c = new OffscreenCanvas(image.width, image.height).getContext('2d')
      c.drawImage(image, 0, 0)
      const { data } = c.getImageData(0, 300, 640, 60)
      let n = 0
      for (let i = 0; i < data.length; i += 4) if (data[i] > 60) n++
      return n
    }, (await page.screenshot({ style: 'main, header, footer, #nom { opacity: 0 !important }' })).toString('base64'))
    const lisible = async oui => {
      for (let i = 0; i < 150; i++) { if (oui(await clairs())) return; await page.waitForTimeout(100) }
      assert.fail('le code dans l’image : ' + await clairs() + ' points clairs')
    }
    await lisible(n => n > 50)
    await lisible(n => n === 0) // au bout de sa durée, sans rien faire
    await page.keyboard.press('Alt+Enter')
    await lisible(n => n > 50)
    assert.equal((await page.locator('#code').textContent()).match(/vu = time/g).length, 1, 'texte posé deux fois')
    await page.click('#affiche')
    await lisible(n => n === 0)
    assert.equal(await blanc('s2'), 0)

    // Projection : la même image, sans le texte
    const [fenetre] = await Promise.all([page.waitForEvent('popup'), page.click('#projection')])
    await fenetre.waitForFunction(() => document.querySelector('canvas')?.width === 640)
    assert.equal(await fenetre.evaluate(() => document.body.innerText.trim()), '')
    await page.bringToFront()
    await page.click('#projection')
    assert.deepEqual(sorties, [], 'aucune requête sans moteur')

    // Service distant : annoncé, clé masquée, sorties vérifiées
    await page.click('#modele')
    await voix.getByText('service distant').click()
    await page.locator('#ligne').fill(adresse)
    await page.keyboard.press('Enter')
    await page.waitForFunction(() => document.querySelector('#ligne').type === 'password')
    await page.locator('#ligne').fill(CLE)
    await page.keyboard.press('Enter')
    await voix.getByText('essai').click()
    await dit('prêt|partent')
    await page.click('[data-mode=vers]')
    await page.keyboard.press('Control+End')
    await page.keyboard.type('Brouillon jamais soumis')
    await page.keyboard.press('Shift+Enter')
    await page.keyboard.type('Une braise')
    await page.keyboard.press('Enter')
    await page.waitForFunction(() => document.querySelectorAll('.proposition').length === 4)
    const demandes = recues.filter(r => r.corps)
    assert.equal(demandes.length, 6)
    assert.equal(demandes[0].cle, 'Bearer ' + CLE)
    const [regle, demande] = JSON.parse(demandes[0].corps).messages.map(m => m.content)
    assert(demande.includes('Une braise') && !/Brouillon|verre/.test(demande) && !regle.includes('Brouillon'))
    assert(regle.includes('oubli, ruine'), 'lexique absent de la demande')
    assert(regle.includes('braise() : Le rouge monte du sombre.'), 'motifs absents de la demande')
    assert(!regle.includes('1.6, 6'), 'le code d’un motif est parti')
    const textes = await propositions.allTextContents()
    assert(!textes.some(x => /fetch|99/.test(x)), 'proposition refusée affichée')

    // Rien ne part seul, l’artiste choisit, corrige puis joue
    await page.keyboard.press('Control+ArrowDown')
    assert.match(await page.locator('.choisie').textContent(), /rotate\(a0/)
    await propositions.nth(2).locator('.cm-content').click()
    await coller(page, 'solid(0, 0, 1).out(o0)')
    await page.waitForTimeout(200)
    await image(c => !(c[2] > 200 && c[0] < 30 && c[1] < 30))
    await page.keyboard.press('Control+Enter')
    await image(c => c[2] > 200 && c[0] < 30 && c[1] < 30)
    await page.keyboard.press('Escape')
    assert.match(await page.locator('#code .cm-content').textContent(), /\/\/ motifsolid\(0, 0, 1\)/)
    await page.click('[data-mode=vers]')

    // Le vers entre dans l’image seulement si on le demande, projection comprise, et en sort au motif suivant
    const blancs = async () => page.evaluate(async b64 => {
      const image = await createImageBitmap(new Blob([Uint8Array.from(atob(b64), c => c.charCodeAt(0))]))
      const c = new OffscreenCanvas(image.width, image.height).getContext('2d')
      c.drawImage(image, 0, 0)
      const { data } = c.getImageData(100, 100, 440, 160)
      let n = 0
      for (let i = 0; i < data.length; i += 4) if (data[i] > 200) n++
      return n
    }, (await page.screenshot({ style: 'main, header, footer { opacity: 0 !important }' })).toString('base64'))
    const jusqua = async oui => {
      for (let i = 0; i < 40; i++) { if (oui(await blancs())) return; await page.waitForTimeout(100) }
      assert.fail('le vers dans l’image : ' + await blancs() + ' points blancs')
    }
    assert.equal(await blancs(), 0)
    await page.keyboard.press('Control+Shift+Enter')
    await jusqua(n => n > 300)
    assert.match(await page.locator('#code .cm-content').textContent(), /vu = time; solid\(0, 0, 1\)  \.layer\(src\(s3\)\.color\(.*vu \+ 2\.5 - time.*\)  \.out\(o0\)/)
    await propositions.nth(2).getByText('jouer', { exact: true }).click()
    await jusqua(n => n === 0)
    await propositions.nth(2).getByText('jouer avec le vers').click()
    await jusqua(n => n > 300)

    // Le vers seul s’efface aussi de lui-même
    for (let i = 0; i < 120 && await blancs(); i++) await page.waitForTimeout(100)
    assert.equal(await blancs(), 0, 'le vers reste au-delà de sa durée')

    // Code affiché : « jouer » suffit à montrer le vers, la proposition et la correction
    await page.click('#affiche')
    await propositions.nth(2).getByText('jouer', { exact: true }).click()
    await jusqua(n => n > 300)
    assert.match(await page.locator('#code .cm-content').textContent(), /vu = time; solid\(0, 0, 1\)  \.layer\(src\(s2\)\.color\(1, 1, 1, 0\.45\)\.layer\(src\(s3\)\)/)
    const lignesPosees = await scene().evaluate(() => {
      const { width, height } = s2.src, d = s2.src.getContext('2d').getImageData(0, 0, width, height).data
      let n = 0, dedans = false
      for (let y = 0; y < height; y++) {
        const plein = d.subarray(y * width * 4, (y + 1) * width * 4).some((v, i) => i % 4 === 3 && v > 100)
        if (plein && !dedans) n++
        dedans = plein
      }
      return n
    })
    await page.keyboard.press('Control+Shift+H')
    assert.equal(await page.evaluate(() => getComputedStyle(document.querySelector('.choisie button')).visibility), 'hidden')
    await page.keyboard.press('Control+Shift+H')
    assert(lignesPosees >= 2, 'la proposition et le code joué')
    await page.click('#affiche')
    await jusqua(n => n === 0)
    await propositions.nth(2).getByText('jouer avec le vers').click()
    await jusqua(n => n > 300)

    // « modifier » ouvre la proposition dans motif sans la jouer ; un motif nommé y montre son code
    await page.click('[data-mode=vers]')
    await propositions.nth(2).locator('.cm-content').click()
    await coller(page, 'braise()')
    await page.keyboard.press('Alt+Enter')
    await dit('rien n’est joué')
    assert.match(await page.locator('#code.vu .cm-content').textContent(), /\/\/ motifsrc\(o1\)\.saturate\(0\)/)
    await page.waitForTimeout(300)
    await jusqua(n => n === 0)
    await image(c => c[2] > 200 && c[0] < 30 && c[1] < 30) // la proposition n’a pas été jouée
    await page.keyboard.type('solid(0, 1, 0).out(o0) // ')
    await page.keyboard.press('Control+Enter')
    await image(c => c[1] > 200 && c[2] < 30)
    assert.notEqual(await voix.getAttribute('class'), 'erreur')
    await page.click('[data-mode=vers]')

    // Trois boutons sous un vers, fichiers sans clé, réouverture sans jouer
    assert.deepEqual(await propositions.nth(2).locator('button').allTextContents(), ['jouer', 'jouer avec le vers', 'modifier'])
    // L’instrument ne sort de Récital que dans la trace
    const trace = async () => {
      await page.click('#plus')
      const [session] = await Promise.all([page.waitForEvent('download'), page.click('#session')])
      return unzipSync(readFileSync(await session.path()))
    }
    assert.deepEqual(await page.locator('#suite button').allTextContents(), ['ouvrir', 'garder la trace', 'aide'])
    const zip = await trace()
    const texteInstrument = strFromU8(zip['instrument-fin.glurdy'])
    assert(JSON.parse(texteInstrument).motifs.includes('motif braise'))
    const instrument = root + '/fin.glurdy'
    writeFileSync(instrument, texteInstrument)
    const tout = Object.values(zip).map(f => strFromU8(f)).join('\n')
    assert(!tout.includes(CLE), 'clé dans un fichier')
    const quoi = new Set(JSON.parse(strFromU8(zip['journal.json'])).map(e => e.quoi))
    for (const q of ['vers', 'proposition', 'jouer', 'prendre', 'rendre', 'refus', 'modifier', 'code affiché']) assert(quoi.has(q), 'journal sans ' + q)
    await joue('solid(1, 0, 0).out(o0)')
    await image(c => c[0] > 200 && c[1] < 30)
    await page.click('#plus')
    const [choix] = await Promise.all([page.waitForEvent('filechooser'), page.click('#ouvrir')])
    await choix.setFiles(instrument)
    await dit('rien n’est joué')
    await image(c => c[0] > 200 && c[1] < 30)

    // Le lexique voyage dans l’instrument sans se montrer ; celui d’un instrument de version 2 est conservé
    assert(JSON.parse(texteInstrument).lexique.includes('oubli, ruine'))
    const ancien = root + '/ancien.glurdy'
    writeFileSync(ancien, JSON.stringify({ format: 'glurdy-instrument', version: 2, code: 'solid(0, 1, 0).rotate(vers(0, 1, 5)).out(o0)',
      fiches: 'mer : v2\nosc().out()\n\nlexique à moi\npixelate : neige ancienne\n', moteur: 'aucun' }))
    await page.click('#plus')
    const [choixAncien] = await Promise.all([page.waitForEvent('filechooser'), page.click('#ouvrir')])
    await choixAncien.setFiles(ancien)
    await dit('converti')
    const converti = JSON.parse(strFromU8((await trace())['instrument-fin.glurdy']))
    assert(converti.lexique.includes('neige ancienne') && converti.motifs.includes('motif mer : v2\nosc().out()'))

    // vers() a quitté Glurdy ; un ancien instrument la garde comme son propre motif, et joue
    assert(!await scene().evaluate(() => 'son' in window))
    assert(converti.motifs.includes('motif vers('))
    await page.click('[data-mode=code]')
    await page.click('#jouer')
    await image(c => c[1] > 200 && c[0] < 30)
    assert.notEqual(await voix.getAttribute('class'), 'erreur')

    // Une image ajoutée en plein jeu, puis cliquée, ne se montre qu’une fois son code joué. Le motif reste.
    await page.click('#images')
    assert.match(await page.locator('#vignettes').textContent(), /déposer des images/)
    await joue('solid(1, 0, 0).out(o1)')
    await joue('src(o1).out(o0)')
    await image(c => c[0] > 200 && c[1] < 30)
    await ajouterImages(page, { verte: '#0f0', bleue: '#00f' })
    await page.locator('#vignettes').getByText('verte').click()
    assert.match(await page.locator('#code').textContent(), /s0\.initImage\("verte"\)src\(s0\)\.scale\(1\.16\)\.modulate\(noise\(2, 0\.12\), a0\(0\.05, 0\.03\)\)\.out\(o1\)/)
    await page.waitForTimeout(300)
    await image(c => c[0] > 200 && c[1] < 30)
    assert.match(await page.locator('#voix').textContent(), /rien n’est joué/)
    await page.keyboard.press('Alt+Enter')
    await image(c => c[1] > 200 && c[0] < 30)
    assert.equal(await page.locator('#voix').textContent(), '')
    await joue('src(o1).invert().out(o0)')
    await image(c => c[0] > 200 && c[1] < 30 && c[2] > 200)
    await page.keyboard.press('Alt+Digit2')
    await page.keyboard.press('Alt+Enter')
    await image(c => c[0] > 200 && c[1] > 200 && c[2] < 30)
    await joue('solid(0, 0, 0).out(o1)')
    await image(c => c[0] > 200 && c[1] > 200 && c[2] > 200)
    const fin = await trace()
    assert.match(await voix.textContent(), /le poème, le code et 2 images, en clair/)
    assert.deepEqual(JSON.parse(strFromU8(fin['instrument-fin.glurdy'])).images.map(i => i.nom), ['verte', 'bleue'])
    assert.deepEqual(JSON.parse(strFromU8(fin['instrument-depart.glurdy'])).images, [])
    await page.locator('#vignettes').getByText('ok').click()

    // Panne : le jeu continue
    await new Promise(ok => { service.closeAllConnections(); service.close(ok) })
    await page.click('[data-mode=vers]')
    await page.keyboard.press('Control+End')
    await page.keyboard.type('Encore la mer')
    await page.keyboard.press('Enter')
    await dit('Le jeu continue')
    assert.equal(await propositions.count(), 0)

    assert.deepEqual(erreurs.filter(e => !/ERR_CONNECTION_REFUSED|ERR_FAILED/.test(e)), [])
    assert(sorties.every(s => s.startsWith(adresse)), sorties.join(' '))
    console.log('recital.html : contrôle réussi, avec micro et modèle simulés')
  } finally {
    await browser.close()
    service.closeAllConnections()
    service.close()
  }
}
