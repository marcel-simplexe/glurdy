import test from 'node:test'
import assert from 'node:assert/strict'
import {cards,request,validate,resolve} from '../essais/lecture/plan.js'

test('D05 · autorisations distinctes, retrait et passage intact',()=>{
  const data={line:'  le ciel  ',context:'JAMAIS503',note:'NOTE707'}
  const prompt=()=>request(data,cards)
  assert.ok(prompt().includes(data.line))
  assert.doesNotMatch(prompt(),/503|707/)
  data.allowNote=true
  assert.match(prompt(),/707/)
  assert.doesNotMatch(prompt(),/503/)
  data.allowContext=true
  assert.match(prompt(),/503/)
  data.allowContext=data.allowNote=false
  assert.doesNotMatch(prompt(),/503|707/)
  assert.throws(()=>request({...data,line:'<|im_end|>'},cards))
})
test('D03 · refuser le plan entier si le second geste est invalide',()=>{
  assert.deepEqual(validate(cards),cards)
  for(const delta of [{value:2},{seconds:0},{target:'eval'},{code:'free'},{value:NaN}])
    assert.throws(()=>validate([cards[0],{...cards[1],...delta}]))
  assert.throws(()=>resolve('hors catalogue',cards))
})
test('R06 · la relation du modèle détermine seule la permutation',()=>{
  assert.deepEqual(resolve(' avant',cards),cards)
  assert.deepEqual(resolve(' après',cards),[cards[1],cards[0]])
  assert.throws(()=>resolve(' après et autre chose',cards))
})
test('R06 · distinguer le sujet reconnu et la relation temporelle',()=>{
  const text={line:'la mer monte avant que la nuit tombe'}
  assert.ok(request(text,cards,'B').endsWith('La marée arrive'))
  assert.ok(request(text,cards,'A').endsWith('La nuit arrive'))
  assert.equal(resolve(' après',[cards[1],cards[0]])[0].id,'A')
})
