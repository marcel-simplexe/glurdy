// Tous les moteurs rendent du texte. Aucun n’est cru : verifier() passe après eux.
import { Wllama } from '@wllama/wllama'
import wasmComprime from 'glurdy:wasm'
import { consigne, grammaire } from './langage.js'

export const POIDS = {
  nom: 'Qwen2.5-Coder 1.5B',
  octets: 1117320768,
  url: 'https://huggingface.co/Qwen/Qwen2.5-Coder-1.5B-Instruct-GGUF/resolve/f86cb2c1fa58255f8052cc32aeede1b7482d4361/qwen2.5-coder-1.5b-instruct-q4_k_m.gguf'
}
const CACHE = 'glurdy-poids'
const TEMPERATURE = 0.9, JETONS = 120

export function preparer({ vers, fiches, fonctions, courte, lexique }) {
  const liens = fiches.map(f => '« ' + f.mot + ' » : ' + f.code).join('\n')
  return [
    { role: 'system', content: consigne(fonctions, courte, lexique) },
    { role: 'user', content: (liens ? 'Associations de l’artiste, à prolonger sans les recopier :\n' + liens + '\n\n' : '') + 'Vers : ' + vers }
  ]
}
const nettoyer = texte => texte.replace(/```\w*/g, '').trim()

export async function poidsPresents() {
  try { return !!(await (await caches.open(CACHE)).match(POIDS.url)) } catch { return false }
}
export async function effacerPoids() { await caches.delete(CACHE) }

export async function telechargerPoids(progres, signal) {
  const reponse = await fetch(POIDS.url, { signal })
  if (!reponse.ok) throw Error('Hugging Face répond ' + reponse.status)
  let recus = 0
  const compte = new TransformStream({ transform(bloc, sortie) {
    recus += bloc.byteLength
    progres(recus / POIDS.octets)
    sortie.enqueue(bloc)
  } })
  const cache = await caches.open(CACHE)
  await cache.put(POIDS.url, new Response(reponse.body.pipeThrough(compte)))
  if (recus !== POIDS.octets) {
    await cache.delete(POIDS.url)
    throw Error('téléchargement incomplet')
  }
}

async function adresseWasm() {
  const flux = new Blob([Uint8Array.from(atob(wasmComprime), c => c.charCodeAt(0))]).stream().pipeThrough(new DecompressionStream('gzip'))
  const blob = await new Response(flux).blob()
  return new Promise((ok, non) => {
    const lecteur = new FileReader()
    lecteur.onload = () => ok(lecteur.result.replace(/^data:[^;,]*/, 'data:application/wasm'))
    lecteur.onerror = () => non(lecteur.error)
    lecteur.readAsDataURL(blob)
  })
}

export async function moteurNavigateur(etat, { fonctions, lexique }) {
  const reponse = await (await caches.open(CACHE)).match(POIDS.url)
  if (!reponse) throw Error('poids absents')
  etat('chargement du souffleur…')
  const muet = () => {}
  const w = new Wllama({ default: await adresseWasm() }, { suppressNativeLog: true, logger: { debug: muet, log: muet, warn: muet, error: console.error } })
  w.setCompat(null)
  await w.loadModel([await reponse.blob()], { n_ctx: 2048 })
  const demander = (messages, reste) => w.createChatCompletion({ messages, temperature: TEMPERATURE, max_tokens: JETONS, cache_prompt: true, ...reste })
  etat('mise en route du souffleur…')
  await demander(preparer({ vers: '', fiches: [], fonctions, lexique, courte: true }), { max_tokens: 1 })
  return {
    nom: POIDS.nom + ' dans le navigateur', distant: null, courte: true,
    async ecrire(messages, fonctions, signal) {
      const r = await demander(messages, { grammar: grammaire(fonctions), abortSignal: signal })
      return nettoyer(r.choices[0].message.content ?? '')
    },
    fermer: () => w.exit()
  }
}

// Ollama, LM Studio et la plupart des services distants parlent le même protocole.
export function adresseValide(texte) {
  const url = new URL(texte)
  const local = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname)
  if (url.protocol !== 'https:' && !(url.protocol === 'http:' && local)) throw Error('adresse https attendue')
  if (url.username || url.password) throw Error('ne pas mettre d’identifiant dans l’adresse')
  return { base: url.href.replace(/\/+$/, ''), hote: url.host, local }
}
export async function listerModeles(base, cle) {
  const r = await fetch(base + '/models', { headers: cle ? { Authorization: 'Bearer ' + cle } : {} })
  if (!r.ok) throw Error('réponse ' + r.status)
  return (await r.json()).data.map(m => m.id)
}
export function moteurHttp({ base, hote, local }, modele, cle) {
  return {
    nom: modele + ' · ' + hote, distant: local ? null : hote, courte: false,
    async ecrire(messages, fonctions, signal) {
      const r = await fetch(base + '/chat/completions', { method: 'POST', signal,
        headers: { 'Content-Type': 'application/json', ...(cle ? { Authorization: 'Bearer ' + cle } : {}) },
        body: JSON.stringify({ model: modele, messages, temperature: TEMPERATURE, max_tokens: JETONS }) })
      if (!r.ok) throw Error(hote + ' répond ' + r.status)
      return nettoyer((await r.json()).choices?.[0]?.message?.content ?? '')
    },
    fermer() {}
  }
}
