import assert from 'node:assert/strict'
export default async page=>{
 const r=await page.evaluate(()=>window.first('Après la lente montée des eaux, la nuit enveloppe le quai de cuivre.'))
 assert.doesNotMatch(r.trace.prompt,/503|707/)
 assert.equal(r.plan.length,2)
 console.log(JSON.stringify(r))
}
