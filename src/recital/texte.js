// Faire entrer le vers dans l’image, avec le seul langage d’Hydra : la scène dépose le vers dans s3,
// et ce code le superpose à l’image de départ, avant les transformations du motif.
import { javascriptLanguage } from '@codemirror/lang-javascript'

const ENTREE = '.layer(src(s3))'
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

// Rend '' si rien, dans ce code, n’envoie d’image à l’écran.
export function avecVers(code, motifs = []) {
  for (let i = 0; i < 5; i++) {
    const plus = deplier(code, motifs)
    if (plus === code) break
    code = plus
  }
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
  return places.length ? places.sort((a, b) => b - a).reduce((c, p) => c.slice(0, p) + ENTREE + c.slice(p), code) : ''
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
