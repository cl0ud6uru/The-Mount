import {createEncounterAchievements} from '../achievements.js'
import assert from 'node:assert/strict'
export function checkEncounters(){
  const values=new Map([['ky.drive.stops','[0,2]']])
  const storage=()=>({getItem:key=>values.get(key),setItem:(key,value)=>values.set(key,value)})
  let cat={x:10,z:10}
  const locations={'mr-whiskers':()=>cat,'nice-old-dudes-bp':()=>({x:40,z:50}),'biscuit-shift':()=>({x:85,z:95}),'donut-duty':()=>({x:130,z:140})}
  const a=createEncounterAchievements(locations,storage)
  assert.deepEqual(a.list(),[
    {name:'Mr. Whiskers',unlocked:false},
    {name:'The Nice Old Dudes at BP',unlocked:false},
    {name:'The Biscuit Shift',unlocked:false},
    {name:'Donut Duty',unlocked:false},
  ])
  assert.equal(a.check({x:10,z:10,onFoot:false}),undefined)
  assert.equal(a.check({x:20,z:20,onFoot:true}),undefined)
  assert.equal(a.check({x:11,z:10,onFoot:true},()=>false),undefined)
  cat={x:18,z:18}
  assert.equal(a.check({x:10,z:10,onFoot:true}),undefined)
  assert.equal(a.check({x:18,z:18,onFoot:true})?.name,'Mr. Whiskers')
  assert.equal(a.check({x:18,z:18,onFoot:true}),undefined)
  const restored=createEncounterAchievements(locations,storage)
  assert.equal(restored.check({x:18,z:18,onFoot:true}),undefined)
  assert.equal(restored.check({x:42,z:49,onFoot:true})?.name,'The Nice Old Dudes at BP')
  const priorSave=createEncounterAchievements(locations,storage)
  assert.deepEqual(priorSave.list().map(a=>a.unlocked),[true,true,false,false])
  assert.equal(priorSave.check({x:85,z:95,onFoot:false}),undefined)
  assert.equal(priorSave.check({x:90,z:95,onFoot:true}),undefined)
  assert.equal(priorSave.check({x:85,z:95,onFoot:true},()=>false),undefined)
  assert.equal(priorSave.check({x:85,z:95,onFoot:true})?.detail,
    'Before the first Blizzard, the bench is already full.')
  assert.equal(priorSave.check({x:85,z:95,onFoot:true}),undefined)
  const afterBiscuits=createEncounterAchievements(locations,storage)
  assert.deepEqual(afterBiscuits.list().map(a=>a.unlocked),[true,true,true,false])
  assert.equal(afterBiscuits.check({x:130,z:140,onFoot:false}),undefined)
  assert.equal(afterBiscuits.check({x:130,z:140,onFoot:true})?.detail,
    'No time for red-light runners. It’s donut time.')
  assert.equal(afterBiscuits.check({x:130,z:140,onFoot:true}),undefined)
  assert(createEncounterAchievements(locations,storage).list().every(a=>a.unlocked))
  assert.equal(values.get('ky.drive.stops'),'[0,2]')
  const unavailable=createEncounterAchievements(locations,()=>{throw Error('unavailable')})
  assert.equal(unavailable.check({x:42,z:49,onFoot:true})?.id,'nice-old-dudes-bp')
  assert.equal(unavailable.check({x:42,z:49,onFoot:true}),undefined)
}
