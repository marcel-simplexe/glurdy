import { bornes } from './bornes.js'

// Le lexique dit au modèle ce que chaque fonction évoque. Il s’écrit dans Studio ; Live s’en sert sans le montrer.
//   lexique de la couleur
//   brightness : jour, éblouissement ; plus bas, nuit
const TITRE = /^lexique(?:\s[^:]*)?$/
const ENTREE = /^([A-Za-z_$][\w$]*)([^:]*?)\s+:\s+(.+)$/
const CONNUES = new Set(['vers', 'son', ...Object.keys(bornes)])

export function lireLexique(texte) {
  const entrees = [], erreurs = []
  for (const ligne of texte.split(/\r?\n/).map(l => l.trim())) {
    if (!ligne || TITRE.test(ligne)) continue
    const e = ligne.match(ENTREE)
    if (!e) erreurs.push('lexique : écrire « fonction : ce qu’elle évoque »')
    else if (!CONNUES.has(e[1])) erreurs.push('lexique : fonction inconnue, ' + e[1])
    else entrees.push({ nom: e[1], precision: e[2], sens: e[3] })
  }
  return { entrees, erreurs }
}

// Montre ce que fait la fonction d’une ligne du lexique, sur la scène en cours.
export function montrer(ligne) {
  const { entrees: [e] } = lireLexique(ligne)
  if (!e) return ''
  const fin = '.out(o0)'
  if (e.nom === 'vers') return 'src(o1).rotate(vers(0, 1, ' + (e.precision.match(/[\d.]+/g)?.at(-1) ?? 4) + '))' + fin
  if (e.nom === 'son') return 'src(o1).scale(son(0, 1, 2))' + fin
  if (e.nom === 'src') return 'src(o1)' + fin
  const { entree, args } = bornes[e.nom]
  // Le premier réglage va d’une borne à l’autre ; les autres gardent leur valeur d’Hydra.
  const mobile = args.find(p => p.min < p.max)
  const valeurs = mobile ? args.slice(0, args.indexOf(mobile) + 1).map(p => p === mobile ? 'vers(' + p.min + ', ' + p.max + ', 5)' : p.min) : []
  if (entree) valeurs.unshift(['layer', 'mask'].includes(e.nom) ? 'shape(4, 0.4, 0.1).luma(0.2)' : 'noise(4)')
  const appel = e.nom + '(' + valeurs.join(', ') + ')'
  return (['noise', 'voronoi', 'osc', 'shape', 'gradient', 'solid', 'prev'].includes(e.nom) ? '' : 'src(o1).') + appel + fin
}

// Dans un instrument de version 2, le lexique était mêlé aux fiches, en blocs titrés.
export function separer(texte) {
  const fiches = [], lexique = []
  let dedans = false, vide = true
  for (const ligne of texte.replaceAll('\r\n', '\n').split('\n')) {
    if (vide) dedans = TITRE.test(ligne.trim()) || dedans && !ligne.trim()
    ;(dedans ? lexique : fiches).push(ligne)
    vide = !ligne.trim()
  }
  const propre = l => l.join('\n').trim() && l.join('\n').trim() + '\n'
  return { fiches: propre(fiches), lexique: propre(lexique) }
}

// Lexique de départ : ce que chaque fonction évoque. Une proposition, que chaque artiste réécrit.
export const lexique = `lexique des sources
noise : brume, fumée, nuages, matière vivante
voronoi : cellules, écailles, éclats, terre craquelée
osc : vagues, rayures, battement
shape : figure nette, lune, soleil, fenêtre
gradient : aube, ciel, passage
src : ce qui est déjà là, continuer
solid : vide, silence, couleur nue
prev : l’instant d’avant, trace

lexique du mouvement
rotate : basculer, tourner, vertige
scale : approcher, s’ouvrir, souffler, s’éloigner
pixelate : oubli, ruine, détails perdus
repeat : foule, multitude, écho
repeatX : colonnes, défilé
repeatY : strates, étages
kaleid : verre, fleur, rosace, éclatement
scroll : dériver, partir
scrollX : vent, voyage, passage
scrollY : tomber, monter, pluie

lexique de la couleur
posterize : affiche, aplats durs
shift : dérèglement, étrangeté
invert : négatif, envers, renversement
contrast : tension, dureté ; plus bas, brume
brightness : jour, éblouissement ; plus bas, nuit
luma : ne garder que les lueurs
thresh : ombre chinoise, gravure
color : teinter, feu en rouge, froid en bleu
saturate : ardeur, ivresse ; plus bas, cendre
hue : humeur qui change, métamorphose
colorama : fièvre, hallucination
r : sang, feu
g : herbe, poison
b : eau, froid
a : transparence, apparition

lexique des mélanges
add : lumière ajoutée, rencontre
sub : creuser, retrancher, éclipse
layer : poser dessus, voile
blend : fondu, souvenir
mult : ombre, assombrir
diff : conflit, étincelles
mask : cacher, révéler à peine

lexique des troubles
modulate : onduler, trembler, eau, chaleur
modulateScale : respirer, cœur
modulatePixelate : poussière, désagrégation
modulateRotate : tourbillon, orage, torsion
modulateHue : reflets, irisé
modulateRepeat : foule troublée
modulateRepeatX : rideau, roseaux
modulateRepeatY : étages qui tremblent
modulateKaleid : vitrail vivant, verre qui fond
modulateScrollX : bourrasque
modulateScrollY : larmes, coulée

lexique du temps
vers, en 0.25 à 1 seconde : choc, sursaut, éclair
vers, en 2 à 6 secondes : glissement, geste
vers, en 10 à 60 secondes : lenteur, ralentir, attente, vieillir
son : pouls, cri, musique
`
