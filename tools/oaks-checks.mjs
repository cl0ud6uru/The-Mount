import assert from 'node:assert/strict'
import {buildings,roads} from '../town.js'
import {oaksHomes,oaksLots} from '../business/oaks/index.js'
import {siteFor,siteFrame} from '../business/index.js'
import {shift,turn} from '../business/kit.js'
import {grounds} from '../business/village/paths.js'
import {surface} from '../pavement.js'
import {localParking} from '../business/grounds.js'
import {curbParking} from '../bardstown.js'
import {vacant} from '../business/occupancy.js'
import {carDiscsClear,hitsTrafficCar} from '../vehicleContact.js'
import parking from '../data/parking.json' with {type:'json'}
import places from '../data/places.json' with {type:'json'}
import {oaksPonds} from '../water.js'

const key=b=>b.x+','+b.z

// A cul-de-sac has only one public approach. Never count the end of
// a road segment at a through junction as a turnaround apron.
const degree=new Map()
for(const {type,p} of roads)if(type!=='service')for(const [i,q] of p.entries()){
  const id=q.join()
  degree.set(id,(degree.get(id)??0)+Number(i>0)+Number(i<p.length-1))
}

// A wide garage can span the flush rear walls of two adjoining wings.
function checkGarage(h,[x,z,w,height,,face=0]){
  const side=Math.abs(face)===1,center=side?z:x
  const spans=[]
  for(const [u,v,width,depth,y] of h.blocks){
    const gap=side?x-u-face*width/2:z-v-(face===2?-1:1)*depth/2
    if(Math.abs(gap)>.03||height>y+.03)continue
    spans.push(side?[v-depth/2,v+depth/2]:[u-width/2,u+width/2])
  }
  let edge=center-w/2
  for(const [a,b] of spans.sort((a,b)=>a[0]-b[0]))if(a<=edge+.03)edge=Math.max(edge,b)
  assert(w>0&&height>0&&edge>=center+w/2-.03,'Detached garage at '+key(h)+' near '+[x,z])
}

function checkApron(index,h){
  let mouth
  grounds({tree(){},patch(p,y){if(y===.011)mouth=p.slice(2).map(([x,z])=>shift(h,x,z))}},h)
  assert.equal(mouth?.length,2,'Missing driveway apron at '+key(h))
  const [a,b]=mouth,x=(a.x+b.x)/2,z=(a.z+b.z)/2
  const road=index.nearest(x,z,true).r
  // At a round end the apron is tangent to the circle, so the two
  // corners are slightly farther from its center than the midpoint.
  const half=Math.hypot(a.x-b.x,a.z-b.z)/2
  for(const [u,v] of [road.p[0],road.p.at(-1)]){
    if(degree.get(u+','+v)!==1)continue
    if(Math.abs(Math.hypot(x-u,z-v)-10.5)<.82&&
      mouth.every(p=>Math.abs(Math.hypot(p.x-u,p.z-v)-Math.hypot(10.5,half))<.82))return
  }
  // The Cedar Point fork extends beyond the survey's street centerline.
  if(h.x===1458.87&&h.z===391.07){
    assert(road.name==='Cedar Point Court'&&Math.hypot(x-1453.74,z-367.11)<.65,'Disconnected Cedar Point fork')
    return
  }
  for(const p of mouth){
    const {r,d}=index.nearest(p.x,p.z)
    if(r.type==='service'&&r.service==='driveway'&&d<=r.width/2+.01)continue
    const near=index.nearest(p.x,p.z,true),overlap=near.r.width/2-near.d
    assert(overlap>=0&&overlap<.82,'Disconnected or overlong driveway at '+key(h))
  }
}

