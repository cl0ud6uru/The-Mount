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
  ['East Bullitt Animal Clinic','East Bullitt Animal Clinic'],
  ['1984 North Bardstown Road','Gypsy Ridge Barns'],
  ['480 North Bardstown Road','Mt. Washington Garage Door Co. (2024)'],
  ['Derby Pizza','Derby City Pizza Company'],
  ['598 North Bardstown Road','KO Yoga'],
  ['Yoga studio','KO Yoga'],
  ['Southern Bloom','Southern Bloom Aesthetics'],
  ['573 North Bardstown Road','Southern Bloom Aesthetics'],
  ['Vita Infusion','Vita Vittoriosa IV Therapy & Wellness'],
  ['913 North Bardstown Road','Vita Vittoriosa IV Therapy & Wellness'],
  ['1200 N. Bardstown Road','Eastland Professional Building'],
  ['1200 North Bardstown Road Suite D','The Treatment Room'],
  ['1200 N Bardstown Rd Ste. D','The Treatment Room'],
  ['Impact Outpatient','Eastland Professional Building'],
  ['1905 North Bardstown Road','Miss Lili’s Pet Salon'],
  ['1925 North Bardstown Road','Miss Lili’s Pet Salon'],
  ['279 Landis Lane','Highland Memorial Gardens'],
  ['Lions Hall','Mount Washington Lions Club'],
  ['727 N Bardstown','Mt. Washington Animal Clinic'],
  ['Fire Station 1','Mt. Washington Fire Department'],
  ['Auto Value','Bumper to Bumper Auto Parts'],
  ['coin laundry','Wash House of Mt. Washington'],
  ['Branch library','Mt. Washington Library']
])assert.equal(searchPlaces(places,query)[0].name,name)
assert.deepEqual(searchPlaces(places,'532 North Bardstown Road').map(p=>p.name),
  ['UofL Health Primary Care Associates','Wash House of Mt. Washington'])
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
