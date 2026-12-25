import assert from 'node:assert/strict'
import {Scene,Matrix4,Group} from 'three'
import {addTraffic} from '../traffic.js'
import {dunkinPoliceParking} from '../policeSites.js'
import {makeSantaSleigh} from '../santaSleigh.js'
import {carDiscsClear} from '../vehicleContact.js'
import {islands} from '../business/oaks/islands.js'
import {recoveryLanes} from '../business/oaks/turnarounds.js'
import {laneBias} from '../bardstown.js'
import parking from '../data/parking.json' with {type:'json'}

// Check the actual poses drawn by the game. A fleet refresh may renumber
// instances, so follow each car by proximity between consecutive frames.
function fleet(roads,sleigh){
  const scene=new Scene(),police=[],matrix=new Matrix4()
  const traffic=addTraffic(scene,roads,parking,{sleigh,santaRandom:()=>0,policeParking:dunkinPoliceParking,policeRandom:()=>0,
    makePoliceCruiser(){const model=new Group();police.push(model);return model}})
  const meshes=['Sedans','SUVs','Pickups'].map(name=>scene.getObjectByName(name))
  function step(x,z,dt){
    traffic(x,z,dt)
    const cars=[]
    for(const m of meshes)for(let i=0;i<m.count;i++){
      m.getMatrixAt(i,matrix)
      const e=matrix.elements
      if(e[13]>0)cars.push({kind:m.name,x:e[12],z:e[14],dx:-e[8],dz:-e[10]})
    }
    for(const c of police)if(c.visible)
      cars.push({kind:'police',x:c.position.x,z:c.position.z,dx:-Math.sin(c.rotation.y),dz:-Math.cos(c.rotation.y)})
    return cars
  }
  return {traffic,step}
}

// Use the largest pickup footprint, including its corners. Check the bed's
// round base and the taper to the smaller cap beneath its concrete lip.
function checkClear(index,island,car,entry){
  const {x,z,dx,dz}=car,{name,center:[cx,cz],radius,tip}=island
  for(const t of [-1.65,0,1.65])assert(!index.hit(x+t*dx,z+t*dz,.98),name+' obstructed lane')
  const u=tip?tip[0]-island.x:0,v=tip?tip[1]-island.z:0,k=tip?1-.58/Math.hypot(u,v):0
  for(let t=0;t<=(tip?1:0);t+=.125){
    const a=island.x+t*k*u-x,b=island.z+t*k*v-z
    const end=Math.max(0,Math.abs(a*dx+b*dz)-2.58),side=Math.max(0,Math.abs(a*dz-b*dx)-.98)
    assert(Math.hypot(end,side)>radius*(1-t)+.58*t+.16,name+' clipped island')
  }
  if(entry)for(const l of [-2.58,2.58])for(const w of [-.98,.98]){
    const a=x-cx+l*dx-w*dz,b=z-cz+l*dz+w*dx
    assert(Math.hypot(a,b)<11||index.nearest(cx+a,cz+b,true).d<entry.width/2,name+' left paving')
  }
}

