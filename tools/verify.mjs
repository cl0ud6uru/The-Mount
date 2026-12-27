import {ky44Approach,ky44Section,ky44LaneOffset,paintKy44Approach} from '../ky44Approach.js'
import './tire-visit-check.mjs'
import './place-search-check.mjs'
import './fast-travel-check.mjs'
import './police-traffic-check.mjs'
import './police-site-check.mjs'
import './flock-camera-check.mjs'
import './touch-controls-check.mjs'
import './touch-motion-check.mjs'
import './road-help-check.mjs'
import './traffic-on-foot-check.mjs'
import './camera-orbit-check.mjs'
import './camera-viewport-check.mjs'
import './feature-visibility-check.mjs'
import './packed-faces-check.mjs'
import './context-check.mjs'
import './ground-mask-check.mjs'
import {Scene,Vector3} from 'three'
import {checkEncounters} from './achievement-checks.mjs'
import {checkChristmas} from './christmas-checks.mjs'
import {addBPRegulars,bpRegulars,addDairyQueenRegulars,dqRegulars} from '../bpRegulars.js'
import {createAudio} from '../audio.js'
import {addSissyCat,catLoopSeconds,sissyCatPose} from '../sissyCat.js'
import {sidewalkSpans} from '../pedestrian.js'
import {travelPose} from '../travel.js'
import {carDiscsClear,hitsTrafficCar} from '../vehicleContact.js'
import {localParking} from '../business/grounds.js'
import {vacant} from '../business/occupancy.js'
import {dunkinPoliceParking} from '../policeSites.js'
import {checkSites} from './site-checks.mjs'
import {checkBardstown} from './bardstown-check.mjs'
import {checkVillage} from './village-checks.mjs'
import {checkOaks} from './oaks-checks.mjs'
import {checkOaksStreets} from './oaks-street-checks.mjs'
import {checkOaksTraffic} from './oaks-traffic-checks.mjs'
import {checkPublicLanes} from './road-clearance.mjs'
import {checkServiceLanes} from './service-clearance.mjs'
import {trees,additionalPoles,furniture} from '../scenery.js'
import fs from 'node:fs'
import assert from 'node:assert/strict'
import './vehicle-contact-test.mjs'
import {createRouter} from '../routing.js'
import {laneBias,curbParking} from '../bardstown.js'
import {worldIndex} from '../physics.js'
import {roads,buildings as town,buildingData} from '../town.js'
const read=k=>JSON.parse(fs.readFileSync('data/'+k+'.json'))
const places=read('places')
const route=createRouter(roads),index=worldIndex(roads,town,trees)
{
  const approaches=roads.filter(ky44Approach)
  assert.equal(approaches.length,2,'Only the west approach to the bypass uses surveyed markings')
  assert.deepEqual(ky44Section(-30).pockets,[])
  const cross=ky44Section(60);
  assert(cross.yellow-cross.west>3 && cross.yellow-cross.west<4.2,'Only one westbound lane')
  assert.equal(cross.pockets.length,2,'Two eastbound turn pockets, not two lanes each way')
  assert(ky44LaneOffset(670,-205,1)>cross.pockets.at(-1),'Eastbound traffic stays to the right of turn pockets')
  assert(-ky44LaneOffset(670,-205,-1)<cross.yellow,'Westbound traffic stays north of the divider')
  let paint=0;
  for(const r of approaches)for(let i=1;i<r.p.length;i++){
    const a=r.p[i-1],b=r.p[i],len=Math.hypot(b[0]-a[0],b[1]-a[1])
    paintKy44Approach((u,v)=>[u,v],(...args)=>{assert(args.slice(0,4).flat().every(Number.isFinite));if(args[6]===1)paint++},
      a,b,len,{road:0,paint:1})
  }
  assert(paint>20,'The surveyed section emits pavement markings')
}
checkSites(index,town)
checkVillage(index,roads)
checkOaks(index)
checkOaksStreets(index,roads)
checkOaksTraffic(index,roads)
checkPublicLanes(index,roads)
checkServiceLanes(index,roads)
checkEncounters()
checkChristmas(index,roads)
{
  const group=addBPRegulars(new Scene(),town)
  assert.equal(group.children.filter(o=>o.name.startsWith('BP regular ')).length,5)
  assert.equal(bpRegulars.filter(p=>p[3]).length,2)
  for(const [u,w] of bpRegulars){
    const {x,z}=group.localToWorld(new Vector3(u,0,w))
    const road=index.nearest(x,z)
    assert(road.d>road.r.width/2+2,'BP regular outside forecourt')
  }
}
{
  const group=addDairyQueenRegulars(new Scene(),town)
  assert.equal(group.children.filter(o=>o.name.startsWith('Dairy Queen regular ')).length,5)
  assert.equal(dqRegulars.filter(p=>p[3]).length,2)
  for(const [u,w] of dqRegulars){
    const {x,z}=group.localToWorld(new Vector3(u,0,w))
    const road=index.nearest(x,z)
    assert(road.d>road.r.width/2+3,'Dairy Queen regular too close to a drive lane')
    assert(!index.hit(x,z,.35),'Dairy Queen regular overlaps scenery')
  }
}
// Check the full walk between startup probes for posts and overhanging bumpers.
{
  const spans=sidewalkSpans(roads,index)
  assert(spans.length>=250,'Too few usable sidewalk sections')
  const stalls=[...read('parking').filter(p=>!vacant(...p)),...localParking,...curbParking,...dunkinPoliceParking]
    .map(([x,z,a])=>({x,z,dx:Math.sin(a),dz:Math.cos(a)}))
  for(const {x,z,dx,dz,distance} of spans){
    const cars=stalls.filter(c=>{
      const t=Math.min(distance,Math.max(0,(c.x-x)*dx+(c.z-z)*dz))
      return (c.x-x-t*dx)**2+(c.z-z-t*dz)**2<16
    })
    const n=Math.ceil(distance/.08)
    for(let i=0;i<=n;i++){
      const t=i*distance/n,u=x+t*dx,v=z+t*dz
      if(index.hit(u,v,.35)||cars.some(c=>hitsTrafficCar(c,u,v,.35,2.58)))
        assert.fail('Walker path blocked at '+[u,v])
    }
  }
  console.log('Checked',spans.length,'sidewalk sections for scenery and parked cars.')
}
// The tabby stays on its own collision-free parking lot loop.
for(let t=0;t<catLoopSeconds;t+=.04){
  const {x,z}=sissyCatPose(t)
  assert(!index.hit(x,z,.30),'Tabby parking lot path intersects scenery at '+[x,z])
}
{
  const scene=new Scene(),update=addSissyCat(scene),cat=scene.children[0]
  const before=cat.position.clone()
  update(.12,before)
  assert(cat.visible&&cat.position.distanceTo(before)>.05,'Tabby should walk through the lot')
  update(.12,{x:1e4,z:1e4})
  assert(!cat.visible,'Hide the tabby when far from the player')
}
// Verify default-on Web Audio never touches the device before a player gesture.
{
  let created=0,resumed=0
  const wire=()=>({value:0,connect(next){return next},start(){},setTargetAtTime(){}})
  class FakeAudioContext{
    constructor(){created++;this.state='suspended';this.sampleRate=8;this.currentTime=0;this.destination=wire()}
    createGain(){return {...wire(),gain:wire()}}
    createDynamicsCompressor(){return {...wire(),threshold:wire(),knee:wire(),ratio:wire(),attack:wire(),release:wire()}}
    createBiquadFilter(){return {...wire(),frequency:wire(),Q:wire()}}
    createBufferSource(){return {...wire(),playbackRate:wire()}}
    createBuffer(ch,size){return {duration:size/this.sampleRate,getChannelData:()=>new Float32Array(size)}}
    resume(){resumed++;this.state='running';return Promise.resolve()}
  }
  const audio=createAudio(FakeAudioContext)
  audio.update(.016,0,false,false,false)
  audio.horn();audio.bump();audio.chime()
  assert.equal(created,0,'No audio context before a gesture')
  audio.unlock()
  assert.equal(created,1,'First gesture creates an audio context')
  assert.equal(resumed,1,'First gesture starts default-on sound')
  assert.equal(audio.toggle(),false,'The mute control can turn sound off')
  audio.unlock()
  assert.equal(resumed,1,'A later gesture must not undo mute')
  assert.equal(audio.toggle(),true,'Sound can be turned back on')
}
const home=[166.58,140.38]
function safe(x,z,a){
 return [0,1.43,-1.43].every(l=>!index.hit(x+Math.sin(a)*l,z+Math.cos(a)*l,.92))
}
const headings=[1.119-Math.PI,1.119]
for(const a of headings)assert(safe(...home,a))
// The Dakota Court loop goes through the middle service bay on entry
// and around the office on the return leg. Check each entire road segment.
const oilLoop=roads.filter(r=>r.type==='service'&&r.oneway&&r.p.some(([x,z])=>Math.hypot(x+43.75,z+1099.61)<21))
assert.equal(oilLoop.length,4)
for(const {p} of oilLoop){
  for(let i=1;i<p.length;i++){
    const [x,z]=p[i-1],[u,v]=p[i],a=Math.atan2(u-x,v-z),n=Math.ceil(Math.hypot(x-u,z-v)*4)
    for(let j=0;j<=n;j++)assert(safe(x+(u-x)*j/n,z+(v-z)*j/n,a),'Blocked Valvoline loop')
  }
}
assert.equal(places.length,220)
// Food court entrance, open canopy and the walkway between the trailer
// and the island. A solid collider for the whole roof would block the path.
{
  const b=town.find(b=>b.x===-212.34&&b.z===-325.03)
  assert(b,'Missing Sissy’s footprint')
  const [x,z]=b.p[2],[u,v]=b.p[3],a=-Math.atan2(v-z,u-x)
  const at=(i,j)=>[x+i*Math.cos(a)+j*Math.sin(a),z-i*Math.sin(a)+j*Math.cos(a)]
  const walk=(i,j)=>assert(!index.hit(...at(i,j),.31),'Blocked food court walkway '+[i,j])
  // The north drive ends at the giraffe. Stop one car length before the tables.
  for(let j=23;j>=7.8;j-=.1){
    for(const i of [5.4,26.7,33.75])assert(safe(...at(i,j),a),'Blocked driveway '+[i,j])
  }
  for(let j=7.8;j>=-22;j-=.1)assert(safe(...at(33.75,j),a),'Blocked rear drive')
  for(let i=1;i<=33.75;i+=.1)walk(i,10.65)
  for(const j of [-3.58,-7])for(let i=33.75;i>=26.77;i-=.1)walk(i,j)
  for(let j=-1.45;j>=-10;j-=.1)walk(26.77,j)
  for(let j=10.6;j>=.45;j-=.1){
    walk(2.44,j);walk(12.1,j);walk(26.1,j)
  }
  for(let i=12.1;i<13.58;i+=.1)walk(i,.76)
  for(let i=16.3;i<=24.3;i+=.1)walk(i,4.46)
  for(let j=9.97;j>=9.16;j-=.08)walk(19.68,j)
  for(const [i,j] of [[19,7.5],[18,-1],[5.76,4.21],[25.12,-5.3],[20.15,14.32],[42.16,-1]])
    assert(index.hit(...at(i,j),.26),'Missing food court collision '+[i,j])
}
const models=buildingData()
checkBardstown(index,town,models)
for(const [x,z] of [[-1141.66,-1658.08],[-1132.52,-1671.6]]){
  assert(!models.some(b=>b.x===x&&b.z===z),'Obsolete Black Oak footprint on the map')
}
assert(!index.hit(-1141.66,-1658.08,.31),'Hidden house on the Black Oak lawn')
for(const b of models){
 assert(b.p.length>=3&&b.w>0&&b.d>0&&Number.isFinite(b.angle))
 assert(b.p.every(p=>p.length===2&&p.every(Number.isFinite)))
 if(b.name==="Wendy's"||b.name==="Zaxby's"){
   assert(b.w*b.d>240&&b.w*b.d<300,'Full Spring Place building footprint')
   assert(index.hit(b.x,b.z,.1),'Map outline must agree with the restaurant walls')
 }
}
// The station roofs have custom pump islands. Check the actual vehicle
// width through each lane, including both canopy ends and the approaches.
for(const [x,z,rows] of [[-147.67,-134.32,[0]],[-130.46,-129.05,[0]],[853.74,-260.33,[-10.4,-1.05,10.3]]]){
  const station=town.find(b=>b.x===x&&b.z===z)
  assert(station,'Missing gas station footprint')
  const c=Math.cos(station.angle),s=Math.sin(station.angle)
  const at=(dx,dz)=>[x+c*dx+s*dz,z-s*dx+c*dz]
  const north=x<0
  const reach=(north?station.d:station.w)/2+1.5
  for(const row of rows){
    for(let t=-reach;t<=reach;t+=.25){
      const p=north?at(row,t):at(t,row)
      assert(safe(...p,station.angle+(north?0:Math.PI/2)),'Blocked fuel lane '+p)
    }
  }
  for(const dx of north?[-2.75,2.75]:[-3.72,3.72]){
    for(const dz of north?[0]:[-15.04,-5.83,4.65,14.21])
      assert(index.hit(...at(dx,dz),.25),'Missing pump island')
  }
}
for(const [x,z] of additionalPoles){
  const near=index.nearest(x,z)
  assert(near.d>near.r.width/2+.25,'Utility pole on pavement '+[x,z])
}
// A support can live in a building model or in the street network. Both
// ends must be solid. The low point must clear vehicles on Jasper Court.
for(const [x,z,u,v,start,sag,end] of furniture.spans){
  assert(index.hit(x,z,.05)&&index.hit(u,v,.05),'Missing overhead line support '+[x,z,u,v])
  assert(Math.min(start,end)-sag>5,'Low wire over Jasper Court '+[x,z,u,v])
}
let meters=0
for(const r of roads){
 assert(r.p.length>=2)
 for(let i=1;i<r.p.length;i++){
   const [x,z]=r.p[i],[u,v]=r.p[i-1]
   assert(Math.abs(x)<=3000&&z>=-3300&&z<=3000)
   meters+=Math.hypot(x-u,z-v)
 }
}
console.log({kilometers:meters/1000,streetNames:new Set(roads.map(r=>r.name).filter(Boolean)).size,trees:trees.length,buildings:models.length,roofColors:models.filter(b=>b.roofColor).length,heights:models.filter(b=>b.height).length})
let farthest=0
for(const [i,place] of places.entries()){
 const {x,z}=place
 const [tx,tz]=place.front||[x,z]
 const path=route(...home,tx,tz)
 assert(path.length>1&&path.flat().every(Number.isFinite),place.name)
 if(place.front){
   assert(place.front.length===4&&place.front.every(Number.isFinite),place.name+' invalid street approach')
   const [u,v]=path.at(-1)
   assert(Math.hypot(tx-u,tz-v)<8,place.name+' route misses the public entrance')
 }
 // Keep the free-map pin test as well. The preferred curb can be farther
 // from the building center than the service lane behind a large store.
 const [u,v]=(place.front?route(...home,x,z):path).at(-1)
 const gap=Math.hypot(x-u,z-v)
 farthest=Math.max(gap,farthest)
 assert(gap<115,place.name+' unreachable')
 // Check the actual retry sequence, including an occupied first spot.
 // A successful fast travel should clear the route without widening it.
 const radius=i<35?Math.max(36,Math.min(index.nearest(x,z).d+10,125)):14
 for(const start of headings){
   let parked
   for(let attempt=0;attempt<2;attempt++){
     const clear=(u,v,a)=>safe(u,v,a)&&(!parked||carDiscsClear(u,v,a,(x,z,r)=>hitsTrafficCar(parked,x,z,r,2.58)))
     const spot=travelPose(index,clear,x,z,start,place)
     assert(spot,place.name+' has no clear arrival on attempt '+attempt)
     assert(Math.hypot(x-spot.x,z-spot.z)<radius||
       (place.front&&Math.hypot(tx-spot.x,tz-spot.z)<9),place.name+' left the route active')
     const dx=Math.sin(spot.a),dz=Math.cos(spot.a)
     // Check a straight departure in both directions. A parked SUV on
     // High Point and a light in the Village Lane drive used to halt it.
     if(!attempt&&['209 High Point Ct #400','351 Village Ln'].includes(place.address)){
       const cars=localParking.filter(([x,z])=>Math.hypot(x-spot.x,z-spot.z)<22)
         .map(([x,z,a])=>({x,z,dx:Math.sin(a),dz:Math.cos(a)}))
       const hit=(x,z,r)=>index.hit(x,z,r)||cars.some(c=>hitsTrafficCar(c,x,z,r,2.58))
       for(let d=-9;d<=15;d+=.25)
         assert(carDiscsClear(spot.x-d*dx,spot.z-d*dz,spot.a,hit),place.name+' blocked departure at '+d+' m')
     }
     parked={...spot,dx,dz}
   }
 }
}
for(const [x,z,a] of curbParking){
  assert(safe(x,z,a),'Obstructed parallel parking spot '+[x,z])
}
for(const road of roads.filter(r=>r.name==='North Bardstown Road')){
  for(let i=1;i<road.p.length;i++){
    const [x,z]=road.p[i-1],[u,v]=road.p[i]
    const l=Math.hypot(u-x,v-z),dx=(u-x)/l,dz=(v-z)/l
    const court=Math.min(z,v)>=-352&&Math.max(z,v)<=-249
    if(!court&&(Math.min(u,x)<-57||Math.max(u,x)>378))continue
    for(let t=0;t<l;t+=1)for(const dir of [-1,1]){
      const a=x+dx*t,b=z+dz*t
      const bias=dir*laneBias(road,a,b,dx*dir)
      const cx=a-dz*bias,cz=b+dx*bias
      assert(safe(cx,cz,Math.atan2(dx,dz)), 'Obstruction on North Bardstown Rd '+[cx,cz])
    }
  }
}
console.log('Passed.',places.length,'routes and roadside arrivals,',curbParking.length,'parallel parking spots, Sissy’s Tacos paths and Bardstown lanes. Farthest route end from center in m',farthest)
