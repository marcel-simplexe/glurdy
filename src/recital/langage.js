// La liste fermée du modèle : ce qu’il peut écrire, et la vérification de ce qu’il a écrit.
// Rien n’est évalué ici : le texte est lu, jamais exécuté.
import { bornes, vitesse } from './bornes.js'

const SOURCES = ['noise', 'voronoi', 'osc', 'shape', 'gradient', 'src', 'solid', 'prev']
const SORTIES = ['o0', 'o1', 'o2', 'o3']
const MAX_APPELS = 16, MAX_TEXTE = 600, MAX_VALEURS = 4
const BANDE = /^a[0-3]$/ // a0(force, départ) à a3 : le raccourci d’Hydra pour suivre le son
const connue = nom => Object.hasOwn(bornes, nom)

function lire(texte) {
  const jetons = []
  const motif = /\s+|([\p{L}_$][\p{L}\p{N}_$]*)|(\d+(?:\.\d+)?|\.\d+)(?![\w.])|([()[\].,;-])/gyu
  while (motif.lastIndex < texte.length) {
    const debut = motif.lastIndex
    const m = motif.exec(texte)
    if (!m) throw Error('signe inattendu : ' + texte.slice(debut, debut + 12))
    if (m[1]) jetons.push({ nom: m[1] })
    else if (m[2]) jetons.push({ nombre: Number(m[2]) })
    else if (m[3]) jetons.push({ signe: m[3] })
  }
  return jetons
}

export function verifier(texte, fonctions = []) {
  if (!texte.trim()) throw Error('motif vide')
  if (texte.length > MAX_TEXTE) throw Error('motif trop long')
  const jetons = lire(texte)
  let i = 0, appels = 0
  const voir = signe => jetons[i]?.signe === signe
  const prendre = signe => { if (!voir(signe)) throw Error('« ' + signe + ' » attendu'); i++ }
  const nom = () => { const n = jetons[i++]?.nom; if (!n) throw Error('nom attendu'); return n }
  const nombre = () => {
    const signe = voir('-') ? (i++, -1) : 1
    const n = jetons[i++]?.nombre
    if (n === undefined) throw Error('nombre attendu')
    return signe * n
  }
  const borner = (v, { nom: quoi, min, max }, ou) => {
    if (v < min || v > max) throw Error(ou + ' : ' + quoi + ' ' + v + ' hors de ' + min + ' à ' + max)
  }
  const liste = lireUn => {
    prendre('(')
    if (voir(')')) { i++; return }
    let rang = 0
    do { if (rang) i++; lireUn(rang++) } while (voir(','))
    prendre(')')
  }
  // Un nombre, un tableau d’Hydra [a, b].fast(vitesse).smooth(), ou une valeur portée par le son.
  const valeur = (limite, ou) => {
    if (voir('[')) {
      let combien = 0
      do { i++; borner(nombre(), limite, ou); combien++ } while (voir(','))
      prendre(']')
      if (combien < 2 || combien > MAX_VALEURS) throw Error('un tableau attend de 2 à ' + MAX_VALEURS + ' valeurs')
      const reste = new Set(['fast', 'smooth'])
      while (voir('.')) {
        i++
        const n = nom()
        if (!reste.delete(n)) throw Error('fonction inconnue ou répétée après un tableau : ' + n)
        prendre('(')
        if (n === 'fast') borner(nombre(), vitesse, 'fast')
        prendre(')')
      }
    } else if (BANDE.test(jetons[i]?.nom)) {
      i++
      const lus = []
      liste(() => lus.push(nombre()))
      if (!lus.length || lus.length > 2) throw Error('le son attend une force et un départ')
      const [force, depart = 0] = lus
      borner(depart, limite, ou)
      borner(depart + force, limite, ou)
    } else borner(nombre(), limite, ou)
  }
  const appel = quoi => {
    if (++appels > MAX_APPELS) throw Error('trop d’appels')
    const { entree, args } = bornes[quoi]
    let recu = 0
    liste(rang => {
      recu++
      if (entree && rang === 0) {
        if (SORTIES.includes(jetons[i]?.nom)) i++
        else if (quoi === 'src') throw Error('src attend o0, o1, o2 ou o3')
        else chaine()
        return
      }
      const limite = args[rang - (entree ? 1 : 0)]
      if (!limite) throw Error(quoi + ' reçoit trop de valeurs')
      valeur(limite, quoi)
    })
    if (entree && !recu) throw Error(quoi + ' attend une image')
  }
  // Une chaîne commence par une source. Rend le nom qui a arrêté la lecture après un point.
  const chaine = () => {
    const source = nom()
    if (!SOURCES.includes(source)) throw Error('fonction inconnue ou mal placée : ' + source)
    appel(source)
    while (voir('.')) {
      const suite = jetons[i + 1]?.nom
      if (suite === 'out') return
      i++
      const n = nom()
      if (!connue(n) || SOURCES.includes(n)) throw Error('fonction inconnue ou mal placée : ' + n)
      appel(n)
    }
  }
  while (i < jetons.length) {
    const declaree = fonctions.find(f => f.nom === jetons[i]?.nom)
    if (declaree) {
      i++
      if (++appels > MAX_APPELS) throw Error('trop d’appels')
      let recu = 0
      liste(rang => {
        const p = declaree.parametres[rang]
        if (!p) throw Error(declaree.nom + ' reçoit trop de valeurs')
        borner(nombre(), p, declaree.nom)
        recu++
      })
      if (recu !== declaree.parametres.length) throw Error(declaree.nom + ' attend ' + declaree.parametres.length + ' valeurs')
    } else {
      chaine()
      if (!voir('.')) throw Error('le motif doit finir par .out(o0)')
      i += 2
      liste(rang => { if (rang || nom() !== 'o0') throw Error('le motif sort seulement vers o0') })
    }
    while (voir(';')) i++
  }
}

