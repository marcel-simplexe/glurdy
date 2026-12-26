// Ouvre la scène dans son cadre isolé et parle avec elle. Partagé par Live et Studio.
import codeScene from 'glurdy:scene'

export function ouvrirScene(parent, recevoir) {
  const canal = new MessageChannel()
  const cadre = document.createElement('iframe')
  cadre.title = 'Scène'
  cadre.tabIndex = -1
  cadre.setAttribute('sandbox', 'allow-scripts')
  cadre.allow = 'camera *; display-capture *; autoplay *'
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
  const envoyer = (t, reste) => canal.port1.postMessage({ t, ...reste })
  canal.port1.onmessage = ({ data }) => {
    if (data.t === 'resultat') { attentes.get(data.id)?.(data); attentes.delete(data.id) }
    else recevoir[data.t]?.(data)
  }
  addEventListener('pointermove', e => {
    document.body.classList.remove('ecrit')
    envoyer('souris', { x: e.clientX, y: e.clientY, boutons: e.buttons })
  })
  return {
    envoyer,
    // Rend { ok, erreur }. Une erreur laisse l’image en place.
    async jouer(code, fonctions) {
      const id = ++numero
      const retour = new Promise(ok => attentes.set(id, ok))
      envoyer('jouer', { id, code, fonctions })
      const resultat = await retour
      if (resultat.ok) document.querySelector('main').animate([{ filter: 'invert(1)' }, { filter: 'none' }], { duration: 180 })
      return resultat
    }
  }
}
