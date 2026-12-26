import codeScene from 'glurdy:scene'
import version from 'glurdy:version'
import { scene, repos, fiches as standard } from './standard.js'
import { lexique as lexiqueDepart, lireLexique } from './lexique.js'
import { bornes } from './bornes.js'
import { verifier } from './langage.js'
import { lireFiches, ecrireFiches, trouver } from './fiches.js'
import { ecrireInstrument, lireInstrument, ecrireSession } from './fichiers.js'
import { ouvrirSon } from './son.js'
import * as moteurs from './moteurs.js'
import { editeurPoeme, editeurCode, editeurFiches, editeurGeste, texteDe, remplacer } from './ecriture.js'

const $ = id => document.getElementById(id)
const PROPOSITIONS = 4, ESSAIS = 7, TAILLE_MAX = 20 * 1024 * 1024
const MARQUE = '// geste'

// ——— Voix : la seule ligne par laquelle Live parle
let silence
function dire(texte, { erreur = false, choix = [], reste = false } = {}) {
  clearTimeout(silence)
  const voix = $('voix')
  voix.className = erreur ? 'erreur' : ''
  voix.replaceChildren(texte, ...choix.map(([mot, action]) => bouton(mot, action)))
  if (texte && !reste && !choix.length) silence = setTimeout(() => dire(''), erreur ? 12000 : 5000)
}
function bouton(mot, action) {
  const b = document.createElement('button')
  b.textContent = mot
  b.onclick = action
  return b
}
// Une question à la fois, sur une ligne. Échap abandonne.
function demander(question, { secret = false, valeur = '' } = {}) {
  dire(question, { reste: true })
  const ligne = $('ligne')
  ligne.onblur?.()
  ligne.type = secret ? 'password' : 'text'
  ligne.value = valeur
  ligne.setAttribute('aria-label', question)
  ligne.hidden = false
  ligne.focus()
  return new Promise(ok => {
    const finir = v => {
      ligne.onkeydown = ligne.onblur = null
      ligne.value = ''
      ligne.hidden = true
      dire('')
      ok(v)
    }
    ligne.onkeydown = e => {
      e.stopPropagation()
      if (e.key === 'Enter') finir(ligne.value.trim())
      else if (e.key === 'Escape') finir(null)
    }
    ligne.onblur = () => finir(null)
  })
}

// ——— Journal
const debut = new Date().toISOString(), depart = performance.now()
const journal = []
let garde = 0
const noter = (quoi, details = {}) => journal.push({ ms: Math.round(performance.now() - depart), quoi, ...details })
addEventListener('beforeunload', e => { if (journal.length > garde) e.preventDefault() })

// ——— Scène isolée
const canal = new MessageChannel()
const cadre = document.createElement('iframe')
cadre.title = 'Scène'
cadre.tabIndex = -1
cadre.setAttribute('sandbox', 'allow-scripts')
cadre.allow = 'camera *; display-capture *; autoplay *'
cadre.srcdoc = '<!doctype html><meta charset="utf-8"><style>html,body{margin:0;height:100%;overflow:hidden;background:#000}canvas{width:100%;height:100%;display:block}</style><canvas></canvas><script>' + codeScene + '</' + 'script>'
cadre.onload = () => {
  cadre.onload = null
  cadre.contentWindow.postMessage('scene', '*', [canal.port2])
  // La scène a hérité de la politique large. Live n’en a plus besoin pour lui-même.
  const stricte = document.createElement('meta')
  stricte.httpEquiv = 'Content-Security-Policy'
  stricte.content = "script-src 'wasm-unsafe-eval' blob:; img-src 'none'; media-src 'none'"
  document.head.append(stricte)
}
$('scene').append(cadre)
const attentes = new Map()
let numero = 0
const envoyer = (t, reste) => canal.port1.postMessage({ t, ...reste })
canal.port1.onmessage = ({ data }) => {
  if (data.t === 'pret') jouer(scene + '\n' + repos, { origine: 'ouverture' })
  else if (data.t === 'resultat') { attentes.get(data.id)?.(data); attentes.delete(data.id) }
  else if (data.t === 'erreur') { dire(String(data.message), { erreur: true }); noter('erreur', { message: String(data.message) }) }
  else if (data.t === 'liaisons') montrerLiaisons(data.liste)
  else if (data.t === 'image') projeterImage(data.bitmap)
}
addEventListener('pointermove', e => {
  document.body.classList.remove('ecrit')
  envoyer('souris', { x: e.clientX, y: e.clientY, boutons: e.buttons })
})