// Grammaire GBNF : elle guide le modèle du navigateur, elle ne remplace pas verifier().
export function grammaire(fonctions = []) {
  const regles = new Map()
  const entier = max => {
    const m = Math.floor(max)
    if (m < 10) return m ? '[0-' + m + ']' : '"0"'
    return '[1-9] [0-9]{0,' + (String(m).length - 1) + '}'
  }
  const nombre = ({ min, max }) => {
    const cle = 'n' + regles.size
    const corps = (min < 0 ? '"-"? ' : '') + entier(Math.max(Math.abs(min), Math.abs(max))) + ' ("." [0-9]{1,2})?'
    for (const [k, v] of regles) if (v === corps) return k
    regles.set(cle, corps)
    return cle
  }
  const valeur = p => {
    const n = nombre(p)
    const force = nombre({ min: p.min - p.max, max: p.max - p.min })
    return '(' + n + ' | "[" ' + n + ' ", " ' + n + ' "].fast(" vite ").smooth()" | "a" [0-3] "(" ' + force + ' ", " ' + n + ' ")")'
  }
  const appel = (nom, dedans) => {
    const { entree, args } = bornes[nom]
    const suite = args.reduceRight((reste, p, i) =>
      '(' + (i || entree ? '", " ' : '') + valeur(p) + (reste ? ' ' + reste : '') + ')' + (i ? '?' : ''), '')
    return '"' + nom + '(" ' + (entree ? dedans + ' ' : '') + suite + ' ")"'
  }
  const simples = Object.keys(bornes).filter(n => !SOURCES.includes(n) && !bornes[n].entree)
  const melanges = Object.keys(bornes).filter(n => !SOURCES.includes(n) && bornes[n].entree)
  const sources = SOURCES.filter(n => n !== 'src')
  const lignes = [
    ['source', sources.map(n => appel(n)).join(' | ')],
    ['simple', simples.map(n => appel(n)).join(' | ')],
    ['dedans', 'source ("." simple)? | "o1" | "o0"'],
    ['melange', melanges.map(n => appel(n, 'dedans')).join(' | ')],
    ['suite', '"." (simple | melange)'],
    ['hydra', '("src(o1)" suite{1,5} | source suite{0,5}) ".out(o0)"']
  ]
  const propres = fonctions.map(f => '"' + f.nom + '(" ' + f.parametres.map(nombre).join(' ", " ') + ' ")"')
  return ['root ::= ' + ['hydra', ...propres].join(' | '), 'vite ::= "0." [1-9] | [1-4]',
    ...lignes.map(([k, v]) => k + ' ::= ' + v), ...[...regles].map(([k, v]) => k + ' ::= ' + v)].join('\n')
}

// La forme courte tait les réglages : elle sert avec la grammaire, qui les impose déjà.
export function consigne(fonctions = [], courte = false, lexique = []) {
  const p = ({ nom, min, max }) => nom + ' ' + min + '..' + max
  const sens = nom => lexique.filter(e => e.nom === nom).map(e => e.precision + ' : ' + e.sens).join(' |')
  const decrire = nom => (courte ? nom : nom + '(' + [...(bornes[nom].entree ? ['image'] : []), ...bornes[nom].args.map(p)].join(', ') + ')') + sens(nom)
  return [
    'Tu traduis un vers en un geste visuel, écrit en Hydra. Réponds par une seule ligne de code, sans commentaire.',
    'La scène en cours est src(o1). Transforme-la, ou crée une image. Termine par .out(o0).',
    'Un nombre peut aller et venir : [0, 0.5].fast(0.2).smooth(), plus lent si fast est petit. Il peut suivre le son : a0(force, départ) pour les graves, jusqu’à a3 pour les aigus.',
    'Exemples. « tout se brise » : src(o1).kaleid(7).modulate(voronoi(8), 0.1).out(o0) « la mer respire » : src(o1).scale([1, 1.4].fast(0.2).smooth()).out(o0)',
    ...(lexique.length ? ['Cherche d’abord ce que le vers évoque, puis choisis les fonctions qui l’évoquent.'] : []),
    'N’emploie que ces fonctions' + (lexique.length ? ', avec ce qu’elles évoquent pour l’artiste :\n' : ' : ') +
      Object.keys(bornes).map(decrire).join(lexique.length ? '\n' : ' '),
    ...(fonctions.length ? ['L’artiste a aussi composé ses gestes. Si l’un d’eux convient au vers, appelle-le, seul :\n' +
      fonctions.map(f => f.nom + '(' + f.parametres.map(p).join(', ') + ') : ' + f.description).join('\n')] : [])
  ].join('\n')
}
