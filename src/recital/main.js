import version from 'glurdy:version'
import { scene, repos, motifs as standard } from './standard.js'
import { lexique as lexiqueDepart, lireLexique } from './lexique.js'
import { bornes } from './bornes.js'
import { verifier } from './langage.js'
import { lireMotifs, ecrireMotifs, pourSouffleur } from './motifs.js'
import { ecrireInstrument, ecrireSession } from './fichiers.js'
import { avecVers, avecCode, confronter, ecrireImage, deplier as deplierMotif } from './texte.js'
import { ouvrirScene } from './cadre.js'
import { $, dire, bouton, glissiere, ecrit, sauver, date, accueillirFichiers } from './page.js'
import { brancherImages } from './images.js'
import { brancherSon } from './son.js'
import * as moteurs from './moteurs.js'
import { editeurPoeme, editeurCode, editeurMotif, texteDe, remplacer, reecrire } from './ecriture.js'

const PROPOSITIONS = 4, ESSAIS = 7
const MARQUE = '// motif'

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
const { envoyer, jouer: jouerScene } = ouvrirScene($('scene'), {
  pret: () => jouer(scene + '\n' + repos, { origine: 'ouverture' }),
  erreur: ({ message }) => { dire(String(message), { erreur: true }); noter('erreur', { message: String(message) }) },
  liaisons: ({ liste }) => montrerLiaisons(liste),
  image: ({ bitmap }) => projeterImage(bitmap)
})

// `texte` : ce qui se pose dans l’image, donc devant le public. Rien par défaut.
async function jouer(code, { origine, vers, ajuste, texte }) {
  if (!code.trim()) return false
  const { ok, erreur } = await jouerScene(code, motifsLus(), texte)
  noter('jouer', { origine, vers, modifiee: ajuste, texteMontre: !!texte?.vers, codeMontre: !!texte?.lignes, code, reussi: ok, erreur })
  if (!ok) dire(erreur, { erreur: true })
  else if ($('voix').className === 'erreur' || /rien n’est joué/.test($('voix').textContent)) dire('')
  return ok
}

// ——— Code affiché : le public lit le vers et le code joué, pris dans l’image
let affiche = false, lien = null // lien : le vers et la proposition dont vient le motif en cours
$('affiche').onclick = () => {
  affiche = !affiche
  $('affiche').setAttribute('aria-pressed', affiche)
  noter('code affiché', { actif: affiche })
  if (!affiche) envoyer('effacer')
  dire(affiche ? 'le public lira chaque motif joué, avec son vers. Alt + Entrée rejoue le motif' : 'le public ne voit plus que l’image')
}
// Rend le code complété et le texte à poser, ou rien si ce code ne va pas à l’écran.
function afficher(source, lien) {
  if (!affiche) return null
  const connus = motifsLus()
  const texte = confronter(source, connus, lien)
  const complet = avecCode(source, connus, texte.vers)
  if (!complet) return null
  if (/\bs2\s*\.\s*init/.test([texteDe(code), complet].join('\n'))) return { pris: true }
  return { code: complet, texte }
}
const direPris = () => dire('s2 porte déjà une image : le code ne s’affiche pas', { erreur: true })
async function jouerCode(source, place) {
  const vu = afficher(source, lien)
  const complet = vu?.code ?? source
  if (!await jouer(complet, { origine: 'code', texte: vu?.texte })) return
  reecrire(code, place, source, complet)
  if (vu?.pris) direPris()
}

// ——— Écriture
const code = editeurCode($('code'), scene + '\n\n' + MARQUE + '\n' + repos + '\n', {
  ligne: (c, place) => { jouerCode(c, place) },
  bloc: (c, place) => { jouerCode(c, place) },
  tout: () => { jouerCode(texteDe(code), 0) },
  change: ecrit
})
// Écrits dans Atelier. Récital s’en sert sans les montrer.
let motifs = ecrireMotifs(standard), lexique = lexiqueDepart
const motifsLus = () => lireMotifs(motifs).motifs
const sens = () => lireLexique(lexique).entrees
const poeme = editeurPoeme($('vers'), { soumettre, jouer: () => jouerChoisie(), jouerVers, modifier, choisir, change: ecrit })
let mode
function passer(vers) {
  mode = vers
  for (const m of ['vers', 'code']) $(m).classList.toggle('vu', m === vers)
  document.querySelectorAll('[data-mode]').forEach(b => b.setAttribute('aria-current', b.dataset.mode === vers))
  const vue = { vers: poeme.vue, code }[vers]
  vue.requestMeasure()
  vue.focus()
}
document.querySelectorAll('[data-mode]').forEach(b => { b.onclick = () => { deplier(false); passer(b.dataset.mode) } })
$('jouer').onclick = () => mode === 'vers' ? jouerChoisie() : jouerCode(texteDe(code), 0)
addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    e.preventDefault()
    if (!$('page').hidden) return fermerPage()
    if (!$('suite').hidden) return deplier(false)
    passer(mode === 'vers' ? 'code' : 'vers')
  } else if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'h') {
    e.preventDefault()
    document.body.classList.toggle('nu')
  }
}, true)