async function jouer(code, { origine, vers, ajuste }) {
  if (!code.trim()) return false
  const id = ++numero
  const { fonctions } = lireFiches(texteDe(fiches))
  const retour = new Promise(ok => attentes.set(id, ok))
  envoyer('jouer', { id, code, fonctions })
  const { ok, erreur } = await retour
  noter('jouer', { origine, vers, modifiee: ajuste, code, reussi: ok, erreur })
  if (!ok) dire(erreur, { erreur: true })
  else if ($('voix').className === 'erreur') dire('')
  if (ok) {
    document.querySelector('main').animate([{ filter: 'invert(1)' }, { filter: 'none' }], { duration: 180 })
  }
  return ok
}

// ——— Écriture
const ecrit = () => document.body.classList.add('ecrit')
const code = editeurCode($('code'), scene + '\n\n' + MARQUE + '\n' + repos + '\n', {
  ligne: c => { jouer(c, { origine: 'code' }) },
  bloc: c => { jouer(c, { origine: 'code' }) },
  tout: () => { jouer(texteDe(code), { origine: 'code' }) },
  change: ecrit
})
const fiches = editeurFiches($('fiches'), ecrireFiches(standard), ecrit)
let lexique = lexiqueDepart // écrit dans Studio, jamais montré ici
const sens = () => lireLexique(lexique).entrees
const poeme = editeurPoeme($('vibe'), { soumettre, jouer: jouerChoisie, choisir, change: ecrit })
let mode
function passer(vers) {
  if (mode === 'fiches' && vers !== 'fiches') {
    const { erreurs } = lireFiches(texteDe(fiches))
    if (erreurs.length) dire(erreurs[0], { erreur: true })
  }
  mode = vers
  for (const m of ['vibe', 'code', 'fiches']) $(m).classList.toggle('vu', m === vers)
  document.querySelectorAll('[data-mode]').forEach(b => b.setAttribute('aria-current', b.dataset.mode === vers))
  const vue = { vibe: poeme.vue, code, fiches }[vers]
  vue.requestMeasure()
  vue.focus()
}
document.querySelectorAll('[data-mode]').forEach(b => { b.onclick = () => { deplier(false); passer(b.dataset.mode) } })
$('jouer').onclick = () => mode === 'vibe' ? jouerChoisie() : mode === 'code' ? jouer(texteDe(code), { origine: 'code' }) : passer('vibe')
addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    e.preventDefault()
    if (!$('page').hidden) return fermerPage()
    if (!$('suite').hidden) return deplier(false)
    passer(mode === 'vibe' ? 'code' : 'vibe')
  } else if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'h') {
    e.preventDefault()
    document.body.classList.toggle('nu')
  }
}, true)

// Le dernier geste joué se retrouve dans le code, sous sa marque.
function reporter(geste) {
  const texte = texteDe(code)
  const i = texte.lastIndexOf('\n' + MARQUE + '\n')
  const avant = i < 0 ? texte.trimEnd() + '\n\n' : texte.slice(0, i + 1)
  remplacer(code, avant + MARQUE + '\n' + geste.trim() + '\n')
}

