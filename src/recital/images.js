// Les images de l’artiste : déposées sur la fenêtre, enregistrées dans l’instrument, choisies à la main.
// Un clic écrit le code qui la montre, sans le jouer : tout changement de l’image passe par du code.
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

// retirable : une image peut se retirer (Atelier).
export function brancherImages({ envoyer, ecrire, retirable = false, noter = () => {} }) {
  let liste = []
  const rangee = document.createElement('div')
  rangee.id = 'vignettes'
  rangee.hidden = true
  rangee.setAttribute('aria-label', 'Images')
  rangee.addEventListener('mousedown', e => e.preventDefault()) // le curseur reste dans le texte
  $('voix').before(rangee)

  const invite = document.createElement('span')
  invite.textContent = 'déposer des images sur la fenêtre'

  function vignette(nom, rang, blob) {
    const dom = document.createElement('div'), b = bouton('', () => choisir(rang)), toile = document.createElement('canvas')
    toile.width = 208
    toile.height = 116
    b.append(toile, nom)
    if (rang < 9) b.title = 'Alt + ' + (rang + 1)
    createImageBitmap(blob).then(i => {
      const e = Math.max(toile.width / i.width, toile.height / i.height)
      toile.getContext('2d').drawImage(i, (toile.width - i.width * e) / 2, (toile.height - i.height * e) / 2, i.width * e, i.height * e)
      i.close()
    }, () => {})
    dom.append(b)
    if (retirable) {
      const x = bouton('×', () => retirer(rang))
      x.setAttribute('aria-label', 'retirer ' + nom)
      dom.append(x)
    }
    return dom
  }
  // La scène reçoit les images, son code les appelle par leur nom.
  function changer() {
    envoyer('images', { liste: liste.map(({ nom, blob }) => ({ nom, blob })) })
    dessiner()
  }
  const ouvrir = oui => { rangee.hidden = !oui; $('images').setAttribute('aria-pressed', oui) }
  function dessiner() {
    if (!liste.length) rangee.replaceChildren(invite)
    else rangee.replaceChildren(...liste.map((i, rang) => vignette(i.nom, rang, i.blob)))
    rangee.append(bouton('ajouter', demander), bouton('ok', () => ouvrir(false)))
  }
  function choisir(rang) {
    if (!liste[rang]) return
    ecrire(liste[rang].nom)
    dire('rien n’est joué. Alt + Entrée joue l’image, « jouer » joue tout')
  }
  function retirer(rang) {
    liste.splice(rang, 1)
    changer()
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
      } catch (e) { changer(); if (noms.length) ouvrir(true); return dire(e.message, { erreur: true }) }
    }
    changer()
    ouvrir(true)
    dire('ajout : ' + noms.join(', ') + '. Un clic écrit le code, sans le jouer')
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
  // Alt + 1 à 9 écrit le code d’une image. La touche, pas le caractère : les chiffres d’un clavier français demandent Maj.
  addEventListener('keydown', e => {
    const chiffre = e.altKey && !e.ctrlKey && !e.metaKey && e.code.match(/^Digit([1-9])$/)
    if (!chiffre || !liste.length) return
    e.preventDefault()
    choisir(chiffre[1] - 1)
  }, true)
  dessiner()

  return {
    ajouter,
    // « 1 image », « 3 images », ou rien : à dire avant de transmettre un fichier.
    compte: () => liste.length ? liste.length + (liste.length > 1 ? ' images' : ' image') : '',
    liste: () => liste.map(({ nom, donnees }) => ({ nom, donnees })),
    remplacer(images) {
      liste = images.map(i => ({ ...i, blob: enBlob(i.donnees) }))
      changer()
      ouvrir(false)
    }
  }
}
