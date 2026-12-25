import {createEncounterAchievements as createAwards} from '../achievements.js'
import {christmasEndsAt} from '../christmas.js'
import assert from 'node:assert/strict'
export function checkEncounters(){
  assert.equal(christmasEndsAt,Date.UTC(2026,11,27,13))
  let now=christmasEndsAt-1
  const createEncounterAchievements=(locations,store)=>createAwards(locations,store,()=>now)
  const values=new Map([['ky.drive.stops','[0,2]']])
  const storage=()=>({getItem:key=>values.get(key),setItem:(key,value)=>values.set(key,value)})
  let cat={x:10,z:10}
  let santa
  const locations={'mr-whiskers':()=>cat,'nice-old-dudes-bp':()=>({x:40,z:50}),'biscuit-shift':()=>({x:85,z:95}),'donut-duty':()=>({x:130,z:140}),'tirelessly-waiting':()=>({x:190,z:200}),'best-pizza-in-town':()=>({x:230,z:240}),'tires-tomorrow':()=>({x:270,z:280}),'ice-cream-machine-down':()=>({x:310,z:320})}
  locations['santa-spotter']=()=>santa
  const a=createEncounterAchievements(locations,storage)
  assert.deepEqual(a.list(),[
    {name:'Mr. Whiskers',unlocked:false},
    {name:'The Nice Old Dudes at BP',unlocked:false},
    {name:'The Biscuit Shift',unlocked:false},
    {name:'Donut Duty',unlocked:false},
    {name:'Tirelessly Waiting',unlocked:false},
    {name:'Best Pizza in Town',unlocked:false},
    {name:'Tires Should Be Here Tomorrow',unlocked:false},
    {name:'Out of Soft Serve',unlocked:false},
    {name:'Santa Spotter',unlocked:false},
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
  assert.deepEqual(priorSave.list().map(a=>a.unlocked),[true,true,false,false,false,false,false,false,false])
  assert.equal(priorSave.check({x:85,z:95,onFoot:false}),undefined)
  assert.equal(priorSave.check({x:90,z:95,onFoot:true}),undefined)
  assert.equal(priorSave.check({x:85,z:95,onFoot:true},()=>false),undefined)
  assert.equal(priorSave.check({x:85,z:95,onFoot:true})?.detail,
    'Before the first Blizzard, the bench is already full.')
  assert.equal(priorSave.check({x:85,z:95,onFoot:true}),undefined)
  const afterBiscuits=createEncounterAchievements(locations,storage)
  assert.deepEqual(afterBiscuits.list().map(a=>a.unlocked),[true,true,true,false,false,false,false,false,false])
  assert.equal(afterBiscuits.check({x:130,z:140,onFoot:false}),undefined)
  assert.equal(afterBiscuits.check({x:130,z:140,onFoot:true})?.detail,
    'No time for red-light runners. It’s donut time.')
  assert.equal(afterBiscuits.check({x:130,z:140,onFoot:true}),undefined)
  const afterDonut=createEncounterAchievements(locations,storage)
  assert.deepEqual(afterDonut.list().map(a=>a.unlocked),[true,true,true,true,false,false,false,false,false])
  assert.equal(afterDonut.check({x:199,z:200,onFoot:false}),undefined)
  assert.equal(afterDonut.check({x:190,z:200,onFoot:false},()=>false),undefined)
  assert.equal(afterDonut.check({x:190,z:200,onFoot:false})?.detail,
    'Are you here for tires? Sorry, we forgot to order them.')
  assert.equal(afterDonut.check({x:190,z:200,onFoot:true}),undefined)
  const afterTires=createEncounterAchievements(locations,storage)
  assert.deepEqual(afterTires.list().map(a=>a.unlocked),[true,true,true,true,true,false,false,false,false])
  assert.equal(afterTires.check({x:230,z:240,onFoot:false}),undefined)
  assert.equal(afterTires.check({x:235,z:240,onFoot:true}),undefined)
  assert.equal(afterTires.check({x:230,z:240,onFoot:true},()=>false),undefined)
  assert.equal(afterTires.check({x:230,z:240,onFoot:true})?.name,'Best Pizza in Town')
  assert.equal(afterTires.check({x:230,z:240,onFoot:true}),undefined)
  const afterPizza=createEncounterAchievements(locations,storage)
  assert.equal(afterPizza.check({x:270,z:280,onFoot:true,speed:3}),undefined)
  assert.equal(afterPizza.check({x:270,z:280,onFoot:false,speed:0}),undefined)
  assert.equal(afterPizza.check({x:270,z:280,onFoot:false,speed:1.99}),undefined)
  assert.equal(afterPizza.check({x:275,z:280,onFoot:false,speed:3}),undefined)
  assert.equal(afterPizza.check({x:270,z:280,onFoot:false,speed:3})?.name,'Tires Should Be Here Tomorrow')
  assert.equal(afterPizza.check({x:270,z:280,onFoot:false,speed:3}),undefined)
  const afterDriveBy=createEncounterAchievements(locations,storage)
  assert.equal(afterDriveBy.check({x:310,z:320,onFoot:false}),undefined)
  assert.equal(afterDriveBy.check({x:315,z:320,onFoot:true}),undefined)
  assert.equal(afterDriveBy.check({x:310,z:320,onFoot:true},()=>false),undefined)
  assert.equal(afterDriveBy.check({x:310,z:320,onFoot:true})?.detail,'Sorry, the ice cream machine is down.')
  assert.equal(afterDriveBy.check({x:310,z:320,onFoot:true}),undefined)
  const christmas=createEncounterAchievements(locations,storage)
  const driver={x:350,z:360,onFoot:false,speed:12}
  assert.equal(christmas.check(driver),undefined)
  santa={x:350,z:372}
  assert.equal(christmas.check(driver),undefined)
  santa.z=368
  assert.equal(christmas.check(driver,()=>false),undefined)
  assert.equal(christmas.check(driver)?.name,'Santa Spotter')
  assert.equal(createEncounterAchievements(locations,storage).check(driver),undefined)
  assert(createEncounterAchievements(locations,storage).list().every(a=>a.unlocked))
  let legacySave='["back-room-special"]'
  const returning=createEncounterAchievements(locations,()=>({getItem:()=>legacySave,setItem:(_key,value)=>{legacySave=value}}))
  assert(!returning.list().some(a=>a.name==='Back Room Special'))
  assert.equal(returning.list().find(a=>a.name==='Out of Soft Serve')?.unlocked,false)
  assert.equal(returning.check({x:310,z:320,onFoot:true})?.detail,'Sorry, the ice cream machine is down.')
  assert.deepEqual(JSON.parse(legacySave),['back-room-special','ice-cream-machine-down'])
  const walker=createEncounterAchievements(locations,()=>({getItem:()=>null,setItem:()=>{}}))
  assert.equal(walker.check({x:190,z:200,onFoot:true})?.id,'tirelessly-waiting')
  assert.equal(walker.check({x:350,z:360,onFoot:true})?.id,'santa-spotter')
  assert.equal(values.get('ky.drive.stops'),'[0,2]')
  const unavailable=createEncounterAchievements(locations,()=>{throw Error('unavailable')})
  assert.equal(unavailable.check({x:42,z:49,onFoot:true})?.id,'nice-old-dudes-bp')
  assert.equal(unavailable.check({x:42,z:49,onFoot:true}),undefined)
  now=christmasEndsAt
  assert.equal(unavailable.check(driver),undefined)
  assert(!unavailable.list().some(a=>a.name==='Santa Spotter'))
  assert(createEncounterAchievements(locations,storage).list().some(a=>a.name==='Santa Spotter'&&a.unlocked))
}