// ——— Du vers au geste
let serie = null
function vider() {
  serie?.arret.abort()
  serie?.liste.forEach(p => p.vue.destroy())
  poeme.zone.replaceChildren()
}
async function soumettre(vers) {
  vider()
  const ici = serie = { vers, liste: [], choisie: 0, arret: new AbortController() }
  noter('vers', { vers })
  const lu = lireFiches(texteDe(fiches))
  const reconnues = trouver(vers, lu.fiches)
  reconnues.forEach(f => proposer(ici, f.mot, f.code))
  if (!moteur) {
    if (!reconnues.length) proposer(ici, 'à écrire', repos)
    return
  }
  const messages = moteurs.preparer({ vers, fiches: reconnues, fonctions: lu.fonctions, lexique: sens(), courte: moteur.courte })
  const utilise = moteur
  noter('demande', { moteur: utilise.nom, envoye: messages })
  let recues = 0, refusees = 0
  try {
    for (let essai = 0; essai < ESSAIS && recues < PROPOSITIONS; essai++) {
      dire(utilise.distant ? 'envoyé à ' + utilise.distant + ' : ce vers, ' + reconnues.length + ' fiche(s) et le lexique' : 'le modèle cherche, ' + recues + ' sur ' + PROPOSITIONS, { reste: true })
      const texte = await utilise.ecrire(messages, lu.fonctions, ici.arret.signal)
      if (serie !== ici) return
      try {
        verifier(texte, lu.fonctions)
        if (ici.liste.some(p => p.origine === texte)) { noter('doublon', { code: texte }); continue }
        proposer(ici, 'modèle', texte)
        recues++
      } catch (e) {
        refusees++
        noter('refus', { code: texte, raison: e.message })
      }
    }
    if (!ici.liste.length) proposer(ici, 'à écrire', repos)
    dire(recues ? '' : refusees ? 'aucun geste valable (' + refusees + ' refusés)' : 'le modèle n’a rien trouvé de neuf')
  } catch (e) {
    if (serie !== ici) return
    if (!ici.liste.length) proposer(ici, 'à écrire', repos)
    noter('erreur', { message: e.message })
    dire('modèle : ' + e.message + '. Le jeu continue sans lui.', { erreur: true })
  }
}
function proposer(ici, source, origine) {
  const dom = document.createElement('div')
  dom.className = 'proposition'
  const nom = document.createElement('span')
  nom.className = 'origine'
  nom.textContent = source
  const texte = document.createElement('div')
  dom.append(nom, texte)
  const p = { dom, source, origine }
  p.vue = editeurGeste(texte, origine, { jouer: jouerChoisie, choisir, change: () => { ecrit(); poeme.mesurer() } })
  dom.append(bouton('jouer', jouerChoisie), bouton('garder', () => garderFiche(ici.vers, texteDe(p.vue))))
  dom.addEventListener('focusin', () => selectionner(ici, ici.liste.indexOf(p)))
  dom.addEventListener('mousedown', () => selectionner(ici, ici.liste.indexOf(p)))
  ici.liste.push(p)
  poeme.zone.append(dom)
  selectionner(ici, ici.choisie)
  noter('proposition', { source, code: origine })
  poeme.mesurer()
}
function selectionner(ici, rang) {
  ici.choisie = rang
  ici.liste.forEach((p, i) => p.dom.classList.toggle('choisie', i === rang))
}
function choisir(pas) {
  if (!serie?.liste.length) return
  const dedans = serie.liste.some(p => p.vue.hasFocus)
  selectionner(serie, (serie.choisie + pas + serie.liste.length) % serie.liste.length)
  const { vue, dom } = serie.liste[serie.choisie]
  if (dedans) vue.focus()
  dom.scrollIntoView({ block: 'nearest' })
}
async function jouerChoisie() {
  const p = serie?.liste[serie.choisie]
  if (!p) return dire('écrire un vers, puis Entrée')
  const geste = texteDe(p.vue)
  if (await jouer(geste, { origine: p.source, vers: serie.vers, ajuste: geste !== p.origine })) reporter(geste)
}
function garderFiche(vers, geste) {
  const avant = texteDe(fiches).trimEnd()
  const debutMot = avant.length + (avant ? 2 : 0)
  passer('fiches')
  remplacer(fiches, avant + (avant ? '\n\n' : '') + 'mot : ' + vers + '\n' + geste.trim() + '\n', { anchor: debutMot, head: debutMot + 3 })
  noter('fiche', { vers, code: geste })
  dire('donner un mot à cette fiche')
}

