import assert from 'node:assert/strict'
import {searchPlaces} from '../map.js'
import places from '../data/places.json' with {type:'json'}

// Enter selects result zero. Search must not change the saved landmark order.
const landmarks=places.slice(0,35)
const amphitheater=landmarks[9],bank=places.find(p=>p.name==='WesBanco')
assert.equal(amphitheater.name,'WesBanco Amphitheater')
assert.equal(bank.address,'279 N Bardstown Rd')
for(const query of ['WesBanco','  wES-Banco  ','Wes Banco']){
  assert.equal(searchPlaces(places,query)[0],bank)
}
for(const query of ['WesBanco Amphitheater','WesBanco Amph','WesB']){
  assert.equal(searchPlaces(places,query)[0],amphitheater)
}
assert.deepEqual(places.slice(0,35),landmarks)
assert.deepEqual(searchPlaces(places,'  ',landmarks),landmarks)
assert.equal(searchPlaces(places,'police station')[0],landmarks[30])
assert.equal(searchPlaces(places,'Landis Lane trailer park')[0].name,'Live Oaks')
assert.equal(searchPlaces(places,'trailer park').length,1)
for(const [query,name] of [
  ...['Mt. Washington Community Ministries','Food pantry','275 Snapp'].map(q=>[q,'Mount Washington Community Ministries']),
  ['12 Oaks','Twelve Oaks'],
  ['Shelter Insurance','Shelter Insurance'],
  ['East Bullitt Animal Clinic','East Bullitt Animal Clinic']
])assert.equal(searchPlaces(places,query)[0].name,name)
for(const query of ['The Village','Village subdivision']){
  assert.equal(searchPlaces(places,query)[0].name,'The Village')
}

// Duplicate names and other matches keep their relative order, including streets.
const branches=places.filter(p=>p.name==='Dollar General')
assert.deepEqual(searchPlaces(places,'Dollar General'),branches)
const alias={name:'Shop',aliases:'Main'},address={name:'Diner',address:'22 Main St'}
const street={name:'Main Street'},partial={name:'Grace on Main'},exact={name:'Main'}
assert.deepEqual(searchPlaces([alias,street,partial,address,exact],'main'),
  [exact,street,alias,partial,address])
