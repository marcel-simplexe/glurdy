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
      const meyda = Meyda.createMeydaAnalyzer({ audioContext: contexte,
        source: contexte.createMediaStreamSource(flux), featureExtractors: ['loudness'] })
      const ici = actif = { flux, contexte }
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