// ——— Son, prendre et rendre
const son = ouvrirSon(mesure => envoyer('son', { mesure }))
$('son').onclick = async () => {
  if (son.actif) son.arreter()
  else {
    try { await son.demarrer() } catch (e) { dire('micro indisponible : ' + e.message, { erreur: true }) }
  }
  $('son').setAttribute('aria-pressed', son.actif)
  noter('son', { actif: son.actif })
}
const affichees = new Map()
const limites = nom => {
  const [f, quoi] = nom.split('.')
  const b = bornes[f]?.args.find(p => p.nom === quoi)
  return b && b.min < b.max ? b : { min: -1, max: 1 }
}
function montrerLiaisons(liste) {
  const vues = new Set(liste.map(l => l.cle))
  for (const [cle, l] of affichees) if (!vues.has(cle)) { l.dom.remove(); affichees.delete(cle) }
  for (const { cle, nom, valeur, prise } of liste) {
    let l = affichees.get(cle)
    if (!l) affichees.set(cle, l = creerLiaison(cle, nom))
    // La scène répond avec un léger retard : ce que fait la main prime.
    if (l.prise && prise || performance.now() - l.touche < 250) continue
    l.valeur = valeur
    l.montrer(valeur, prise)
  }
}
function creerLiaison(cle, nom) {
  const dom = document.createElement('div'), texte = document.createElement('span'), jauge = document.createElement('i')
  dom.className = 'liaison'
  dom.tabIndex = 0
  dom.setAttribute('role', 'slider')
  dom.setAttribute('aria-label', nom)
  const { min, max } = limites(nom)
  dom.setAttribute('aria-valuemin', min)
  dom.setAttribute('aria-valuemax', max)
  const l = { dom, valeur: 0, prise: false, touche: -Infinity }
  const prendre = v => {
    if (!l.prise) noter('prendre', { valeur: nom })
    l.valeur = Math.min(Math.max(v, Math.min(min, l.valeur)), Math.max(max, l.valeur))
    l.touche = performance.now()
    envoyer('prendre', { cle, valeur: l.valeur })
    l.montrer(l.valeur, true)
  }
  const rendre = bouton('rendre', () => { l.touche = performance.now(); envoyer('rendre', { cle }); noter('rendre', { valeur: nom }); l.montrer(l.valeur, false) })
  rendre.addEventListener('pointerdown', e => e.stopPropagation())
  dom.append(texte, rendre, jauge)
  l.montrer = (v, prise) => {
    l.prise = prise
    dom.classList.toggle('prise', prise)
    rendre.hidden = !prise
    texte.textContent = nom + ' ' + v.toFixed(2)
    dom.setAttribute('aria-valuenow', v.toFixed(2))
    jauge.style.transform = 'scaleX(' + Math.min(1, Math.max(0, (v - min) / (max - min))) + ')'
  }
  let origine
  dom.onpointerdown = e => { origine = { x: e.clientX, v: l.valeur }; dom.setPointerCapture(e.pointerId); prendre(l.valeur) }
  dom.onpointermove = e => { if (origine) prendre(origine.v + (e.clientX - origine.x) / 300 * (max - min)) }
  dom.onpointerup = dom.onpointercancel = () => { origine = null }
  dom.onkeydown = e => {
    if (e.target !== dom) return
    const pas = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[e.key]
    if (pas) { e.preventDefault(); prendre(l.valeur + pas * (max - min) / 50) }
    else if (e.key === 'Enter' && l.prise) rendre.click()
  }
  $('liaisons').append(dom)
  return l
}