function runStreet(index,island,roads){
  const {name,center:[x,z]}=island,key=island.center.join()
  const street=roads.filter(r=>r.name===name)
  const end=street.find(r=>[r.p[0],r.p.at(-1)].some(p=>p.join()===key))
  let entry,observer
  if(end){
    const [a,b]=end.p[0].join()===key?end.p[1]:end.p.at(-2),len=Math.hypot(x-a,z-b)
    entry={dx:(x-a)/len,dz:(z-b)/len,width:end.width,straight:len-2.8}
    observer=[x+50*entry.dx,z+50*entry.dz]
    // Check the initial reset and blocked-lane retries in either direction.
    const lanes=[...recoveryLanes(index.nearest(x,z,true))]
    assert(lanes.length>=4,name+' missing recovery lanes')
    for(const h of lanes)for(const dir of [-1,1]){
      const bias=laneBias(h.r,h.x,h.z,h.dx*dir)*dir
      const u=h.x-h.dz*bias,v=h.z+h.dx*bias,a=Math.atan2(-dir*h.dx,-dir*h.dz)
      const nearest=index.nearest(u,v,true)
      assert(nearest.r===end&&nearest.d<2&&Math.hypot(u-x,v-z)>10&&carDiscsClear(u,v,a,index.hit),
        name+' reset off-road or in a planted bed')
    }
  }else{
    assert(street.some(r=>!r.oneway&&r.p[0].join()===r.p.at(-1).join()),name+' lost surveyed loop')
    observer=name==='Ashford Drive'?[x,z+35]:[x+50,z]
  }
  const {step}=fleet(street)
  let previous=[],finished=false
  for(let frame=0;frame<320;frame++){
    const current=step(...observer,frame?.1:0).filter(c=>Math.hypot(c.x-x,c.z-z)<15)
    for(const c of current){
      const p=previous.find(o=>c.kind===o.kind&&Math.hypot(c.x-o.x,c.z-o.z)<2)
      const a=c.x-x,b=c.z-z,r=Math.hypot(a,b)
      if(r<12)checkClear(index,island,c,entry)
      const along=entry&&a*entry.dx+b*entry.dz
      if(entry&&r<9.4){
        assert(r>5,name+' cut across turn')
        if(p)assert(Math.hypot(c.x-p.x,c.z-p.z)<.54&&Math.hypot(c.dx-p.dx,c.dz-p.dz)<.18,name+' jumped on bend')
        for(const other of current)if(other!==c&&other.dx*c.dx+other.dz*c.dz>0)
          assert(Math.hypot(other.x-c.x,other.z-c.z)>5.2,name+' overtook a slower car on the bend')
        if(along< -5&&along> -entry.straight){
          // The inside rear corner must clear an oncoming pickup's lane.
          const side=Math.abs(a*entry.dz-b*entry.dx)
          const reach=2.58*Math.abs(c.dx*entry.dz-c.dz*entry.dx)+.98*Math.abs(c.dx*entry.dx+c.dz*entry.dz)
          assert(side>reach,name+' pickups overlap at the entrance')
        }
      }
      const radial=(a*c.dx+b*c.dz)/r
      c.entered=p?.entered||r>12&&radial<-.9
      c.around=p?.around||c.entered&&(entry?along>5:r<8)
      if(c.around&&r>12&&radial>.9)finished=true
    }
    previous=current
  }
  assert(finished,name+' traffic must enter, turn and drive back out')
  return !!entry
}

export function checkOaksTraffic(index,roads){
  let turns=0
  for(const i of islands)if(runStreet(index,i,roads))turns++
  assert.equal(turns,13)
  assert.equal(islands.length-turns,2)

  // Watch a real pickup and a quick cruiser turn on the complete network.
  // Santa must keep moving independently through the event's last frame.
  const island=islands.find(i=>i.name==='Twelve Oaks Drive'),[x,z]=island.center
  const sleigh=makeSantaSleigh(),winter=fleet(roads,sleigh),normal=fleet(roads)
  const passing=new Set()
  for(let i=0;i<200;i++){
    if(i===120)winter.traffic.retireSanta()
    const prev=sleigh.position.clone(),dt=i?.1:0
    const cars=winter.step(x-50,z,dt)
    assert.deepEqual(cars,normal.step(x-50,z,dt),'Santa changed Twelve Oaks traffic')
    if(i&&i<120)assert(!sleigh.visible&&!sleigh.position.equals(prev),'Santa stalled or jumped into view')
    for(const c of cars)if(Math.hypot(c.x-x,c.z-z)<7.5)passing.add(c.kind)
  }
  assert(passing.has('Pickups')&&passing.has('police'),'Missing pickup or cruiser on Twelve Oaks Drive')

  const road=roads.find(r=>r.p.at(-1).join()===island.center.join())
  // Face approaching traffic on the arc, one radian before the far side.
  const [u,v]=road.p.at(-2),angle=Math.atan2(z-v,x-u)+1
  const pose={x:x+6.75*Math.cos(angle),z:z+6.75*Math.sin(angle),a:Math.PI-angle}
  // Stop normally, directly after a jump, or 10 cm beyond the arrival guard.
  for(const offset of [null,0,.1]){
    const traffic=addTraffic(new Scene(),[road])
    if(offset===null)traffic(pose.x,pose.z)
    else traffic.arrive({...pose,x:pose.x+offset*Math.sin(pose.a),z:pose.z+offset*Math.cos(pose.a)})
    let waited=false,resumed=false
    for(let i=0;i<420;i++){
      traffic(pose.x,pose.z,1/30,pose.a)
      assert(carDiscsClear(pose.x,pose.z,pose.a,traffic.hit),'Traffic hit stopped player on turnaround')
      waited ||= traffic.hit(pose.x,pose.z,4)
    }
    for(let i=0;i<240;i++){
      traffic(pose.x+15,pose.z,1/30,pose.a)
      resumed ||= !carDiscsClear(pose.x,pose.z,pose.a,traffic.hit)
    }
    assert(waited&&resumed,'Twelve Oaks traffic must resume when the player moves')
  }
  console.log('Checked 13 Twelve Oaks turns, 2 surveyed loops, Santa, police and stopped-player clearance.')
}
