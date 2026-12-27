// Les textes de Récital et d’Atelier. Même allure, même place.
import { EditorView, WidgetType, Decoration, keymap, drawSelection, placeholder } from '@codemirror/view'
import { EditorState, StateEffect, StateField, Prec } from '@codemirror/state'
import { defaultKeymap, history, historyKeymap, indentWithTab } from '@codemirror/commands'
import { javascript } from '@codemirror/lang-javascript'
import { HighlightStyle, syntaxHighlighting, bracketMatching } from '@codemirror/language'
import { tags as t } from '@lezer/highlight'

const allure = EditorView.theme({
  '&': { height: '100%', color: '#fff', backgroundColor: 'transparent', fontSize: 'inherit' },
  '&.cm-focused': { outline: 'none' },
  '.cm-scroller': { fontFamily: 'inherit', lineHeight: '1.5', overflow: 'auto' },
  '.cm-content': { padding: '0', caretColor: '#fff' },
  '.cm-line': { width: 'fit-content', minWidth: '2px', maxWidth: '100%', padding: '0 .5rem', backgroundColor: 'rgba(0,0,0,.55)' },
  '.cm-cursor': { borderLeftColor: '#fff', borderLeftWidth: '2px' },
  '&.cm-focused .cm-selectionBackground, .cm-selectionBackground': { backgroundColor: 'rgba(120,160,255,.55) !important' },
  '&.cm-focused .cm-matchingBracket': { backgroundColor: 'rgba(255,255,255,.3)' },
  '.cm-placeholder': { color: '#ddd' }
}, { dark: true })
const poesie = EditorView.theme({ '&': { fontSize: '1.35rem' }, '.cm-content': { fontFamily: 'Georgia, "Times New Roman", serif' } })
const petite = EditorView.theme({ '&': { height: 'auto', fontSize: '1rem' }, '& .cm-scroller .cm-content': { fontFamily: 'ui-monospace, Menlo, Consolas, monospace' },
  '.cm-line': { backgroundColor: 'transparent', padding: '0' } })
const couleurs = syntaxHighlighting(HighlightStyle.define([
  { tag: [t.number, t.bool], color: '#ffd479' },
  { tag: [t.string, t.regexp], color: '#a8f0a0' },
  { tag: [t.keyword, t.operatorKeyword], color: '#ff9ecb' },
  { tag: [t.function(t.variableName), t.function(t.propertyName), t.propertyName], color: '#9fdcff' },
  { tag: t.comment, color: '#c9c9c9', fontStyle: 'italic' }
]))
const commun = nom => [history(), drawSelection(), allure, EditorView.lineWrapping, EditorView.contentAttributes.of({ 'aria-label': nom, spellcheck: 'false' })]
const touches = liste => Prec.highest(keymap.of(liste.map(([key, run]) => ({ key, run: v => run(v) !== false, preventDefault: true }))))
const base = keymap.of([indentWithTab, ...defaultKeymap, ...historyKeymap])
const creer = (parent, doc, extensions, change) => new EditorView({ parent, state: EditorState.create({ doc, extensions: [
  ...extensions, base, EditorView.updateListener.of(u => u.docChanged && change?.(u))] }) })

export const texteDe = vue => vue.state.doc.toString()
export function remplacer(vue, texte, selection) {
  vue.dispatch({ changes: { from: 0, to: vue.state.doc.length, insert: texte }, selection, scrollIntoView: !!selection })
}

// Écrit `apres` à la place de `avant`, en ne touchant qu’à ce qui change : le curseur reste où il est.
export function reecrire(vue, place, avant, apres) {
  if (avant === apres || vue.state.sliceDoc(place, place + avant.length) !== avant) return
  let a = 0, b = 0
  while (a < avant.length && avant[a] === apres[a]) a++
  while (b < avant.length - a && avant.at(-1 - b) === apres.at(-1 - b)) b++
  vue.dispatch({ changes: { from: place + a, to: place + avant.length - b, insert: apres.slice(a, apres.length - b) } })
}

