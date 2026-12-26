// Le micro reste dans Live. La scène ne reçoit que les mesures de volume par bande.
import Meyda from 'meyda'

export function ouvrirSon(envoyer) {
  let actif = null
  return {
    get actif() { return !!actif },
    async demarrer() {
      const flux = await navigator.mediaDevices.getUserMedia({ video: false,
        audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } })
      const contexte = new AudioContext()
      await contexte.resume()
      // Référence gardée par précaution contre le nettoyage de mémoire du navigateur.
      const source = contexte.createMediaStreamSource(flux)
      const meyda = Meyda.createMeydaAnalyzer({ audioContext: contexte, source,
        featureExtractors: ['loudness'] })
      const ici = actif = { flux, contexte, source, meyda }
      const lire = () => {
        if (actif !== ici) return
        const mesure = meyda.get()
        if (mesure?.loudness) envoyer({ loudness: { total: mesure.loudness.total, specific: Array.from(mesure.loudness.specific) } })
        requestAnimationFrame(lire)
      }
      lire()
    },
    arreter() {
      actif?.flux.getTracks().forEach(p => p.stop())
      actif?.contexte.close()
      actif = null
      envoyer(null)
    }
  }
}
