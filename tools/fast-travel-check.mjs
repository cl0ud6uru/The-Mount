import assert from 'node:assert/strict'
import {Scene,Group} from 'three'
import {addTraffic} from '../traffic.js'
import {carDiscsClear} from '../vehicleContact.js'
import {worldIndex} from '../physics.js'
import {roads,buildings} from '../town.js'
import {trees} from '../scenery.js'
import {streetTargets,searchPlaces} from '../map.js'
import {laneBias} from '../bardstown.js'
import {recoveryLanes} from '../business/oaks/turnarounds.js'
import {travelPose} from '../travel.js'
import {dunkinPoliceParking} from '../policeSites.js'
import places from '../data/places.json' with {type:'json'}
import parking from '../data/parking.json' with {type:'json'}

const index=worldIndex(roads,buildings,trees)
// Only Return to road may fall back downtown. A blocked map destination
// must still be available for a later retry once the lane opens.
{
  const p=places.find(p=>p.address==='209 High Point Ct #400')
  const home={x:166.58,z:140.38,a:1.119-Math.PI}
  const arrive=(clear,options=p)=>travelPose(index,clear,p.x,p.z,home.a,options)
  let attempts=0
  const blocked=()=>{attempts++;return false}
  assert.equal(arrive(blocked),null)
  assert(attempts>1,'Blocked destination did not try another lane')
  const open=arrive(()=>true)
  assert(open&&Math.hypot(open.x-p.front[0],open.z-p.front[1])<1,'Expected the entrance lane')
  assert.equal(arrive(blocked,{recovery:home}),home)
  assert.notEqual(arrive(()=>true,{recovery:home}),home)
}
// The first lane can hold a car but leave no room to reverse. Prefer the
// adjacent space only when it is close and has a clear departure.
{
  const r={p:[[900,1000],[1100,1000]],oneway:true,name:'Approach'}
  const index={nearest:()=>({r,x:1000,z:1000,dx:1,dz:0,d:0})}
  const arrive=clear=>travelPose(index,clear,1000,1000,0)
  assert.equal(arrive(()=>true).x,1000)
  assert.equal(arrive(x=>x>999.5).x,1006)
  assert.equal(arrive(x=>x<1000.5).x,994)
  assert.equal(arrive(x=>x===1000||x>1010).x,1000)
}
// A shared search pin can snap to the crossing even when the centerline
// reports the right road. Check the two actual lane centers and first retry.
{
  const labels=streetTargets(roads)
  const selectable=labels.filter(p=>!p.mapOnly)
  const items=[...places,...selectable]
  assert.deepEqual(labels.filter(p=>p.mapOnly).map(p=>p.name).sort(),['Hillside View Drive','Merlot Court'])
  assert.equal(labels.length,new Set(roads.filter(r=>r.name&&r.type!=='service').map(r=>r.name)).size)
  for(const name of ['West Street','Appollo Drive','Landis Lane','Village Lane','Twelve Oaks Drive']){
    assert.equal(searchPlaces(items,name)[0],selectable.find(p=>p.name===name))
  }
  for(const p of places.filter(p=>p.inbound))assert.equal(searchPlaces(items,p.name)[0],p)
  for(const p of selectable){
    const near=index.nearest(p.x,p.z,true)
    assert.equal(near.r.name,p.name)
    assert(near.d<1e-5,p.name+' target off road')
    for(const h of [...recoveryLanes(near)].slice(0,2)){
      for(const dir of (h.r.oneway?[1]:[-1,1])){
        const bias=h.r.oneway?0:laneBias(h.r,h.x,h.z,h.dx*dir)*dir
        const x=h.x-h.dz*bias,z=h.z+h.dx*bias
        assert.equal(index.nearest(x,z,true).r.name,p.name)
        assert(carDiscsClear(x,z,Math.atan2(h.dx,h.dz),index.hit),p.name+' blocked street arrival')
      }
    }
  }
}
// Leaving this porch can put the player at Jasper Court's dead end.
// When traffic occupies that spot, the first retry must go back up the road.
{
  const end=index.nearest(191.842,-77.075,true)
  assert.equal(end.r.name,'Jasper Court')
  const lanes=[...recoveryLanes(end)]
  assert.equal(lanes.length,4)
  for(const [i,h] of lanes.entries()){
    assert(Math.abs(Math.hypot(h.x-end.x,h.z-end.z)-i*6)<1e-5)
    assert(index.nearest(h.x,h.z,true).d<1e-5,'Jasper Court retry beyond pavement')
  }
  const bend={p:[[0,0],[5,0],[5,20]]}
  const start={r:bend,x:2,z:0,dx:1,dz:0}
  const [,next]=recoveryLanes(start)
  assert.deepEqual([next.x,next.z,next.dx,next.dz],[5,3,0,1])
  const loop={p:[[0,0],[10,0],[10,10],[0,10],[0,0]]}
  const [,,back]=recoveryLanes({...start,r:loop})
  assert.deepEqual([back.x,back.z,back.dx,back.dz],[0,4,0,-1])
}
// The nearest point is at the end of Newman Way. A six-metre fallback
// beyond it can land on grass if traffic occupies the first slot.
{
  const park=places[10]
  assert.equal(park.name,'PLG Skatepark')
  const [x,z,tx,tz]=park.front
  assert.deepEqual([tx,tz],[park.x,park.z])
  const h=index.nearest(x,z,true)
  assert.equal(h.r.name,'Newman Way')
  for(const dir of [-1,1]){
    const bias=dir*laneBias(h.r,h.x,h.z,h.dx*dir)
    for(const t of [0,-6,6]){
      const u=h.x+h.dx*t-h.dz*bias,v=h.z+h.dz*t+h.dx*bias
      for(const offset of [-1.43,1.43]){
        const lane=index.nearest(u+h.dx*offset,v+h.dz*offset,true)
        assert(lane.r===h.r&&lane.d+.92<h.r.width/2,'Skatepark arrival crosses the verge')
      }
      assert(carDiscsClear(u,v,Math.atan2(h.dx,h.dz),index.hit))
    }
  }
}
const critter='Critter Connection',bullitt='Bullitt Automotive Care',spalding='Spalding Mattress Plus'
// These curbside stops are close enough that a moving vehicle remains in
// the simulation across both jumps. It can be clear at arrival yet too
// close to stop before hitting the player a fraction of a second later.
for(const [from,to,delay,heading] of [
  [critter,bullitt,2,1.119-Math.PI],[bullitt,spalding,1,1.119-Math.PI],
  [bullitt,critter,2,1.119],[spalding,bullitt,1,1.119]
]){
  for(const police of [false,true]){
    const traffic=addTraffic(new Scene(),roads,parking,{
      makePoliceCruiser:()=>new Group(),policeParking:dunkinPoliceParking,policeRandom:()=>police?0:1
    })
    let a=heading
    traffic(166.58,140.38,0)
    for(const [name,seconds] of [[from,delay],[to,3]]){
      const [tx,tz]=places.find(p=>p.name===name).front
      const h=index.nearest(tx,tz,true)
      const dir=-h.dx*Math.sin(a)-h.dz*Math.cos(a)>=0?1:-1
      const bias=laneBias(h.r,h.x,h.z,h.dx*dir)*dir
      const x=h.x-h.dz*bias,z=h.z+h.dx*bias
      a=Math.atan2(-h.dx*dir,-h.dz*dir)
      const clear=()=>carDiscsClear(x,z,a,(u,v,r)=>index.hit(u,v,r)||traffic.hit(u,v,r))
      assert(clear(),'Expected a clear arrival before jumping to '+name)
      traffic.arrive({x,z,a})
      for(let frame=0;frame<=30*seconds;frame++){
        if(frame)traffic(x,z,1/30)
        assert(clear(),'Traffic hit a stationary car at '+name+' after '+frame+' frames')
      }
    }
  }
}
// A side street feeds the lane in front of an arriving car, as at
// Meadowview. Leave room to start even after a quick exit and re-entry.
{
  const side={p:[[500,1000],[1000,1000]],type:'primary',lanes:1,oneway:true,width:6,name:'Side street'}
  const main={...side,name:'Through road',p:[[1000,1000],[1000,400]]}
  const traffic=addTraffic(new Scene(),[side,main])
  const x=1000,z=1002.5,a=0
  traffic(1000,1015)
  traffic.arrive({x,z,a})
  for(let i=0;i<450;i++){
    if(i>=5&&i<12)traffic(x+2,z,1/30,a,{x,z})
    else traffic(x,z,1/30,a)
    assert(carDiscsClear(x,z,a,traffic.hit),'Turning car crossed the parked player')
    assert(carDiscsClear(x,z-1.5,a,traffic.hit),'Turning car blocked departure')
  }
  assert(traffic.hit(994,1000),'Missing car waiting on the side street')
  let passed=false
  for(let i=0;i<120;i++){
    traffic(1000,1015,1/30,a)
    if(traffic.hit(1000,1000))passed=true
  }
  assert(passed,'Side street did not reopen after departure')
}
// Simulate a nose protruding into a cross street. The player center is
// outside the normal following lane, but the front disc is in the way.
{
  const road={p:[[500,1000],[1600,1000]],type:'primary',lanes:1,oneway:true,width:6,name:'Test road'}
  const traffic=addTraffic(new Scene(),[road])
  const x=1000,z=1002.5,a=0
  traffic(1000,1015)
  traffic.arrive({x,z,a})
  for(let i=0;i<450;i++){
    traffic(x,z,1/30)
    assert(carDiscsClear(x,z,a,traffic.hit),'A crossing car hit the front bumper after fast travel')
  }
  assert(traffic.hit(996,1000),'The crossing car should wait at the bumper')
  let passed=false
  for(let i=0;i<120;i++){
    traffic(1000,1015,1/30)
    if(traffic.hit(1000,1000))passed=true
  }
  assert(passed,'Cross traffic should resume when the player moves')
}
// The two facing rows by Snapp Street leave room to steer only with
// shorter parked cars. Observe from outside the parking spawn exclusion.
{
  const traffic=addTraffic(new Scene(),roads,parking)
  traffic(181,13)
  let occupied=0
  for(const [x,z,a] of parking){
    if(x<160||x>181||z< -1||z>23||!traffic.hit(x,z,.01))continue
    occupied++
    assert(!traffic.hit(x+2.3*Math.sin(a),z+2.3*Math.cos(a),.01),'Long car blocks the Snapp aisle at '+[x,z])
  }
  assert.equal(occupied,18,'Keep the two open bays and all occupied Snapp spaces')
}
console.log('Checked nearby fast travel in both directions, quick cruisers and crossing traffic after arrival.')