// Le dernier motif joué se retrouve dans le code, sous sa marque.
function reporter(motif, selection) {
  const texte = texteDe(code)
  const i = texte.lastIndexOf('\n' + MARQUE + '\n')
  const avant = i < 0 ? texte.trimEnd() + '\n\n' : texte.slice(0, i + 1)
  remplacer(code, avant + MARQUE + '\n' + motif.trim() + '\n', selection && { anchor: avant.length + MARQUE.length + 1 })
}

// ——— Du vers au motif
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
  if (!moteur) return dire('un souffleur est nécessaire pour traduire ce vers ·', { choix: [['choisir', choisirSouffleur]] })
  const fonctions = motifsLus().filter(pourSouffleur)
  const messages = moteurs.preparer({ vers, fonctions, lexique: sens(), courte: moteur.courte })
  const utilise = moteur
  noter('demande', { moteur: utilise.nom, envoye: messages })
  let recues = 0, refusees = 0
  try {
    for (let essai = 0; essai < ESSAIS && recues < PROPOSITIONS; essai++) {
      dire(utilise.distant ? 'envoyé à ' + utilise.distant + ' : ce vers, vos motifs et le lexique' : 'le souffleur cherche, ' + recues + ' sur ' + PROPOSITIONS, { reste: true })
      const texte = await utilise.ecrire(messages, fonctions, ici.arret.signal)
      if (serie !== ici) return
      try {
        verifier(texte, fonctions)
        if (ici.liste.some(p => p.origine === texte)) { noter('doublon', { code: texte }); continue }
        proposer(ici, 'modèle', texte)
        recues++
      } catch (e) {
        refusees++
        noter('refus', { code: texte, raison: e.message })
      }
    }
    dire(recues ? '' : refusees ? 'aucun motif valable (' + refusees + ' refusés)' : 'le souffleur n’a rien trouvé de neuf')
  } catch (e) {
    if (serie !== ici) return
    noter('erreur', { message: e.message })
    dire('souffleur : ' + e.message + '. Le jeu continue sans lui.', { erreur: true })
  }
}
function proposer(ici, source, origine) {
  const dom = document.createElement('div')
  dom.className = 'proposition'
  const nom = document.createElement('span')
  nom.className = 'origine'
  nom.textContent = source === 'modèle' ? 'souffleur' : source // le journal garde « modèle »
  const texte = document.createElement('div')
  dom.append(nom, texte)
  const p = { dom, source, origine }
  p.vue = editeurMotif(texte, origine, { jouer: () => jouerChoisie(), jouerVers, modifier, choisir, change: () => { ecrit(); poeme.mesurer() } })
  dom.append(bouton('jouer', () => jouerChoisie()), bouton('jouer avec le vers', jouerVers), bouton('modifier', modifier))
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
// Montrer le vers est un choix à part : il part alors dans l’image, donc dans la projection.
function jouerVers() { jouerChoisie(true) }
async function jouerChoisie(montrer = false) {
  const p = serie?.liste[serie.choisie]
  if (!p) return dire('écrire un vers, puis Entrée')
  const motif = texteDe(p.vue)
  const venu = { vers: serie.vers, origine: p.origine }
  const vu = afficher(motif, { ...venu, direct: true })
  const code = vu?.code ?? (montrer ? avecVers(motif, motifsLus(), serie.vers) : motif)
  if (motif.trim() && !code) return dire('ce motif n’envoie pas d’image vers o0, le vers ne peut pas y entrer', { erreur: true })
  const texte = vu?.texte ?? (montrer ? { vers: venu.vers } : undefined)
  if (!await jouer(code, { origine: p.source, vers: venu.vers, ajuste: motif !== p.origine, texte })) return
  lien = venu
  reporter(code)
  if (vu?.pris) direPris()
}
// Ouvre la proposition dans « motif » sans la jouer. Un motif sans réglage y montre son code, pour le retoucher.
function modifier() {
  const p = serie?.liste[serie.choisie]
  if (!p) return dire('écrire un vers, puis Entrée')
  const motif = deplierMotif(texteDe(p.vue).trim(), motifsLus().filter(m => !m.parametres.length))
  noter('modifier', { vers: serie.vers, code: motif })
  lien = { vers: serie.vers, origine: p.origine }
  passer('code')
  reporter(motif, true)
  dire('rien n’est joué. Ctrl + Entrée joue la ligne, « jouer » joue tout')
}

// ——— Son, prendre et rendre
let ecoute = false
brancherSon(mesure => envoyer('son', { mesure }), actif => { ecoute = actif; noter('son', { actif }) })

// ——— Images : choisies à la main, jamais par un vers
const images = brancherImages({ envoyer, noter, ecrire: nom => {
  const { texte, place } = ecrireImage(texteDe(code), nom)
  passer('code')
  remplacer(code, texte, { anchor: place })
} })

const affichees = new Map()
const limites = nom => {
  const [f, quoi] = nom.split('.')
  const b = bornes[f]?.args.find(p => p.nom === quoi)
  return b && b.min < b.max ? b : { min: -1, max: 1 }
}
// Sans source, une valeur liée au son ne bouge pas : rien à montrer, sauf si l’artiste la tient.
function montrerLiaisons(toutes) {
  const liste = toutes.filter(l => ecoute || l.prise)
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
  const { min, max } = limites(nom)
  const l = { valeur: 0, prise: false, touche: -Infinity }
  const prendre = v => {
    if (!l.prise) noter('prendre', { valeur: nom })
    l.valeur = Math.min(Math.max(v, Math.min(min, l.valeur)), Math.max(max, l.valeur))
    l.touche = performance.now()
    envoyer('prendre', { cle, valeur: l.valeur })
    l.montrer(l.valeur, true)
  }
  const { dom, texte, montrer } = glissiere('liaison', nom, { min, max }, () => l.valeur, prendre)
  const rendre = bouton('rendre', () => { l.touche = performance.now(); envoyer('rendre', { cle }); noter('rendre', { valeur: nom }); l.montrer(l.valeur, false) })
  rendre.addEventListener('pointerdown', e => e.stopPropagation())
  texte.after(rendre)
  l.dom = dom
  l.montrer = (v, prise) => {
    l.prise = prise
    dom.classList.toggle('prise', prise)
    rendre.hidden = !prise
    montrer(v)
  }
  dom.addEventListener('keydown', e => { if (e.target === dom && e.key === 'Enter' && l.prise) rendre.click() })
  $('liaisons').append(dom)
  return l
}

// ——— Projection : l’image, et les seuls textes que l’artiste y a fait entrer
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
  $('modele').textContent = nouveau?.distant ? 'souffleur → ' + nouveau.distant : 'souffleur'
}
$('modele').onclick = choisirSouffleur
function choisirSouffleur() {
  deplier(false)
  dire('souffleur, un modèle de langage : ' + (moteur?.nom ?? 'aucun') + ' ·', { choix: [
    ['aucun', () => { adopter(null, 'aucun'); dire('sans souffleur, on joue en écrivant le code') }],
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
    adopter(await moteurs.moteurNavigateur(e => dire(e, { reste: true }), { fonctions: motifsLus().filter(pourSouffleur), lexique: sens() }), 'navigateur')
    dire('le souffleur est prêt')
  } catch (e) {
    dire('souffleur du navigateur : ' + e.message, { erreur: true })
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
      ? 'À chaque Entrée, le vers, le nom et la phrase de vos motifs, le lexique et la liste des fonctions partent vers ' + moteur.distant + '. Rien d’autre du poème.'
      : 'le souffleur est prêt, sur cette machine', { reste: !!moteur.distant })
  }
  if (modeles.length && modeles.length <= 12) return dire('quel modèle ? ·', { choix: modeles.map(m => [m, () => prendre(m)]) })
  if (connue && !modeles.length) return dire(adresse.hote + ' n’a aucun modèle', { erreur: true })
  const nom = await demander('nom du modèle chez ' + adresse.hote)
  if (nom) prendre(nom)
}

// ——— Fichiers
const instrument = () => ecrireInstrument({ code: texteDe(code), motifs, lexique, moteur: sorte, images: images.liste() })
let instrumentDepart = instrument()
$('session').onclick = () => {
  deplier(false)
  sauver('trace-' + date() + '.zip', ecrireSession({ debut, instrument: instrumentDepart, instrumentFinal: instrument(), poeme: texteDe(poeme.vue), journal }), 'application/zip')
  garde = journal.length
  const vues = images.compte()
  dire('la trace contient le poème' + (vues ? ', le code et ' + vues : ' et le code') + ', en clair')
}
accueillirFichiers((lu, nom) => {
  remplacer(code, lu.code)
  ;({ motifs, lexique } = lu)
  images.remplacer(lu.images)
  lien = null
  instrumentDepart = instrument()
  noter('instrument', { nom })
  deplier(false)
  passer('code')
}, fichiers => { deplier(false); return images.ajouter(fichiers) })

// ——— Reste de l’interface
function deplier(oui) { $('suite').hidden = !oui; $('plus').setAttribute('aria-expanded', oui) }
$('plus').onclick = () => deplier($('suite').hidden)
function fermerPage() { $('page').hidden = true; passer(mode) }
$('aide').onclick = () => { deplier(false); $('page').hidden = false; $('page').focus() }
$('page').onclick = fermerPage
passer('vers')
noter('ouverture', { version })
