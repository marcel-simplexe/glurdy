// Le navigateur refuse la caméra et l’écran à un cadre isolé. La page les ouvre à la demande
// du code joué, et passe les images à la scène. Hydra n’y voit pas de différence.

// Côté page.
export function ouvrirCaptures(envoyer) {
  const captures = new Map()
  const repondre = async (id, action) => {
    try { envoyer('reponse', { id, valeur: await action() }) } catch (e) { envoyer('reponse', { id, erreur: e.message }) }
  }
  function diffuser(id, flux) {
    const video = document.createElement('video')
    video.muted = true
    video.srcObject = flux
    const capture = { flux, libre: true }
    captures.set(id, capture)
    const suivante = () => {
      if (!captures.has(id)) return
      if (capture.libre) {
        capture.libre = false
        createImageBitmap(video).then(
          bitmap => envoyer('vue', { id, bitmap }, [bitmap]),
          () => { capture.libre = true })
      }
      video.requestVideoFrameCallback ? video.requestVideoFrameCallback(suivante) : requestAnimationFrame(suivante)
    }
    return video.play().then(suivante)
  }
  return {
    appareils: ({ id }) => repondre(id, async () => (await navigator.mediaDevices.enumerateDevices())
      .filter(a => a.kind === 'videoinput').map(({ kind, deviceId, label, groupId }) => ({ kind, deviceId, label, groupId }))),
    capter: ({ id, ecran, video }) => repondre(id, async () => {
      const m = navigator.mediaDevices
      await diffuser(id, ecran ? await m.getDisplayMedia({ video }) : await m.getUserMedia({ video }))
    }),
    vue: ({ id }) => { if (captures.has(id)) captures.get(id).libre = true },
    liberer: ({ id }) => {
      captures.get(id)?.flux.getTracks().forEach(t => t.stop())
      captures.delete(id)
    }
  }
}

// Côté scène : ce qu’Hydra et l’artiste trouvent dans navigator.mediaDevices.
export function recevoirCaptures(canal) {
  const attentes = new Map(), toiles = new Map(), ouvertes = new Map()
  let numero = 0
  const demander = (t, reste, id = ++numero) => new Promise((ok, non) => {
    attentes.set(id, { ok, non })
    canal.postMessage({ t, id, ...reste })
  })
  async function capter(ecran, { video = true, audio } = {}) {
    if (!video) throw Error(audio ? 'le micro s’ouvre avec « son »' : 'rien à capter')
    const cle = ecran + JSON.stringify(video)
    // Rejouer la même ligne ne rouvre pas la caméra.
    let source = ouvertes.get(cle)
    if (!source) {
      const id = ++numero
      const toile = document.createElement('canvas')
      source = { id, usages: 0 }
      ouvertes.set(cle, source)
      source.flux = new Promise(ok => toiles.set(id, { toile, contexte: toile.getContext('bitmaprenderer'), premiere: () => ok(toile.captureStream()) }))
      source.prete = demander('capter', { ecran, video }, id)
      source.prete.catch(() => { ouvertes.delete(cle); toiles.delete(id) })
    }
    await source.prete
    const flux = (await source.flux).clone()
    source.usages++
    for (const piste of flux.getTracks()) {
      const arreter = piste.stop.bind(piste)
      piste.stop = () => {
        if (piste.readyState === 'ended') return
        arreter()
        if (--source.usages) return
        if (ouvertes.get(cle) === source) ouvertes.delete(cle)
        toiles.delete(source.id)
        canal.postMessage({ t: 'liberer', id: source.id })
      }
    }
    return flux
  }
  Object.defineProperty(navigator, 'mediaDevices', { configurable: true, value: {
    enumerateDevices: () => demander('appareils'),
    getUserMedia: contraintes => capter(false, contraintes),
    getDisplayMedia: contraintes => capter(true, contraintes)
  } })
  return {
    reponse({ id, valeur, erreur }) {
      const attente = attentes.get(id)
      attentes.delete(id)
      if (erreur) attente?.non(Error(erreur))
      else attente?.ok(valeur)
    },
    vue({ id, bitmap }) {
      const cible = toiles.get(id)
      if (!cible) return bitmap.close()
      if (cible.toile.width !== bitmap.width || cible.toile.height !== bitmap.height) {
        cible.toile.width = bitmap.width
        cible.toile.height = bitmap.height
      }
      cible.contexte.transferFromImageBitmap(bitmap)
      cible.premiere?.()
      cible.premiere = null
      canal.postMessage({ t: 'vue', id })
    }
  }
}
