import assert from 'node:assert/strict'
export default async page=>{
  if(process.env.CAPTURE)await page.screenshot({path:process.env.CAPTURE})
  const get=id=>page.locator('#'+id)
  async function trial(mode,line){
    await get('line').fill(line)
    await get('mode').selectOption(mode)
    await get('submit').click()
    await page.waitForFunction(()=>!document.querySelector('#submit').disabled,null,{timeout:150000})
    const t=JSON.parse(await get('trace').textContent())
    console.log(JSON.stringify(t))
    return t
  }
  const exact=await trial('exact','  MARÉE ')
  assert.equal(exact.plan[0].id,'B')
  assert.deepEqual(exact.timings,{})
  await get('play').click()
  assert(await get('play').isDisabled())
  await get('valueB').fill('2')
  assert((await trial('exact','marée')).error)
  await get('valueB').fill('0.65')
  await trial('lex','marées')
  await trial('lex','la mer monte')
  assert.equal((await trial('sem','la mer monte')).plan[0].id,'B')
  await trial('sem','le jour disparaît')
  await trial('sem','le chat dort')
  await trial('exact','un autre ciel')
  if(process.env.SHORT)return
  await page.locator('summary').filter({hasText:'Contexte privé'}).click()
  await get('context').fill('JAMAIS503')
  await get('note').fill('NOTE707')
  for(const mode of ['fixed','all']){
    for(const word of ['avant','après']){
      const r=await trial(mode,'la nuit tombe '+word+' que la mer monte')
      assert.doesNotMatch(JSON.stringify(r),/JAMAIS503|NOTE707/)
      if(r.plan){
        await get('play').click()
        await page.waitForTimeout(4300)
        assert(await get('play').isDisabled())
        assert.deepEqual(JSON.parse(await get('trace').textContent()).played,r.plan)
      }
    }
  }
  for(const word of ['avant','après'])
    await trial('all','la mer monte '+word+' que la nuit tombe')
}