// ——— Projection : seulement l’image, jamais le texte
let fenetre = null, toile = null
$('projection').onclick = () => {
  if (fenetre && !fenetre.closed) return arreterProjection()
  fenetre = open('', 'glurdy-projection', 'popup,width=960,height=540')
  if (!fenetre) return dire('le navigateur a bloqué la fenêtre de projection', { erreur: true })
  const d = fenetre.document
  d.title = 'glurdy, projection'
  const canvas = d.createElement('canvas')
  Object.assign(d.body.style, { margin: '0', background: '#000', overflow: 'hidden', cursor: 'none' })
  Object.assign(canvas.style, { width: '100vw', height: '100vh', objectFit: 'contain', display: 'block' })
  d.body.replaceChildren(canvas)
  d.body.ondblclick = () => d.fullscreenElement ? d.exitFullscreen() : d.documentElement.requestFullscreen()
  toile = canvas.getContext('bitmaprenderer')
  envoyer('projeter', { actif: true })
  $('projection').setAttribute('aria-pressed', true)
  noter('projection', { active: true })
  dire('glisser la fenêtre sur l’autre écran, puis double-clic pour le plein écran')
}
function arreterProjection() {
  envoyer('projeter', { actif: false })
  fenetre?.close()
  fenetre = toile = null
  $('projection').setAttribute('aria-pressed', false)
  noter('projection', { active: false })
}
function projeterImage(bitmap) {
  if (!toile || fenetre.closed) { bitmap.close(); if (toile) arreterProjection(); return }
  if (toile.canvas.width !== bitmap.width || toile.canvas.height !== bitmap.height) {
    toile.canvas.width = bitmap.width
    toile.canvas.height = bitmap.height
  }
  toile.transferFromImageBitmap(bitmap)
  envoyer('recu')
}
addEventListener('pagehide', () => fenetre?.close())

// ——— Modèle
let moteur = null, sorte = 'aucun'
function adopter(nouveau, quelle) {
  moteur?.fermer()
  moteur = nouveau
  sorte = quelle
  noter('modele', { moteur: nouveau?.nom ?? 'aucun' })
  $('modele').textContent = nouveau?.distant ? 'modèle → ' + nouveau.distant : 'modèle'
}
$('modele').onclick = () => {
  deplier(false)
  dire('modèle : ' + (moteur?.nom ?? 'aucun') + ' ·', { choix: [
    ['aucun', () => { adopter(null, 'aucun'); dire('sans modèle, les fiches répondent') }],
    ['navigateur', choisirNavigateur],
    ['Ollama', () => choisirHttp('machine', 'http://localhost:11434/v1')],
    ['LM Studio', () => choisirHttp('machine', 'http://localhost:1234/v1')],
    ['service distant', () => choisirHttp('distant')]
  ] })
}
let ouverture = false
async function choisirNavigateur() {
  if (ouverture) return
  if (!await moteurs.poidsPresents()) {
    return dire(moteurs.POIDS.nom + ', 1,1 Go, à télécharger une fois depuis Hugging Face ·', { choix: [
      ['télécharger', telecharger], ['non', () => dire('')]] })
  }
  ouverture = true
  try {
    adopter(await moteurs.moteurNavigateur(e => dire(e, { reste: true }), { fonctions: lireFiches(texteDe(fiches)).fonctions, lexique: sens() }), 'navigateur')
    dire('le modèle est prêt')
  } catch (e) {
    dire('modèle du navigateur : ' + e.message, { erreur: true })
  } finally { ouverture = false }
}
async function telecharger() {
  if (ouverture) return
  ouverture = true
  const arret = new AbortController()
  let dernier = -1
  try {
    await moteurs.telechargerPoids(part => {
      const p = Math.floor(part * 100)
      if (p !== dernier) dire('téléchargement ' + (dernier = p) + ' % ·', { choix: [['arrêter', () => arret.abort()]] })
    }, arret.signal)
  } catch (e) {
    ouverture = false
    return dire(arret.signal.aborted ? 'téléchargement arrêté' : 'téléchargement : ' + e.message, { erreur: !arret.signal.aborted })
  }
  ouverture = false
  choisirNavigateur()
}
async function choisirHttp(quelle, connue) {
  let adresse, cle = ''
  try {
    const texte = connue ?? await demander('adresse du service, compatible OpenAI (https://…/v1)', { valeur: 'https://' })
    if (!texte) return
    adresse = moteurs.adresseValide(texte)
  } catch (e) { return dire('adresse refusée : ' + e.message, { erreur: true }) }
  if (!connue) {
    cle = await demander('clé pour ' + adresse.hote + ' (gardée en mémoire, jamais dans un fichier)', { secret: true })
    if (cle === null) return
  }
  let modeles = []
  try {
    dire('recherche des modèles…', { reste: true })
    modeles = await moteurs.listerModeles(adresse.base, cle)
  } catch (e) {
    if (connue) {
      const origine = location.origin === 'null' || location.protocol === 'file:' ? 'null' : location.origin
      return dire(adresse.hote + ' ne répond pas. Le lancer, et lui permettre l’origine « ' + origine + ' »' +
        (connue.includes('11434') ? ' (OLLAMA_ORIGINS=' + origine + ')' : ' (réglage CORS)') + '.', { erreur: true })
    }
  }
  const prendre = nom => {
    adopter(moteurs.moteurHttp(adresse, nom, cle), quelle)
    dire(moteur.distant
      ? 'À chaque Entrée, le vers, les fiches reconnues, le lexique et la liste des fonctions partent vers ' + moteur.distant + '. Rien d’autre du poème.'
      : 'le modèle est prêt, sur cette machine', { reste: !!moteur.distant })
  }
  if (modeles.length && modeles.length <= 12) return dire('quel modèle ? ·', { choix: modeles.map(m => [m, () => prendre(m)]) })
  if (connue && !modeles.length) return dire(adresse.hote + ' n’a aucun modèle', { erreur: true })
  const nom = await demander('nom du modèle chez ' + adresse.hote)
  if (nom) prendre(nom)
}

