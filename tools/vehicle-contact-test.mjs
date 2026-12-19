import assert from 'node:assert/strict'
import {carDiscsClear,escapesTraffic,hitsTrafficCar,resolveCarMotion} from '../vehicleContact.js'

const lengths=[2.25,2.35,2.58],dt=1/90
const obstacle={x:0,z:0,dx:0,dz:-1,kind:0}
const pose=(x,z,a=0)=>({x,z,a})
const resolve=(a,b,gas,obstacles=[obstacle],scenery=()=>false)=>{
  const staticClear=p=>carDiscsClear(p.x,p.z,p.a,scenery)
  const clear=p=>staticClear(p)&&carDiscsClear(p.x,p.z,p.a,
    (x,z,r)=>obstacles.some(o=>hitsTrafficCar(o,x,z,r,lengths[o.kind])))
  return resolveCarMotion({from:a,to:b,gas,dt,clear,staticClear,
    escapes:(from,to)=>escapesTraffic(obstacles,lengths,from,to)})
}
assert.deepEqual(resolve(pose(8,8),pose(8,7.9),1),pose(8,7.9),'normal clear driving stays unchanged')
assert.equal(resolve(pose(0,4.65),pose(0,4.55),1),null,'a new overlap from a collision is still blocked')
assert.equal(resolve(pose(0,4.2),pose(0,4.1),1),null,'holding forward cannot drive through an overlapped bumper')
assert.equal(resolve(pose(0,4.2),pose(0,4.2),0),null,'a stopped car does not move without input')

let rear=pose(0,4.2)
for(let i=0;i<23;i++){
  const next=resolve(rear,pose(0,rear.z+.05),-1)
  assert(next&&next.z>rear.z,'reverse can progressively clear the embedded bumper')
  if(next.escaping)assert(next.z-rear.z<=.02+1e-7,'overlap recovery is limited to a normal small substep')
  rear=next
}
assert(rear.z>4.6,'reverse eventually restores normal motion without exiting the car')

const side=pose(1.7,0),next=resolve(side,pose(1.7,.015),-1)
assert(next?.escaping&&next.x>side.x,'a sideways traffic overlap can separate while the driver backs out')
assert.equal(resolve(side,pose(1.7,.015),-1,[obstacle],x=>x>1.705),null,'never slip through nearby scenery')
assert.equal(resolve(side,pose(1.7,.015),-1,[obstacle,{...obstacle,x:3.57}]),null,'never escape one vehicle by entering another')
assert(!escapesTraffic([obstacle],lengths,side,pose(1.62,0)),'deeper overlap is blocked')
console.log('Checked traffic collision rejection, bounded reverse and sideswipe recovery, and scenery/traffic clearance.')
