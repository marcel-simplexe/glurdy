// Les images de l’artiste : déposées sur la fenêtre, enregistrées dans l’instrument, choisies à la main.
// Une image prend la place de la scène dans o1. Le motif en cours continue de la transformer.
import { $, dire, bouton } from './page.js'

const COTE = 1920, TOTAL_MAX = 60 * 1024 * 1024

const enTexte = blob => new Promise((ok, non) => {
  const lecteur = new FileReader()
  lecteur.onload = () => ok(lecteur.result)
  lecteur.onerror = () => non(Error('image illisible'))
  lecteur.readAsDataURL(blob)
})
function enBlob(donnees) {
  const [tete, corps] = donnees.split(',')
  return new Blob([Uint8Array.from(atob(corps), c => c.charCodeAt(0))], { type: tete.slice(5, tete.indexOf(';')) })
}
// Réduite et réencodée : l’instrument reste léger, et les informations cachées de la photo (lieu, appareil) disparaissent.
async function preparer(fichier) {
  const bitmap = await createImageBitmap(fichier).catch(() => { throw Error(fichier.name + ' n’est pas une image lisible ici') })
  const echelle = Math.min(1, COTE / Math.max(bitmap.width, bitmap.height))
  const toile = document.createElement('canvas')
  toile.width = Math.max(1, Math.round(bitmap.width * echelle))
  toile.height = Math.max(1, Math.round(bitmap.height * echelle))
  toile.getContext('2d').drawImage(bitmap, 0, 0, toile.width, toile.height)
  bitmap.close()
  return enTexte(await new Promise(ok => toile.toBlob(ok, 'image/webp', 0.85)))
}
export function nomImage(fichier, pris) {
  const base = fichier.replace(/\.[^.]*$/, '').trim().slice(0, 30) || 'image'
  let nom = base
  for (let n = 2; pris.includes(nom); n++) nom = base + ' ' + n
  return nom
}

// toujours : le bouton « images » reste visible sans image, et une image peut se retirer (Atelier).
export function brancherImages(envoyer, { toujours = false, noter = () => {} } = {}) {
  let liste = [], choisie = -1, demande = 0 // -1 : la scène
  const rangee = document.createElement('div')
  rangee.id = 'vignettes'
  rangee.hidden = true
  rangee.setAttribute('aria-label', 'Images')
  rangee.addEventListener('mousedown', e => e.preventDefault()) // le curseur reste dans le texte
  $('voix').before(rangee)

  function vignette(nom, rang, blob) {
    const dom = document.createElement('div'), b = bouton('', () => choisir(rang)), toile = document.createElement('canvas')
    toile.width = 208
    toile.height = 116
    if (blob) b.append(toile)
    b.append(nom)
    if (rang < 9) b.title = 'Alt + ' + (rang + 1)
    b.setAttribute('aria-pressed', rang === choisie)
    if (blob) createImageBitmap(blob).then(i => {
      const e = Math.max(toile.width / i.width, toile.height / i.height)
      toile.getContext('2d').drawImage(i, (toile.width - i.width * e) / 2, (toile.height - i.height * e) / 2, i.width * e, i.height * e)
      i.close()
    }, () => {})
    dom.append(b)
    if (toujours && rang >= 0) {
      const x = bouton('×', () => retirer(rang))
      x.setAttribute('aria-label', 'retirer ' + nom)
      dom.append(x)
    }
    return dom
  }
  const ouvrir = oui => { rangee.hidden = !oui; $('images').setAttribute('aria-pressed', oui) }
  function dessiner() {
    $('images').hidden = !toujours && !liste.length
    rangee.replaceChildren(...(liste.length ? [vignette('scène', -1)] : ['déposer des images sur la fenêtre']), ...liste.map((i, rang) => vignette(i.nom, rang, i.blob)),
      bouton('ajouter', demander), bouton('ok', () => ouvrir(false)))
  }
  async function choisir(rang) {
    if (rang >= liste.length) return
    const ici = ++demande
    const bitmap = rang < 0 ? null : await createImageBitmap(liste[rang].blob).catch(() => null)
    if (ici !== demande) return bitmap?.close()
    if (rang >= 0 && !bitmap) return dire('image illisible', { erreur: true })
    choisie = rang
    envoyer('matiere', { bitmap }, bitmap ? [bitmap] : [])
    noter('image', { nom: rang < 0 ? null : liste[rang].nom })
    rangee.querySelectorAll('button[aria-pressed]').forEach((b, i) => b.setAttribute('aria-pressed', i - 1 === rang))
  }
  function retirer(rang) {
    liste.splice(rang, 1)
    if (rang === choisie) choisir(-1)
    else if (rang < choisie) choisie--
    dessiner()
  }
  async function ajouter(fichiers) {
    const noms = []
    for (const fichier of fichiers) {
      try {
        dire('préparation de ' + fichier.name + '…', { reste: true })
        const donnees = await preparer(fichier)
        if (liste.reduce((n, i) => n + i.donnees.length, donnees.length) > TOTAL_MAX) throw Error('trop d’images pour un seul instrument')
        const nom = nomImage(fichier.name, liste.map(i => i.nom))
        liste.push({ nom, donnees, blob: enBlob(donnees) })
        noter('image ajoutée', { nom })
        noms.push(nom)
      } catch (e) { dessiner(); if (noms.length) ouvrir(true); return dire(e.message, { erreur: true }) }
    }
    dessiner()
    ouvrir(true)
    dire('ajout : ' + noms.join(', ') + '. Rien n’est montré avant un clic')
  }
  function demander() {
    const choix = document.createElement('input')
    choix.type = 'file'
    choix.accept = 'image/*'
    choix.multiple = true
    choix.onchange = () => choix.files.length && ajouter([...choix.files])
    choix.click()
  }
  $('images').onclick = () => ouvrir(rangee.hidden)
  // Alt + 1 à 9 montre une image, Alt + 0 la scène. La touche, pas le caractère : les chiffres d’un clavier français demandent Maj.
  addEventListener('keydown', e => {
    const chiffre = e.altKey && !e.ctrlKey && !e.metaKey && e.code.match(/^Digit(\d)$/)
    if (!chiffre || !liste.length) return
    e.preventDefault()
    choisir(chiffre[1] - 1)
  }, true)
  dessiner()

  return {
    ajouter,
    scene() { if (choisie >= 0) choisir(-1) },
    liste: () => liste.map(({ nom, donnees }) => ({ nom, donnees })),
    // Un autre instrument : l’image montrée reste à l’écran jusqu’à ce qu’on joue.
    remplacer(images) {
      liste = images.map(i => ({ ...i, blob: enBlob(i.donnees) }))
      this.quitter()
      ouvrir(false)
    },
    // La scène reprend sa place dès qu’elle est jouée.
    quitter() {
      demande++
      choisie = -1
      envoyer('matiere', { quitter: true })
      dessiner()
    }
  }
}