// ——— Fichiers
const instrument = () => ecrireInstrument({ code: texteDe(code), fiches: texteDe(fiches), lexique, moteur: sorte })
let instrumentDepart = instrument()
function sauver(nom, contenu, type) {
  const url = URL.createObjectURL(new Blob([contenu], { type }))
  const a = document.createElement('a')
  a.href = url
  a.download = nom
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 10000)
}
const date = () => new Date().toISOString().slice(0, 16).replace('T', '-').replace(':', 'h')
$('enregistrer').onclick = () => { deplier(false); sauver('instrument-' + date() + '.glurdy', instrument(), 'application/json') }
$('session').onclick = () => {
  deplier(false)
  sauver('session-' + date() + '.zip', ecrireSession({ debut, instrument: instrumentDepart, instrumentFinal: instrument(), poeme: texteDe(poeme.vue), journal }), 'application/zip')
  garde = journal.length
  dire('la session contient le poème et le code, en clair')
}
async function ouvrir(fichier) {
  try {
    if (fichier.size > TAILLE_MAX) throw Error('fichier trop lourd')
    const lu = lireInstrument(await fichier.text())
    remplacer(code, lu.code)
    remplacer(fiches, lu.fiches)
    lexique = lu.lexique
    instrumentDepart = instrument()
    noter('instrument', { nom: fichier.name })
    passer('code')
    dire('instrument ouvert, rien n’est joué')
  } catch (e) { dire(e.message, { erreur: true }) }
}
$('ouvrir').onclick = () => {
  deplier(false)
  const choix = document.createElement('input')
  choix.type = 'file'
  choix.accept = '.glurdy'
  choix.onchange = () => choix.files[0] && ouvrir(choix.files[0])
  choix.click()
}
addEventListener('dragover', e => { if (e.dataTransfer.types.includes('Files')) e.preventDefault() })
addEventListener('drop', e => {
  if (!e.dataTransfer.files.length) return
  e.preventDefault()
  ouvrir(e.dataTransfer.files[0])
}, true)

// ——— Reste de l’interface
function deplier(oui) { $('suite').hidden = !oui; $('plus').setAttribute('aria-expanded', oui) }
$('plus').onclick = () => deplier($('suite').hidden)
function fermerPage() { $('page').hidden = true; passer(mode) }
$('aide').onclick = () => { deplier(false); $('page').hidden = false; $('page').focus() }
$('page').onclick = fermerPage
passer('vibe')
noter('ouverture', { version })
