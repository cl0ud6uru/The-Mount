import assert from 'node:assert/strict'
import {Scene,PerspectiveCamera} from 'three'
import {addSnow} from '../snow.js'
import {winter} from '../christmas.js'
import {addTraffic} from '../traffic.js'
import {makeSantaSleigh} from '../santaSleigh.js'
import {carDiscsClear} from '../vehicleContact.js'
import {sites,siteFrame} from '../business/index.js'

function checkGreenery(){
  // Check both states even if the machine running the build is outside
  // the holiday window. Permanent geometry must survive the change.
  for(const x of [428.83,424.26,414.13,230.36,266.19]){
    const site=sites.find(s=>s.x===x)
    function sample(active){
      winter.value=active
      let trim=0,base=0
      const m={
        place(){},face(){base++},box(){base++},sign(){},
        winterFace(a,b,c,d){
          for(const p of [a,b,c,d])if(p)assert(p.every(Number.isFinite),'Bad trim at '+x)
          trim++
        }
      }
      site.draw(m,siteFrame(site),true)
      return {trim,base}
    }
    const snow=sample(true),clear=sample(false)
    assert(snow.trim>0&&snow.base>0,'Missing decorated entrance at '+x)
    assert.deepEqual(clear,{trim:0,base:snow.base})
  }
}

export function checkChristmas(index,roads){
  const current=winter.value
  checkGreenery()
  winter.value=true
  const scene=new Scene(),camera=new PerspectiveCamera(),snow=addSnow(scene)
  const flakes=scene.getObjectByName('Snowfall')
  snow(camera,10,false)
  const count=flakes.geometry.drawRange.count
  camera.position.set(-1040,2,930)
  snow(camera,10,true)
  assert.equal(flakes.material.uniforms.time.value,10)
  assert.equal(flakes.position.x,camera.position.x)
  assert(flakes.geometry.drawRange.count>0 && flakes.geometry.drawRange.count<count)
  assert(flakes.visible)
  winter.value=false
  snow(camera,11,true)
  assert(!flakes.visible)
  winter.value=current

  const home=[166.58,140.38],starts=[]
  for(const roll of [.25,.5,.75,.999,0]){
    const sleigh=makeSantaSleigh()
    const traffic=addTraffic(new Scene(),roads,[],{sleigh,santaRandom:()=>roll})
    traffic(...home)
    const start=sleigh.position.clone()
    assert(!sleigh.visible && Math.hypot(start.x-home[0],start.z-home[1])>280)
    assert(starts.every(p=>p.distanceTo(start)>100),'Santa needs different starting blocks')
    starts.push(start)
    if(roll)continue

    // Both signal approaches are green at the simulation's initial phase.
    // Observe one lap from spawn, including the long stretches out of view.
    let length=0,downtown=false
    const previous=start.clone(),streets=new Set()
    for(let i=0;i<12000;i++){
      traffic(...home,.05)
      const {x,z}=sleigh.position
      const step=previous.distanceTo(sleigh.position)
      assert(step<.85,'Sleigh jumped at '+[x,z])
      assert(carDiscsClear(x,z,sleigh.rotation.y,index.hit),'Obstructed sleigh at '+[x,z])
      const road=index.nearest(x,z,true)
      assert(road.d<road.r.width/2+.5,'Sleigh left the street at '+[x,z])
      streets.add(road.r.name)
      assert(Math.hypot(x-home[0],z-home[1])>12,'Waiting at spawn should not unlock Santa')
      downtown ||= sleigh.visible
      previous.copy(sleigh.position)
      length+=step
      if(length>1000 && start.distanceTo(previous)<1)break
    }
    assert(downtown && streets.size>=10 && length>4000 && start.distanceTo(previous)<1,
      'Santa should complete a wide loop through downtown')
    traffic.arrive({x:previous.x+10,z:previous.z,a:0})
    assert(sleigh.visible && sleigh.position.equals(previous),'Fast travel must not reroll Santa')
    assert(traffic.hit(previous.x,previous.z),'The sleigh should be solid')
    traffic.retireSanta()
    assert(!traffic.hit(previous.x,previous.z),'No invisible sleigh blocking the road after expiry')
    traffic(...home,.1)
    assert(!sleigh.visible && !sleigh.parent)
  }
  console.log('Checked snowfall, random starts, Santa’s downtown loop and fast travel.')
}
