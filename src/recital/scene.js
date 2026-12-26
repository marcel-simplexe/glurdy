// La scène vit dans un cadre isolé : elle ne voit ni le poème, ni la clé, ni le journal.
// Elle ne parle à Récital que par un canal reçu au démarrage.
import Hydra from 'hydra-synth'
import Audio from '../../node_modules/hydra-synth/src/lib/audio.js'
import Enregistreur from '../../node_modules/hydra-synth/src/lib/video-recorder.js'
import { recevoirCaptures } from './captures.js'

const RETOUR = 1.5 // secondes pour rendre une valeur au son

addEventListener('message', function ouvrir(e) {
  if (e.source !== parent || !e.ports[0]) return
  removeEventListener('message', ouvrir)
  demarrer(e.ports[0])
})

function demarrer(canal) {
  const canvas = document.querySelector('canvas')
  // Hydra ne donne pas de taille à un canevas qu’on lui fournit.
  canvas.width = innerWidth || 640
  canvas.height = innerHeight || 360
  const hydra = new Hydra({ canvas, width: canvas.width, height: canvas.height,
    autoLoop: false, makeGlobal: true, detectAudio: false, enableStreamCapture: false, precision: 'highp' })

  // L’objet `a` d’Hydra, nourri par les mesures que Récital envoie.
  const micro = Object.getOwnPropertyDescriptor(Navigator.prototype, 'mediaDevices')
  if (micro) Object.defineProperty(navigator, 'mediaDevices', { value: undefined, configurable: true })
  const a = new Audio({ numBins: 4, parentEl: document.body })
  if (micro) delete navigator.mediaDevices
  a.hide()
  let mesure = null
  const silence = { loudness: { total: 0, specific: Array(24).fill(0) } }
  a.meyda = { get: () => mesure ?? silence }
  // On sait qu’une valeur suit le son quand son calcul lit ces champs.
  let ecoute = false
  for (const champ of ['fft', 'bins', 'vol']) {
    let valeur = a[champ]
    Object.defineProperty(a, champ, { get: () => { ecoute = true; return valeur }, set: v => { valeur = v } })
  }
  hydra.synth.a = window.a = a
  const captures = recevoirCaptures(canal)
  // Comme dans l’éditeur d’Hydra : les extensions cherchent cet objet.
  window.hydraSynth = hydra
  // L’enregistreur d’Hydra copie l’image en permanence : on ne l’ouvre qu’au premier usage.
  let enregistreur
  for (const objet of [window, hydra.synth]) {
    Object.defineProperty(objet, 'vidRecorder', { configurable: true, get: () => enregistreur ??= new Enregistreur(canvas.captureStream(25)) })
  }

  // Hydra tait l’échec d’un chargement.
  hydra.synth.loadScript = window.loadScript = url => new Promise((ok, non) => {
    const script = document.createElement('script')
    script.onload = () => ok()
    script.onerror = () => non(Error('bibliothèque introuvable : ' + url))
    script.src = url
    document.head.append(script)
  })

  // Toute fonction passée à Hydra est suivie, pour montrer, prendre et rendre sa valeur.
  const liaisons = new Map()
  let numero = 0
  const suivre = (fonction, nom) => {
    if (typeof fonction !== 'function') return fonction
    const lien = { cle: ++numero, nom, sonore: false, valeur: 0, vue: 0, prise: null, rendue: null }
    liaisons.set(lien.cle, lien)
    return props => {
      ecoute = false
      const voulue = fonction(props)
      lien.sonore ||= ecoute
      lien.vue = performance.now()
      if (typeof voulue !== 'number') return voulue
      let v = voulue
      if (lien.prise !== null) v = lien.prise
      else if (lien.rendue) {
        const u = (performance.now() - lien.rendue.quand) / 1000 / RETOUR
        if (u >= 1) lien.rendue = null
        else v = lien.rendue.depuis + (voulue - lien.rendue.depuis) * u * u * (3 - 2 * u)
      }
      return lien.valeur = v
    }
  }
  const generateur = hydra.generator
  function observer(nom) {
    const transformation = generateur.glslTransforms[nom]
    if (!transformation) return
    const emballer = args => args.map((arg, i) => suivre(arg, nom + '.' + (transformation.inputs[i]?.name ?? i)))
    if (transformation.type === 'src') {
      const origine = generateur.generators[nom]
      hydra.synth[nom] = window[nom] = (...args) => origine(...emballer(args))
    } else {
      const proto = generateur.sourceClass.prototype
      const origine = proto[nom]
      proto[nom] = function (...args) { return origine.apply(this, emballer(args)) }
    }
  }
  Object.keys(generateur.glslTransforms).forEach(observer)
  const definir = generateur.setFunction.bind(generateur)
  hydra.synth.setFunction = window.setFunction = obj => { definir(obj); observer(obj.name) }

  // Hydra tait les motifs qui ne compilent pas : on relève son message.
  function surveiller(action) {
    const vraie = { log: console.log, warn: console.warn, error: console.error }
    let echec
    for (const k of Object.keys(vraie)) {
      console[k] = (...m) => {
        if (/could not compile/.test(m.join(' '))) echec = m.map(x => x?.message ?? x).join(' ').split('\n')[0]
        else vraie[k](...m)
      }
    }
    try { return { retour: action(), echec } } finally { Object.assign(console, vraie); if (echec) surveiller.dernier = echec }
  }
  const Asynchrone = (async () => {}).constructor
  // Le vers que l’artiste fait entrer dans l’image. Blanc, dans la police du code, au centre, sur autant de lignes qu’il faut.
  let pose = ''
  function poser(texte) {
    pose = texte
    const toile = document.createElement('canvas')
    toile.width = canvas.width
    toile.height = canvas.height
    const c = toile.getContext('2d')
    let taille = toile.height / 9, lignes
    for (;; taille *= 0.9) {
      c.font = taille + 'px ui-monospace, Menlo, Consolas, monospace'
      lignes = ['']
      for (const mot of texte.split(/\s+/)) {
        const essai = (lignes.at(-1) + ' ' + mot).trim()
        if (lignes.at(-1) && c.measureText(essai).width > toile.width * 0.8) lignes.push(mot)
        else lignes[lignes.length - 1] = essai
      }
      if (taille < 8 || lignes.length * taille * 1.4 < toile.height * 0.6 && lignes.every(l => c.measureText(l).width <= toile.width * 0.9)) break
    }
    c.fillStyle = '#fff'
    c.textAlign = 'center'
    c.textBaseline = 'middle'
    lignes.forEach((l, i) => c.fillText(l, toile.width / 2, toile.height / 2 + (i - (lignes.length - 1) / 2) * taille * 1.4))
    window.s3.init({ src: toile, dynamic: false })
  }
  // initImage() d’Hydra accepte aussi le nom d’une image de l’instrument : s0.initImage("port").
  let matieres = new Map()
  const cadrees = new Map() // la source d’Hydra, et l’image qui l’occupe
  const lire = async i => i.bitmap ??= await createImageBitmap(i.blob)
  // Recadrée au centre, sans déformation.
  function cadrer(source, bitmap, params) {
    const toile = document.createElement('canvas')
    toile.width = canvas.width
    toile.height = canvas.height
    const e = Math.max(toile.width / bitmap.width, toile.height / bitmap.height), l = bitmap.width * e, h = bitmap.height * e
    toile.getContext('2d').drawImage(bitmap, (toile.width - l) / 2, (toile.height - h) / 2, l, h)
    const ancienne = cadrees.get(source)?.toile === source.src && source.src ? source.tex : null
    source.init({ src: toile, dynamic: false }, params)
    ancienne?.destroy()
    cadrees.set(source, { bitmap, params, toile })
  }
  for (const source of hydra.s) {
    const initImage = source.initImage
    source.initImage = (url = '', params) => {
      const image = matieres.get(url)
      if (image?.bitmap) cadrer(source, image.bitmap, params)
      else if (image) lire(image).then(b => cadrer(source, b, params))
      else if (/^(https?:|data:|blob:|\/\/)/.test(url)) initImage.call(source, url, params)
      else throw Error('image inconnue : ' + url)
    }
  }
  async function jouer({ id, code, fonctions, texte }) {
    try {
      // Lues avant de jouer : l’image paraît d’un coup.
      const textes = [code, ...fonctions.map(f => f.corps)].join('\n')
      if (textes.includes('initImage')) await Promise.all([...matieres].filter(([nom]) => textes.includes(nom)).map(([, i]) => lire(i)))
      for (const f of fonctions) {
        try { window[f.nom] = new (/\bawait\b/.test(f.corps) ? Asynchrone : Function)(...f.parametres.map(p => p.nom), f.corps) }
        catch (e) { window[f.nom] = () => { throw Error('motif ' + f.nom + ' : ' + e.message) } } // les autres restent jouables
      }
      surveiller.dernier = null
      const { retour } = surveiller(() => (0, eval)(/\bawait\b/.test(code) ? '(async () => {' + code + '\n})()' : code))
      if (retour instanceof Promise) await retour
      if (surveiller.dernier) throw Error('ce motif ne compile pas (' + surveiller.dernier.slice(0, 160) + ')')
      if (texte) poser(texte)
      canal.postMessage({ t: 'resultat', id, ok: true })
    } catch (e) {
      canal.postMessage({ t: 'resultat', id, ok: false, erreur: String(e?.message ?? e).slice(0, 300) })
    }
  }

  let projeter = false, libre = true
  canal.onmessage = ({ data }) => {
    const lien = liaisons.get(data.cle)
    if (data.t === 'jouer') jouer(data)
    else if (data.t === 'images') matieres = new Map(data.liste.map(i => [i.nom, i]))
    else if (data.t === 'son') mesure = data.mesure
    else if (data.t === 'prendre' && lien) { lien.prise = data.valeur ?? lien.valeur; lien.rendue = null }
    else if (data.t === 'rendre' && lien?.prise != null) {
      lien.rendue = { depuis: lien.prise, quand: performance.now() }
      lien.prise = null
    } else if (data.t === 'projeter') { projeter = data.actif; libre = true }
    else if (data.t === 'recu') libre = true
    else if (data.t === 'souris') document.body.dispatchEvent(new MouseEvent(data.type, { bubbles: true, clientX: data.x, clientY: data.y, buttons: data.boutons, button: data.bouton }))
    else if (data.t === 'clavier') document.body.dispatchEvent(new KeyboardEvent(data.type, { bubbles: true, ...data.touche }))
    else captures[data.t]?.(data)
  }
  addEventListener('error', e => canal.postMessage({ t: 'erreur', message: String(e.message).slice(0, 300) }))
  addEventListener('unhandledrejection', e => canal.postMessage({ t: 'erreur', message: String(e.reason?.message ?? e.reason).slice(0, 300) }))

  let attente
  addEventListener('resize', () => {
    clearTimeout(attente)
    attente = setTimeout(() => {
      if (!innerWidth) return
      hydra.setResolution(innerWidth, innerHeight)
      if (pose) poser(pose)
      for (const [source, { bitmap, params, toile }] of cadrees) {
        if (source.src === toile) cadrer(source, bitmap, params)
        else cadrees.delete(source)
      }
    }, 150)
  })

  let dernier = performance.now(), montrees = 0, images = 0, compte = dernier
  function image(t) {
    a.tick()
    hydra.tick(Math.min(100, Math.max(0, t - dernier)))
    dernier = t
    images++
    if (projeter && libre) {
      libre = false
      createImageBitmap(canvas).then(
        bitmap => canal.postMessage({ t: 'image', bitmap }, [bitmap]),
        () => { libre = true })
    }
    // À chaque image : un affichage plus lent manquerait les coups brefs.
    const actives = []
    for (const [cle, l] of liaisons) {
      if (l.vue && performance.now() - l.vue > 1500) liaisons.delete(cle)
      else if (l.sonore) actives.push({ cle, nom: l.nom, valeur: l.valeur, prise: l.prise !== null })
    }
    if (actives.length || montrees) canal.postMessage({ t: 'liaisons', liste: actives.slice(0, 8) })
    montrees = actives.length
    if (t - compte > 1000) {
      canal.postMessage({ t: 'cadence', parSeconde: Math.round(images * 1000 / (t - compte)) })
      images = 0
      compte = t
    }
    requestAnimationFrame(image)
  }
  requestAnimationFrame(image)
  canal.postMessage({ t: 'pret' })
}
