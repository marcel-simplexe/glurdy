// Faire entrer le vers dans l’image, avec le seul langage d’Hydra : la scène dépose le vers dans s3,
// et ce code le superpose à l’image de départ, avant les transformations du motif.
import { javascriptLanguage } from '@codemirror/lang-javascript'

// Tout texte montré paraît, se lit vite, puis s’efface. `vu` retient l’instant où l’on joue.
// Glurdy écrit cette durée lui-même : elle est toujours là, quel que soit le modèle.
const fondu = duree => '.color(1, 1, 1, () => Math.max(0, Math.min((time - vu) * 2, 1, vu + ' + duree + ' - time)))'
// En secondes, à la demie près : 15 signes par seconde, plus une demi-seconde pour paraître et une pour s’effacer.
export const dureeLecture = texte => Math.max(2.5, Math.round(2 * (1.5 + [...texte].length / 15)) / 2)
const lire = code => javascriptLanguage.parser.parse(code).topNode
const enfants = noeud => { const l = []; for (let n = noeud.firstChild; n; n = n.nextSibling) l.push(n); return l }

// marée() ou houle(1.5) : le motif appelé seul laisse la place à son code, pour y placer le vers.
export function deplier(code, motifs) {
  const lignes = enfants(lire(code)).filter(n => !n.name.endsWith('Comment'))
  const appel = lignes.length === 1 && lignes[0].name === 'ExpressionStatement' && lignes[0].firstChild
  if (!appel || appel.name !== 'CallExpression' || appel.firstChild.name !== 'VariableName') return code
  const texte = n => code.slice(n.from, n.to)
  const motif = motifs.find(m => m.nom === texte(appel.firstChild))
  if (!motif) return code
  if (!motif.parametres.length && !/\breturn\b/.test(motif.corps)) return motif.corps
  const valeurs = enfants(appel.lastChild).filter(n => !['(', ')', ','].includes(n.name)).map(texte)
  const attend = /\bawait\b/.test(motif.corps)
  return (attend ? 'await (async ' : '(') + '(' + motif.parametres.map(p => p.nom).join(', ') + ') => {\n' + motif.corps + '\n})(' + valeurs.join(', ') + ')'
}

function toutDeplier(code, motifs) {
  for (let i = 0; i < 5; i++) {
    const plus = deplier(code, motifs)
    if (plus === code) break
    code = plus
  }
  return code
}
// Après l’image de départ de chaque motif envoyé vers l’écran.
function entrees(code) {
  const places = []
  lire(code).cursor().iterate(({ node: n }) => {
    if (n.name !== 'CallExpression') return
    const [membre, args] = [n.firstChild, n.lastChild]
    if (membre.name !== 'MemberExpression' || code.slice(membre.lastChild.from, membre.lastChild.to) !== 'out') return
    if (!/^\(\s*(o0)?\s*\)$/.test(code.slice(args.from, args.to))) return
    let tete = membre.firstChild
    while (tete?.name === 'CallExpression' && tete.firstChild.name === 'MemberExpression') tete = tete.firstChild.firstChild
    if (tete?.name === 'CallExpression') places.push(tete.to)
  })
  return places.sort((a, b) => b - a)
}
// Pose un texte après l’image de départ, sur sa propre ligne, pour que le motif reste lisible.
function poser(code, places, texte, duree) {
  const complet = places.reduce((c, p) => c.slice(0, p) + '\n  .layer(' + texte + fondu(duree) + ')' + (/^\s*\n/.test(c.slice(p)) ? '' : '\n  ') + c.slice(p), code)
  if (/\bvu = time;/.test(code)) return complet
  const debut = enfants(lire(code)).find(n => n.to >= places.at(-1)).from
  return complet.slice(0, debut) + 'vu = time; ' + complet.slice(debut)
}

// Rend '' si rien, dans ce code, n’envoie d’image à l’écran.
export function avecVers(code, motifs, vers) {
  code = toutDeplier(code, motifs)
  const places = entrees(code)
  return places.length ? poser(code, places, 'src(s3)', dureeLecture(vers)) : ''
}

// ——— « code affiché » : le code dans s2, le vers dans s3, deux images que l’artiste compose avec Hydra.
const PORTE_CODE = /\bsrc\(\s*s2\s*\)/

