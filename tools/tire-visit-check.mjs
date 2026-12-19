import assert from 'node:assert/strict'
import fs from 'node:fs'
import {roads,buildings} from '../town.js'
import {worldIndex} from '../physics.js'
import {trees} from '../scenery.js'
import {carDiscsClear} from '../vehicleContact.js'
import {createEncounterAchievements,encounters} from '../achievements.js'
import {tireVisit,tireDriveBy} from '../tireVisit.js'
const read=n=>JSON.parse(fs.readFileSync(new URL('../data/'+n+'.json',import.meta.url)))
const index=worldIndex(roads,buildings,trees)
const {front:[x,z]}=read('places').find(p=>p.name==='Tire Discounters')
const local=index.nearest(x,z),main=index.nearest(x,z,true)
const radius=encounters.find(a=>a.id==='tirelessly-waiting').radius
assert.equal(local.r.type,'service')
assert(main.d>32,'fast travel stays out of the main-road lanes')
assert(Math.hypot(tireVisit.x-x,tireVisit.z-z)>radius,'fast travel should precede the award')
const angle=Math.atan2(x-tireVisit.x,z-tireVisit.z)
for(let i=0;i<=30;i++){
  const t=i/30,u=x+(tireVisit.x-x)*t,v=z+(tireVisit.z-z)*t
  assert(!index.hit(u,v,.31),'walk-up clears fixed objects')
  assert(carDiscsClear(u,v,angle,index.hit),'drive-in clears fixed objects')
}
for(const onFoot of [false,true]){
  const awards=createEncounterAchievements({'tirelessly-waiting':()=>tireVisit},()=>({getItem:()=>null,setItem:()=>{}}))
  assert.equal(awards.check({x,z,onFoot}),undefined)
  assert.equal(awards.check({...tireVisit,onFoot})?.name,'Tirelessly Waiting')
}
assert(carDiscsClear(tireDriveBy.x,tireDriveBy.z,angle,index.hit),'drive-by center clears fixed objects')
assert(index.nearest(tireDriveBy.x,tireDriveBy.z,true).d>25,'drive-by stays away from main-road traffic')
const both=createEncounterAchievements({'tirelessly-waiting':()=>tireVisit,'tires-tomorrow':()=>tireDriveBy},()=>({getItem:()=>null,setItem:()=>{}}))
assert.equal(both.check({x,z,onFoot:false,speed:0}),undefined)
assert.equal(both.check({x,z,onFoot:false,speed:3})?.id,'tires-tomorrow')
assert.equal(both.check({...tireVisit,onFoot:false,speed:3})?.id,'tirelessly-waiting')
console.log('Tire Discounters fast travel, walk-up, drive-in and rolling awards checked.')
