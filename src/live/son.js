// Le son reste dans Live, d’où qu’il vienne. La scène ne reçoit que les mesures de volume par bande.
import Meyda from 'meyda'
import { $, dire } from './page.js'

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
  controller?.setFocusBehavior('no-focus-change') // rester dans Live, sans passer à l’onglet partagé
  const flux = await navigator.mediaDevices.getDisplayMedia({ video: true, audio: brut, systemAudio: 'include', selfBrowserSurface: 'exclude', controller })
  // Le navigateur impose de partager aussi l’image. Live n’en fait rien et la coupe aussitôt.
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

// Le bouton « son ». Un clic propose les sources, le suivant coupe. S’il n’y a qu’une source, elle s’ouvre aussitôt.
export function brancherSon(envoyer, noter = () => {}) {
  const change = () => {
    $('son').setAttribute('aria-pressed', son.actif)
    noter(son.actif)
  }
  const son = ouvrirSon(envoyer, () => { change(); dire('la source du son s’est arrêtée', { erreur: true }) })
  async function ecouter(source = {}) {
    try {
      const nom = await son.demarrer(source)
      change()
      dire('à l’écoute' + (nom && ' : ' + nom) + '. Pour changer, couper puis rouvrir « son »')
    } catch (e) {
      if (e.name === 'NotAllowedError') dire('son refusé ou annulé dans le navigateur')
      else dire('son indisponible : ' + e.message, { erreur: true })
    }
  }
  $('son').onclick = async () => {
    if (son.actif) { son.arreter(); dire(''); return change() }
    const connues = (await entrees().catch(() => [])).filter(e => e.nom)
    const choix = connues.length ? connues.map(e => [e.nom, () => ecouter({ entree: e.id })]) : [['micro ou carte son', () => ecouter()]]
    if (partagePossible()) choix.push(['son d’un onglet ou de l’ordinateur', () => ecouter({ partage: true })])
    if (choix.length === 1) choix[0][1]()
    else dire('écouter ·', { choix })
  }
}
