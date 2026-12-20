import assert from 'node:assert/strict'
import {villageHomes,villageLots} from '../business/village/index.js'
import {grounds} from '../business/village/paths.js'
import {villageStreets} from '../villageStreets.js'
import {shift} from '../business/kit.js'
import {localParking} from '../business/grounds.js'
import {vacant} from '../business/occupancy.js'
import {carDiscsClear,hitsTrafficCar} from '../vehicleContact.js'
import parking from '../data/parking.json' with {type:'json'}
import places from '../data/places.json' with {type:'json'}

// A corner house can face a different street from the one its drive joins.
// Check the pavement in the actual facade frame, including side garages.
export function checkVillage(index,roads){
  const streets=new Set(['Village Lane','Shawnee Circle','Cherokee Circle'])
  const gateway=places.find(p=>p.name==='The Village')
  assert(gateway?.inbound,'Face into the neighborhood at fast travel')
  const [x,z,u,v]=gateway.front
  assert.equal(index.nearest(x,z,true).r.name,'Village Lane')
  assert.equal(index.nearest(u,v,true).r.name,'Village Lane')
  assert(u>x&&v<z,'Look east along Village Lane from North Bardstown')
  const seen=new Set()
  const cars=[...localParking,...parking.filter(p=>!vacant(...p))]
    .filter(([x,z])=>x> -460&&x< -50&&z> -1240&&z< -830)
    .map(([x,z,a])=>({x,z,dx:Math.sin(a),dz:Math.cos(a)}))
  const blocked=(x,z,r)=>index.hit(x,z,r)||cars.some(car=>hitsTrafficCar(car,x,z,r,2.58))
  let walls=0,drives=0,walks=0
  for(const home of villageHomes){
    const key=home.x+','+home.z
    assert(!seen.has(key),'Repeated Village home '+key)
    seen.add(key)
    assert(home.blocks.length&&home.doors.length,'Missing Village house or entrance '+key)
    for(const [x,z,w,d] of home.blocks){
      const p=shift(home,x,z)
      assert(w>0&&d>0&&index.hit(p.x,p.z,.1),'Missing Village wall collider '+key+' at '+[x,z])
      walls++
    }
    for(const [x,z,w,h,,face=0] of home.garages??[]){
      const onWall=home.blocks.some(([u,v,width,depth])=>Math.abs(face)===1
        ? Math.abs(x-u-face*width/2)<.03&&Math.abs(z-v)+w/2<=depth/2+.03
        : Math.abs(z-v-(face===2?-1:1)*depth/2)<.03&&Math.abs(x-u)+w/2<=width/2+.03)
      assert(onWall&&w>0&&h>0,'Detached garage opening '+key+' at '+[x,z])
    }
    // The center can reach the curb while one corner of the flared slab
    // still ends in the grass. Inspect both corners of the last panel.
    let mouth
    grounds({tree(){},patch(points,y){if(y===.011)mouth=points.slice(2)}},home)
    assert.equal(mouth?.length,2,'Missing driveway apron '+key)
    for(const [x,z] of mouth){
      const p=shift(home,x,z),road=index.nearest(p.x,p.z,true)
      const overlap=road.r.width/2-road.d
      assert(streets.has(road.r.name)&&overlap>=0&&overlap<.82,'Disconnected or overlong driveway '+key)
    }
    for(const field of ['drive','drive2','walk']){
      const path=home[field]
      if(!path&&field==='drive2')continue
      const driving=field!=='walk'
      assert(path?.length>=2,'Missing '+field+' at '+key)
      // Start at the garage with room for the nose of the car. Carry
      // that allowance across short panels before testing every bend.
      let distance=0
      for(let i=1;i<path.length;i++){
        const [x,z]=path[i-1],[u,v]=path[i]
        const len=Math.hypot(u-x,v-z),a=home.angle+Math.atan2(u-x,v-z)
        assert(len>0&&Number.isFinite(len),'Invalid '+field+' segment at '+key)
        const skip=driving?Math.max(0,2.6-distance):0
        distance+=len
        if(len<=skip)continue
        const n=Math.ceil((len-skip)*5)
        for(let j=0;j<=n;j++){
          const t=(skip+(len-skip)*j/n)/len,p=shift(home,x+(u-x)*t,z+(v-z)*t)
          assert(driving?carDiscsClear(p.x,p.z,a,blocked):!blocked(p.x,p.z,.31),
            'Blocked Village '+field+' at '+key+' near '+[p.x.toFixed(2),p.z.toFixed(2)])
        }
      }
      if(driving){assert(distance>=3,'Short driveway '+key);drives++}
      else walks++
    }
  }
  assert.equal(seen.size,56,'The Village house count')
  // Trace the actual sidewalk mesh, including the bends around both
  // intersections. This catches posts or trees planted in a footpath.
  let sidewalk=0
  villageStreets(roads,()=>{},(a,b,c,d,y)=>{
    // Exclude the small beveled infill at the inside of each corner.
    if(y!==.004||Math.hypot(c[0]-b[0],c[1]-b[1])<1)return
    const x=(a[0]+d[0])/2,z=(a[1]+d[1])/2
    const dx=(b[0]+c[0])/2-x,dz=(b[1]+c[1])/2-z
    const len=Math.hypot(dx,dz),n=Math.max(1,Math.ceil(len*5))
    sidewalk+=len
    for(let j=0;j<=n;j++)assert(!blocked(x+dx*j/n,z+dz*j/n,.31),'Blocked Village sidewalk near '+[x,z])
  },villageLots)
  assert(sidewalk>1800,'Missing part of the Village sidewalk network')
  console.log('The Village',seen.size,'homes,',walls,'solid blocks,',drives,'driveways,',walks,'walks and',(sidewalk/1000).toFixed(2),'km of sidewalks')
}