export function editeurCode(parent, doc, { ligne, bloc, tout, change }) {
  return creer(parent, doc, [...commun('Motif'), javascript(), couleurs, bracketMatching(),
    touches([['Mod-Enter', v => { const l = v.state.doc.lineAt(v.state.selection.main.head); ligne(l.text, l.from) }],
      ['Alt-Enter', v => bloc(...blocCourant(v))], ['Mod-Shift-Enter', tout]])], change)
}
export function editeurTexte(parent, doc, { nom, change, jouer }) {
  return creer(parent, doc, [...commun(nom), javascript(), couleurs, touches(jouer ? [['Mod-Enter', () => { jouer() }]] : [])], change)
}
export const ligneCourante = ({ state }) => state.doc.lineAt(state.selection.main.head).number
function blocCourant({ state }) {
  let a = state.doc.lineAt(state.selection.main.head).number, b = a
  while (a > 1 && state.doc.line(a - 1).text.trim()) a--
  while (b < state.doc.lines && state.doc.line(b + 1).text.trim()) b++
  const { from } = state.doc.line(a)
  return [state.sliceDoc(from, state.doc.line(b).to), from]
}

// Les propositions s’ouvrent sous le vers. Chacune est un petit texte modifiable.
const placer = StateEffect.define({ map: (v, m) => v === null ? null : m.mapPos(v) })
class Zone extends WidgetType {
  constructor(dom) { super(); this.dom = dom }
  eq(autre) { return autre.dom === this.dom }
  toDOM() { return this.dom }
  ignoreEvent() { return true }
}
export function editeurPoeme(parent, { soumettre, jouer, jouerVers, modifier, choisir, change }) {
  const zone = document.createElement('div')
  zone.className = 'propositions'
  const place = StateField.define({
    create: () => Decoration.none,
    update(deco, tr) {
      deco = deco.map(tr.changes)
      for (const e of tr.effects) if (e.is(placer)) {
        deco = e.value === null ? Decoration.none
          : Decoration.set(Decoration.widget({ widget: new Zone(zone), block: true, side: 1 }).range(e.value))
      }
      return deco
    },
    provide: f => EditorView.decorations.from(f)
  })
  const vue = creer(parent, '', [Prec.high(poesie), ...commun('Vers'), place, placeholder('un vers, puis Entrée'),
    EditorView.theme({
      '.propositions': { padding: '.3rem 0 .6rem 1.2rem', fontSize: '1rem', fontFamily: 'ui-monospace, Menlo, Consolas, monospace' },
      '.proposition': { display: 'flex', flexWrap: 'wrap', gap: '0 .8rem', width: 'fit-content', maxWidth: '100%', padding: '.1rem .6rem', margin: '0 0 3px',
        backgroundColor: 'rgba(0,0,0,.55)', borderLeft: '3px solid transparent' },
      '.proposition.choisie': { backgroundColor: 'rgba(0,0,0,.85)', borderLeftColor: '#fff' },
      '.proposition .cm-editor': { minWidth: '4rem', maxWidth: '100%' },
      '.origine': { color: '#ddd', fontStyle: 'italic' },
      '.proposition button': { visibility: 'hidden' },
      '.proposition.choisie button': { visibility: 'visible' }
    }),
    touches([
      ['Enter', v => {
        const l = v.state.doc.lineAt(v.state.selection.main.head)
        if (!v.state.selection.main.empty || v.state.selection.main.head !== l.to || !l.text.trim()) return false
        v.dispatch({ changes: { from: l.to, insert: '\n' }, selection: { anchor: l.to + 1 }, scrollIntoView: true, effects: placer.of(l.to) })
        soumettre(l.text.trim())
      }],
      ['Mod-Shift-Enter', () => { jouerVers() }], ['Alt-Enter', () => { modifier() }], ['Mod-Enter', () => { jouer() }], ['Mod-ArrowDown', () => { choisir(1) }], ['Mod-ArrowUp', () => { choisir(-1) }]
    ])], change)
  return { vue, zone, fermer: () => vue.dispatch({ effects: placer.of(null) }), mesurer: () => vue.requestMeasure() }
}
export function editeurMotif(parent, doc, { jouer, jouerVers, modifier, choisir, change }) {
  return creer(parent, doc, [Prec.high(petite), ...commun('Motif proposé'), javascript(), couleurs,
    touches([['Mod-Shift-Enter', () => { jouerVers() }], ['Alt-Enter', () => { modifier() }], ['Mod-Enter', () => { jouer() }], ['Mod-ArrowDown', () => { choisir(1) }], ['Mod-ArrowUp', () => { choisir(-1) }]])], change)
}
