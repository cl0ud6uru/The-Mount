import fs from 'node:fs'
import assert from 'node:assert/strict'
import {createRouter} from '../routing.js'
import {laneBias,curbParking} from '../bardstown.js'
import {worldIndex} from '../physics.js'
const read=k=>JSON.parse(fs.readFileSync('data/'+k+'.json'))
const roads=read('roads'),town=read('town'),trees=read('trees'),places=read('places')
const route=createRouter(roads),index=worldIndex(roads,town,trees)
const home=[166.58,140.38]
function safe(x,z,a){
 return [0,1.43,-1.43].every(l=>!index.hit(x+Math.sin(a)*l,z+Math.cos(a)*l,.92))
}
assert(safe(...home,1.119))
assert.equal(places.length,73)
for(const b of town){
 assert(b.p.length>=3&&b.w>0&&b.d>0&&Number.isFinite(b.angle))
 assert(b.p.every(p=>p.length===2&&p.every(Number.isFinite)))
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
console.log({kilometers:meters/1000,streetNames:new Set(roads.map(r=>r.name).filter(Boolean)).size,trees:trees.length,buildings:town.length,roofColors:town.filter(b=>b.roofColor).length,heights:town.filter(b=>b.height).length})
let farthest=0
for(const place of places){
 const {x,z}=place
 const path=route(...home,x,z)
 assert(path.length>1&&path.flat().every(Number.isFinite),place.name)
 const [u,v]=path.at(-1)
 const gap=Math.hypot(x-u,z-v)
 farthest=Math.max(gap,farthest)
 assert(gap<115,place.name+' unreachable')
 const h=place.front?index.nearest(...place.front.slice(0,2),true):index.nearest(x,z)
 const dir=h.r.oneway||-h.dx*Math.sin(1.119)-h.dz*Math.cos(1.119)>=0?1:-1
 const a=Math.atan2(-h.dx*dir,-h.dz*dir)
 const bias=h.r.oneway?0:laneBias(h.r,h.x,h.z,h.dx*dir)*dir
 const ok=[0,6,-6,12,-12,18,-18].some(t=>safe(h.x-h.dz*bias+h.dx*t,h.z+h.dx*bias+h.dz*t,a))
 assert(ok,place.name+' needs an alternate parking spot')
}
for(const [x,z,a] of curbParking){
  assert(safe(x,z,a),'Obstructed parallel parking spot '+[x,z])
}
for(const road of roads.filter(r=>r.name==='North Bardstown Road')){
  for(let i=1;i<road.p.length;i++){
    const [x,z]=road.p[i-1],[u,v]=road.p[i]
    const l=Math.hypot(u-x,v-z),dx=(u-x)/l,dz=(v-z)/l
    if(Math.min(u,x)<-57||Math.max(u,x)>378)continue
    for(let t=0;t<l;t+=1)for(const dir of [-1,1]){
      const a=x+dx*t,b=z+dz*t
      const bias=dir*laneBias(road,a,b,dx*dir)
      const cx=a-dz*bias,cz=b+dx*bias
      assert(safe(cx,cz,Math.atan2(dx,dz)), 'Obstruction on North Bardstown Rd '+[cx,cz])
    }
  }
}
console.log('Passed.',places.length,'routes and roadside arrivals,',curbParking.length,'parallel parking spots and both downtown lanes. Farthest route end from center in m',farthest)
