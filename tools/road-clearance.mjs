import assert from 'node:assert/strict'
import {laneBias} from '../bardstown.js'
import {carDiscsClear} from '../vehicleContact.js'

// Test the same nose, centre and tail as player movement. Some public roads
// continue past the playable boundary, where worldIndex deliberately blocks
// travel. Keep testing the parts of the car still inside the map.
export function checkPublicLanes(index,roads){
  const blocked=(x,z,r)=>Math.abs(x)<=2994&&z>=-3294&&z<=2994&&index.hit(x,z,r)
  const failures=[]
  let checked=0
  for(const road of roads){
    if(road.type==='service'||road.width<3)continue
    const {p,lanes,oneway,width}=road
    // On divided highways the arrival point is on the centreline of the
    // one-way carriageway. Also check both outer lanes between the stripes.
    const multiLane=lanes>2||(oneway&&lanes>1)
    const outer=multiLane?(width-1)*(lanes-1)/(2*lanes):0
    checked++
    segments:for(let i=1;i<p.length;i++){
      const [x,z]=p[i-1],[u,v]=p[i]
      const length=Math.hypot(u-x,v-z)
      if(!length)continue
      const dx=(u-x)/length,dz=(v-z)/length,heading=Math.atan2(dx,dz)
      function clear(a,b,offset){
        const cx=a-dz*offset,cz=b+dx*offset
        if(carDiscsClear(cx,cz,heading,blocked))return true
        failures.push((road.name||'Unnamed '+road.type)+' near ['+cx.toFixed(2)+', '+cz.toFixed(2)+']')
        return false
      }
      const steps=Math.ceil(length)
      for(let j=0;j<=steps;j++){
        const a=x+(u-x)*j/steps,b=z+(v-z)*j/steps
        const forward=oneway?0:laneBias(road,a,b,dx)
        if(!clear(a,b,forward))break segments
        if(!oneway&&!clear(a,b,-laneBias(road,a,b,-dx)))break segments
        if(multiLane&&(!clear(a,b,outer)||!clear(a,b,-outer)))break segments
      }
    }
  }
  assert.equal(failures.length,0,'Obstructed public lanes\n'+failures.join('\n'))
  console.log('Checked public driving lanes on',checked,'roads.')
}
