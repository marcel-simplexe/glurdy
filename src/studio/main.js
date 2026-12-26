// Studio prépare un instrument : une scène, des correspondances, un lexique. Live le joue.
import { scene, repos, fiches as standard } from '../live/standard.js'
import { lexique as lexiqueDepart, lireLexique, montrer } from '../live/lexique.js'
import { lireFiches, ecrireFiches, gesteA } from '../live/fiches.js'
import { ecrireInstrument } from '../live/fichiers.js'
import { ouvrirScene } from '../live/cadre.js'
import { ouvrirSon } from '../live/son.js'
import { $, dire, ecrit, sauver, date, accueillirInstruments } from '../live/page.js'
import { editeurCode, editeurTexte, ligneCourante, texteDe, remplacer } from '../live/ecriture.js'

const cadre = ouvrirScene($('scene'), {
  pret: () => jouer(texteDe(textes['scene-depart'])),
  erreur: ({ message }) => dire(String(message), { erreur: true })
})
async function jouer(code, annonce = '') {
  if (!code.trim()) return
  const { ok, erreur } = await cadre.jouer(code, lireFiches(texteDe(textes.fiches)).fonctions)
  if (!ok) dire(erreur, { erreur: true })
  else dire(annonce)
}
const essayer = {
  'scene-depart': () => jouer(texteDe(textes['scene-depart'])),
  fiches: () => {
    const geste = gesteA(texteDe(textes.fiches), ligneCourante(textes.fiches))
    if (geste) jouer(geste)
    else dire('placer le curseur dans une correspondance')
  },
  lexique: () => {
    const vue = textes.lexique
    const geste = montrer(vue.state.doc.line(ligneCourante(vue)).text)
    if (geste) jouer(geste, geste)
    else dire('placer le curseur sur une fonction du lexique')
  }
}
const textes = {
  'scene-depart': editeurCode($('scene-depart'), scene + '\n\n' + repos + '\n', {
    ligne: c => { jouer(c) }, bloc: c => { jouer(c) }, tout: () => { essayer['scene-depart']() }, change: ecrit }),
  fiches: editeurTexte($('fiches'), ecrireFiches(standard), { nom: 'Correspondances', change: ecrit, jouer: () => essayer.fiches() }),
  lexique: editeurTexte($('lexique'), lexiqueDepart, { nom: 'Lexique', change: ecrit, jouer: () => essayer.lexique() })
}
const premiereErreur = () => lireFiches(texteDe(textes.fiches)).erreurs[0] ?? lireLexique(texteDe(textes.lexique)).erreurs[0]

const modes = Object.keys(textes)
let mode
function passer(vers) {
  const erreur = mode && mode !== vers && premiereErreur()
  if (erreur) dire(erreur, { erreur: true })
  mode = vers
  for (const m of modes) $(m).classList.toggle('vu', m === vers)
  document.querySelectorAll('[data-mode]').forEach(b => b.setAttribute('aria-current', b.dataset.mode === vers))
  textes[vers].requestMeasure()
  textes[vers].focus()
}
document.querySelectorAll('[data-mode]').forEach(b => { b.onclick = () => passer(b.dataset.mode) })
$('jouer').onclick = () => { essayer[mode](); textes[mode].focus() }
addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    e.preventDefault()
    if (!$('page').hidden) fermerPage()
    else passer(modes[(modes.indexOf(mode) + 1) % modes.length])
  } else if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'h') {
    e.preventDefault()
    document.body.classList.toggle('nu')
  }
}, true)

const son = ouvrirSon(mesure => cadre.envoyer('son', { mesure }))
$('son').onclick = async () => {
  if (son.actif) son.arreter()
  else {
    try { await son.demarrer() } catch (e) { dire('micro indisponible : ' + e.message, { erreur: true }) }
  }
  $('son').setAttribute('aria-pressed', son.actif)
}

// Le choix de moteur appartient à Live : Studio le conserve sans le changer.
let moteur = 'aucun'
const instrument = () => ecrireInstrument({ code: texteDe(textes['scene-depart']), fiches: texteDe(textes.fiches), lexique: texteDe(textes.lexique), moteur })
let garde = instrument()
addEventListener('beforeunload', e => { if (instrument() !== garde) e.preventDefault() })
$('enregistrer').onclick = () => {
  garde = instrument()
  sauver('instrument-' + date() + '.glurdy', garde, 'application/json')
  const erreur = premiereErreur()
  if (erreur) dire('enregistré, avec une erreur à corriger · ' + erreur, { erreur: true })
  else dire('instrument enregistré, à ouvrir dans Live')
}
accueillirInstruments(lu => {
  remplacer(textes['scene-depart'], lu.code)
  remplacer(textes.fiches, lu.fiches)
  remplacer(textes.lexique, lu.lexique)
  moteur = lu.moteur
  garde = instrument()
  passer('scene-depart')
})

function fermerPage() { $('page').hidden = true; passer(mode) }
$('aide').onclick = () => { $('page').hidden = false; $('page').focus() }
$('page').onclick = fermerPage
passer('scene-depart')