// Un code qui place déjà s2 reste tel que l’artiste l’a composé. Rend '' si rien ne va à l’écran.
// La durée est celle du vers. Sans vers, celle du code, 10 secondes au plus.
export function avecCode(code, motifs = [], vers = '') {
  const duree = vers ? dureeLecture(vers) : Math.min(10, dureeLecture(aLire(code)))
  code = toutDeplier(code, motifs)
  const places = entrees(code)
  if (!places.length) return ''
  if (PORTE_CODE.test(code)) return code
  const leVers = vers && !/\bsrc\(\s*s3\s*\)/.test(code) ? '.layer(src(s3))' : ''
  return poser(code, places, 'src(s2).color(1, 1, 1, 0.45)' + leVers, duree)
}

// Ce que le public lit : le motif, sans commentaire, sans le reste du code, ni le morceau qui pose le texte.
export function aLire(code) {
  const arbre = lire(code), places = entrees(code), retraits = []
  const lignes = enfants(arbre).filter(n => !n.name.endsWith('Comment') && (!places.length || places.some(p => p > n.from && p <= n.to)))
  arbre.cursor().iterate(({ node: n }) => {
    if (n.name.endsWith('Comment')) retraits.push([n.from, n.to])
    if (n.name !== 'CallExpression' || n.firstChild.name !== 'MemberExpression') return
    const { firstChild: membre, lastChild: args } = n
    if (code.slice(membre.lastChild.from, membre.lastChild.to) === 'layer' && /\bsrc\(\s*s[23]\s*\)/.test(code.slice(args.from, args.to))) retraits.push([membre.firstChild.to, n.to])
  })
  const nettoyer = ({ from, to }) => {
    let texte = '', i = from
    for (const [a, b] of retraits.sort((x, y) => x[0] - y[0])) if (a >= i && b <= to) { texte += code.slice(i, a); i = b }
    return (texte + code.slice(i, to)).replace(/\s+/g, ' ').replace(/ \./g, '.').trim()
  }
  return lignes.map(nettoyer).filter(Boolean).join(' ')
}

const fonctionsDe = code => new Set([...code.matchAll(/(\w+)\s*\(/g)].map(m => m[1]).filter(n => n !== 'src' && n !== 'out'))
// Le code joué face à celui du souffleur. S’ils n’ont plus aucune fonction en commun, l’artiste a écrit autre chose.
export function confronter(code, motifs, lien) {
  const joue = aLire(code), seul = { vers: '', lignes: [['', joue]] }
  if (!lien) return seul
  const souffle = aLire(lien.origine), deplie = aLire(toutDeplier(lien.origine, motifs))
  if (joue === souffle || joue === deplie) return { vers: lien.vers, lignes: [['souffleur', joue]] }
  const siennes = fonctionsDe(joue)
  if (!lien.direct && ![...fonctionsDe(souffle), ...fonctionsDe(deplie)].some(f => siennes.has(f))) return seul
  return { vers: lien.vers, lignes: [['souffleur', souffle], ['joué', joue]] }
}

// Écrit le code qui met une image à la place de la scène, sous « // image », avant le motif.
// Une photo est immobile : elle ondule comme la scène de départ, et davantage avec les graves. L’agrandissement cache les bords que l’ondulation découvre.
export function ecrireImage(texte, nom) {
  const bloc = '// image\ns0.initImage(' + JSON.stringify(nom) + ')\nsrc(s0).scale(1.16).modulate(noise(2, 0.12), a0(0.05, 0.03)).out(o1)'
  const deja = texte.match(/^\/\/ image\n(?:.*\S.*(?:\n|$))*/m)
  const motif = texte.lastIndexOf('\n// motif\n') + 1
  const debut = deja ? deja.index : motif || texte.trimEnd().length
  const avant = texte.slice(0, debut) + (deja || motif || !debut ? '' : '\n\n')
  const apres = deja ? '\n' + texte.slice(debut + deja[0].length) : motif ? '\n\n' + texte.slice(debut) : '\n'
  return { texte: avant + bloc + apres, place: avant.length + bloc.length }
}
