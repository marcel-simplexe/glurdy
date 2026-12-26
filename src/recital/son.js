// Le son reste dans Récital, d’où qu’il vienne. La scène ne reçoit que les mesures de volume par bande.
import Meyda from 'meyda'
import { $, dire, bouton, glissiere } from './page.js'

// Sans traitement de voix : une musique doit arriver telle quelle.
const brut = { echoCancellation: false, noiseSuppression: false, autoGainControl: false }

// Les entrées audio. Leur nom reste vide tant que le navigateur n’a pas donné son accord.
async function entrees() {
  const toutes = (await navigator.mediaDevices.enumerateDevices()).filter(e => e.kind === 'audioinput')
  const vraies = toutes.filter(e => !['default', 'communications'].includes(e.deviceId))
  return (vraies.length ? vraies : toutes).map(e => ({ id: e.deviceId, nom: e.label }))
}
// Seuls Chrome, Edge et leurs proches partagent le son d’un onglet ou de l’ordinateur. Ils sont aussi les seuls à connaître ce réglage.
const partagePossible = () => !!navigator.mediaDevices.getSupportedConstraints().suppressLocalAudioPlayback
const capterEntree = id => navigator.mediaDevices.getUserMedia({ video: false, audio: id ? { ...brut, deviceId: { exact: id } } : brut })
async function capterPartage() {
  const controller = window.CaptureController && new CaptureController()
  controller?.setFocusBehavior('no-focus-change') // rester dans Récital, sans passer à l’onglet partagé
  const flux = await navigator.mediaDevices.getDisplayMedia({ video: true, audio: brut, systemAudio: 'include', selfBrowserSurface: 'exclude', controller })
  // Le navigateur impose de partager aussi l’image. Récital n’en fait rien et la coupe aussitôt.
  for (const piste of flux.getVideoTracks()) { piste.stop(); flux.removeTrack(piste) }
  if (!flux.getAudioTracks().length) throw Error('le partage ne contient pas de son. Recommencer en cochant le partage du son')
  return flux
}

// fini : la source s’est arrêtée d’elle-même, câble débranché ou partage interrompu.
function ouvrirSon(envoyer, fini) {
  let actif = null
  return {
    get actif() { return !!actif },
    // Sans précision, l’entrée par défaut. Rend le nom de la source écoutée.
    async demarrer({ entree, partage } = {}) {
      const flux = await (partage ? capterPartage() : capterEntree(entree))
      if (actif) this.arreter()
      const [piste] = flux.getAudioTracks()
      const contexte = new AudioContext()
      await contexte.resume()
      // Référence gardée par précaution contre le nettoyage de mémoire du navigateur.
      const source = contexte.createMediaStreamSource(flux)
      const meyda = Meyda.createMeydaAnalyzer({ audioContext: contexte, source,
        featureExtractors: ['loudness'] })
      const ici = actif = { flux, contexte, source, meyda }
      piste.onended = () => { if (actif === ici) { this.arreter(); fini() } }
      const lire = () => {
        if (actif !== ici) return
        const mesure = meyda.get()
        if (mesure?.loudness) envoyer({ loudness: { total: mesure.loudness.total, specific: Array.from(mesure.loudness.specific) } })
        requestAnimationFrame(lire)
      }
      lire()
      return partage ? '' : piste.label
    },
    arreter() {
      actif?.flux.getTracks().forEach(p => p.stop())
      actif?.contexte.close()
      actif = null
      envoyer(null)
    }
  }
}

