import assert from 'node:assert/strict'
export default async page=>{
  await page.evaluate(()=>document.querySelectorAll('[data-key=model]').forEach(n=>n.remove()))
  await assert.rejects(page.evaluate(()=>window.first('la nuit après le flot')),/Ressource absente/)
  assert.deepEqual(await page.evaluate(()=>window.timings),{})
}