export function checkOaks(index){
  const homes=new Set(oaksHomes),seen=new Set(),town=new Map(buildings.map(b=>[key(b),b]))
  assert.equal(oaksHomes.length,227,'Twelve Oaks homes')
  assert.equal(oaksLots.length,232,'Twelve Oaks homes, clubhouse and four outbuildings')
  for(const id of ['1051,382.59','994.62,142.58','1253.78,129.36','1381.38,440.41'])
    assert(!town.has(id),'Obsolete Twelve Oaks footprint '+id)
  const cars=[...localParking,...curbParking,...parking.filter(p=>!vacant(...p))]
    .filter(([x,z])=>x>730&&x<2200&&z> -360&&z<800)
    .map(([x,z,a])=>({x,z,dx:Math.sin(a),dz:Math.cos(a)}))
  const blocked=(x,z,r)=>index.hit(x,z,r)||cars.some(car=>Math.abs(car.x-x)<4&&hitsTrafficCar(car,x,z,r,2.58))
  let walls=0,drives=0,walks=0
  function path(frame,points,drive,label,allowance=0){
    assert(points?.length>=2,'Missing '+label)
    let distance=0
    for(let i=1;i<points.length;i++){
      const [x,z]=points[i-1],[u,v]=points[i],len=Math.hypot(u-x,v-z)
      assert(len>0&&Number.isFinite(len),'Invalid segment in '+label)
      const skip=Math.max(0,allowance-distance)
      distance+=len
      if(len<=skip)continue
      const n=Math.ceil((len-skip)*4),a=frame.angle+Math.atan2(u-x,v-z)
      for(let j=0;j<=n;j++){
        const t=(skip+(len-skip)*j/n)/len,p=shift(frame,x+t*(u-x),z+t*(v-z))
        if(drive?!carDiscsClear(p.x,p.z,a,blocked):blocked(p.x,p.z,.31))
          assert.fail('Blocked '+label+' near '+[p.x.toFixed(2),p.z.toFixed(2)])
      }
    }
    assert(distance>allowance,'Short '+label)
  }
  for(const h of oaksLots){
    const id=key(h),b=town.get(id),site=siteFor(h)
    assert(!seen.has(id),'Duplicate Twelve Oaks site '+id)
    seen.add(id)
    assert(b&&site?.open&&site.draw&&site.plan&&site.collide&&h.blocks.length,'Unregistered site '+id)
    assert(Math.abs(siteFrame(site,b).angle-h.angle)<.0001,'Incorrect facade angle '+id)
    for(const [x,z,w,d,,,shape] of h.blocks){
      const p=shift(h,x,z)
      assert(w>0&&d>0&&index.hit(p.x,p.z,.1),'Missing wall collider at '+id+' near '+[x,z])
      if(shape==='bow'){
        // A rounded bay must stop a walker at the nose while leaving
        // both outer corners of the original rectangle clear.
        for(const offset of [.24-w/2,0,w/2-.24]){
          const q=shift(h,x+offset,z+d/2-.24)
          assert.equal(index.hit(q.x,q.z,.07),offset===0,'Bay collision at '+id)
        }
        assert(h.windows.some(win=>win[6].includes('bow')),'Missing bow windows at '+id)
      }
      walls++
    }
    if(!homes.has(h))continue
    assert(b.type==='house'&&h.doors.length,'Missing residence or entrance '+id)
    for(const garage of h.garages??[]){
      checkGarage(h,garage)
      const [x,z,,,,face=0]=garage,p=shift(shift(h,x,z,face*turn),0,2.6)
      assert(carDiscsClear(p.x,p.z,p.angle,blocked),'Blocked garage apron '+id)
      assert([-1.8,1.8,-2.8,2.8].some(d=>{
        const q=shift(p,d,0)
        return !blocked(q.x,q.z,.31)
      }),'No room to exit the car at '+id)
    }
    checkApron(index,h)
    // Allow room for the nose at the closed garage. Carry that distance
    // across short panels, then test all the way to the road.
    for(const name of h.drive2?['drive','drive2']:['drive']){
      path(h,h[name],true,name+' at '+id,2.6)
      drives++
    }
    path(h,h.walk,false,'front walk at '+id)
    walks++
  }
  assert.equal(walks,227,'Missing or repeated Twelve Oaks home')
  for(const id of ['1758,207','1953.8,-131.7','2093.59,-35.04','2123.14,-60.59'])
    assert(seen.has(id),'Missing infill or Walter Road home '+id)

  const destination=places.find(p=>p.name==='Twelve Oaks')
  assert(destination?.inbound,'Missing inbound Twelve Oaks destination')
  const [x,z,u,v]=destination.front
  assert(index.nearest(x,z,true).r.name==='Twelve Oaks Drive'&&Math.hypot(u-909.56,v+80.5)<1,
    'Face the stone gates on arrival')
  const gate=siteFor({x:921.66,z:-32.61}),frame=siteFrame(gate)
  let arches=0,median=0,pavers=0
  gate.plan({
    patch(){},
    area(x,z,w,d,a,color,finish){
      if(finish!==surface.brick)return
      assert(w>8&&d>18,'Missing brick approach')
      const road=shift(frame,x,z,a)
      for(const offset of [-1.44,1.44])path(road,[[offset,-d/2],[offset,d/2]],true,'gate lane')
      pavers++
    },
    tree(x,z,height){
      const p=shift(frame,x,z)
      if(index.nearest(p.x,p.z,true).d>.02)return
      assert(height>4&&index.hit(p.x,p.z,.01),'Missing gateway median tree')
      median++
    },
    walk(x,z,w,d,a){
      const arch=shift(frame,x,z,a)
      for(const offset of [-.5,0,.5])path(arch,[[offset,-d/2],[offset,d/2]],false,'entry arch')
      arches++
    }
  })
  assert.deepEqual([arches,median,pavers],[2,3,1],'Gateway layout')

  // All four basins block the walker and car. A following camera can
  // swing over open water without being pushed back toward the player.
  assert.equal(oaksPonds.length,4)
  for(const [i,[px,pz]] of [[1354,121],[1609.24,-194.88],[1623.8,228.2],[2011,235]].entries()){
    const ring=oaksPonds[i]
    assert.deepEqual(ring[0],ring.at(-1),'Open pond perimeter')
    assert(index.hit(px,pz,.25)&&!index.hit(px,pz,.25,true),'Pond collision near '+[px,pz])
  }

  const club=oaksLots.find(h=>h.x===1808.6&&h.z===9.49)
  assert(club&&town.get(key(club)).type==='civic','Missing clubhouse')
  path(club,[[20.6,30],[18.55,20],[16.2,16.2],[11.8,14.3],[5.17,15.23],[.1,16.09],
    [-12,16.85],[-21,16.25],[-33.21,14.18],[-41.5,10.77],[-46.6,6.3],[-53.55,4.32],
    [-57.3,6.7],[-59.65,12.5],[-62.41,21.7]],true,'clubhouse parking loop')
  path(club,[[.08,29],[.08,6.89]],false,'clubhouse portico')
  path(club,[[-39.6,-22.15],[-35.56,-20.89],[-32.35,-18.35],[-15,-18.35],
    [-14.4,-9.3],[-11,-9.3],[1,-8.8]],false,'pool gates')
  assert.equal(town.get('1293,246')?.type,'park','Missing Cedar Point recreation area')
  const park=shift(town.get('1293,246'),0,0,1.9858268764)
  for(let i=0;i<8;i++){
    const x=-26.79+2.81*(i+.5)
    path(park,[[x,39.75],[x,30.81]],true,'Cedar Point parking bay '+(i+1))
  }
  path(park,[[-25.4,30.8],[-25.4,27.59],[14.35,27.59],[14.35,16.92],
    [10.4,16.92],[6,15.8],[6,1.16]],false,'tennis court entrance')
  path(park,[[14.35,27.59],[14.35,20.5],[24,20.5],[24,11.7],[31,9],[38,-6],[44.23,-23]],
    false,'playground and basketball court')
  for(const [b,x,z] of [[club,-20.59,-6.63],[club,-32.3,-12],[park,-4.78,1.16],
    [park,-4.78,15.8],[park,13.47,5.5],[park,21.17,2.51]]){
    const p=shift(b,x,z)
    assert(index.hit(p.x,p.z,.07),'Missing recreation collider at '+[p.x,p.z])
  }
  console.log('Twelve Oaks',homes.size,'homes,',walls,'solid blocks,',drives,'driveways,',walks,'walks, gates and amenities')
}