// Le réglage d’une source vaut pour toute la scène et s’applique aux mesures, avant `a0` à `a3`.
// Le code de l’artiste, `a.setScale()` compris, garde donc le dernier mot.
const REGLAGES = {
  sensibilité: { min: 0, max: 4, depart: 1 },
  silence: { min: 0, max: 10, depart: 0 }, // ce volume, par bande, compte pour rien : le bruit de la salle
  douceur: { min: 0, max: 0.95, depart: 0 }
}
const BANDES = ['graves', 'bas-médiums', 'hauts-médiums', 'aigus'] // a0 à a3
const somme = liste => liste.reduce((x, y) => x + y, 0)
export function regler(specific, { sensibilité, silence, douceur }, avant) {
  const taille = specific.length / BANDES.length
  const net = specific.map((v, i) => {
    const volume = somme(specific.slice(Math.floor(i / taille) * taille, (Math.floor(i / taille) + 1) * taille))
    return volume > silence ? v * (1 - silence / volume) * sensibilité : 0
  })
  return avant ? net.map((v, i) => v * (1 - douceur) + avant[i] * douceur) : net
}

// Le bouton « son ». Un clic propose les sources. Une fois la source ouverte, il montre ou cache son réglage.
export function brancherSon(envoyer, noter = () => {}) {
  const memoire = new Map() // le réglage de chaque source, le temps de la page
  let reglage, avant
  const son = ouvrirSon(mesure => {
    if (!mesure) { avant = null; return envoyer(null) }
    avant = regler(mesure.loudness.specific, reglage, avant)
    if (!ligne.hidden) niveaux.forEach((n, i) => {
      // Ce que vaut a0(1, 0) avec les réglages de départ d’Hydra.
      n.style.transform = 'scaleY(' + Math.min(1, Math.max(0.03, (somme(avant.slice(i * 6, i * 6 + 6)) - 2) / 10)) + ')'
    })
    envoyer({ loudness: { total: somme(avant), specific: avant } })
  }, () => { change(); dire('la source du son s’est arrêtée', { erreur: true }) })

  const ligne = document.createElement('div')
  ligne.id = 'reglages'
  ligne.hidden = true
  const vumetre = document.createElement('div')
  vumetre.className = 'niveaux'
  vumetre.title = BANDES.map((b, i) => 'a' + i + ' ' + b).join(', ')
  const niveaux = BANDES.map(() => vumetre.appendChild(document.createElement('i')))
  const glissieres = Object.entries(REGLAGES).map(([nom, { min, max }]) => {
    const poser = v => { reglage[nom] = Math.min(max, Math.max(min, v)); g.montrer(reglage[nom]) }
    const g = glissiere('reglage', nom, { min, max }, () => reglage[nom], poser)
    return { ...g, nom }
  })
  const couper = () => { son.arreter(); dire(''); change() }
  ligne.append(vumetre, ...glissieres.map(g => g.dom), bouton('ok', () => { ligne.hidden = true }), bouton('couper', couper))
  $('voix').before(ligne)

  const change = () => {
    $('son').setAttribute('aria-pressed', son.actif)
    ligne.hidden = !son.actif
    noter(son.actif)
  }
  async function ecouter(source = {}) {
    try {
      const cle = source.partage ? 'partage' : source.entree ?? ''
      reglage = memoire.get(cle) ?? Object.fromEntries(Object.entries(REGLAGES).map(([nom, r]) => [nom, r.depart]))
      memoire.set(cle, reglage)
      const nom = await son.demarrer(source)
      glissieres.forEach(g => g.montrer(reglage[g.nom]))
      change()
      dire('à l’écoute' + (nom && ' : ' + nom))
    } catch (e) {
      if (e.name === 'NotAllowedError') dire('son refusé ou annulé dans le navigateur')
      else dire('son indisponible : ' + e.message, { erreur: true })
    }
  }
  $('son').onclick = async () => {
    if (son.actif) { ligne.hidden = !ligne.hidden; return }
    const connues = (await entrees().catch(() => [])).filter(e => e.nom)
    const choix = connues.length ? connues.map(e => [e.nom, () => ecouter({ entree: e.id })]) : [['micro ou carte son', () => ecouter()]]
    if (partagePossible()) choix.push(['son d’un onglet ou de l’ordinateur', () => ecouter({ partage: true })])
    if (choix.length === 1) choix[0][1]()
    else dire('écouter ·', { choix })
  }
}
