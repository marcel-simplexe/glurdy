// Ouvre la scène dans son cadre isolé et parle avec elle. Partagé par Récital et Atelier.
import codeScene from 'glurdy:scene'
import { ouvrirCaptures } from './captures.js'

export function ouvrirScene(parent, recevoir) {
  const canal = new MessageChannel()
  const cadre = document.createElement('iframe')
  cadre.title = 'Scène'
  cadre.tabIndex = -1
  cadre.setAttribute('sandbox', 'allow-scripts allow-downloads')
  cadre.allow = 'autoplay *; midi *; gamepad *'
  cadre.srcdoc = '<!doctype html><meta charset="utf-8"><style>html,body{margin:0;height:100%;overflow:hidden;background:#000}canvas{width:100%;height:100%;display:block}</style><canvas></canvas><script>' + codeScene + '</' + 'script>'
  cadre.onload = () => {
    cadre.onload = null
    cadre.contentWindow.postMessage('scene', '*', [canal.port2])
    // La scène a hérité de la politique large. La page n’en a plus besoin pour elle-même.
    const stricte = document.createElement('meta')
    stricte.httpEquiv = 'Content-Security-Policy'
    stricte.content = "script-src 'wasm-unsafe-eval' blob:; img-src 'none'; media-src 'none'"
    document.head.append(stricte)
  }
  parent.append(cadre)
  const attentes = new Map()
  let numero = 0
  const envoyer = (t, reste, transfert = []) => canal.port1.postMessage({ t, ...reste }, transfert)
  const captures = ouvrirCaptures(envoyer)
  canal.port1.onmessage = ({ data }) => {
    if (data.t === 'resultat') { attentes.get(data.id)?.(data); attentes.delete(data.id) }
    else (captures[data.t] ?? recevoir[data.t])?.(data)
  }
  addEventListener('pointermove', e => {
    document.body.classList.remove('ecrit')
    envoyer('souris', { type: 'mousemove', x: e.clientX, y: e.clientY, boutons: e.buttons })
  })
  for (const type of ['mousedown', 'mouseup', 'click']) {
    addEventListener(type, e => envoyer('souris', { type, x: e.clientX, y: e.clientY, boutons: e.buttons, bouton: e.button }), true)
  }
  // Le code de l’artiste peut écouter le clavier, mais jamais ce qui s’écrit ailleurs que dans le code :
  // ni le poème, ni la clé.
  for (const type of ['keydown', 'keyup']) {
    addEventListener(type, e => {
      const ecriture = e.target.closest?.('.cm-editor, input')
      if (ecriture && !ecriture.closest('#code, #scene-depart')) return
      const { key, code, keyCode, ctrlKey, shiftKey, altKey, metaKey, repeat } = e
      envoyer('clavier', { type, touche: { key, code, keyCode, ctrlKey, shiftKey, altKey, metaKey, repeat } })
    }, true)
  }
  return {
    envoyer,
    // Rend { ok, erreur }. Une erreur laisse l’image en place.
    async jouer(code, fonctions, texte) {
      const id = ++numero
      const retour = new Promise(ok => attentes.set(id, ok))
      envoyer('jouer', { id, code, fonctions, texte })
      const resultat = await retour
      if (resultat.ok) document.querySelector('main').animate([{ filter: 'invert(1)' }, { filter: 'none' }], { duration: 180 })
      return resultat
    }
  }
}
