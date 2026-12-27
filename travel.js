import {travelLanes} from './business/oaks/turnarounds.js'
import {laneBias} from './bardstown.js'
import {clamp} from './physics.js'

// Return to road has a last-resort home position. A map jump must find
// a clear lane at its destination or leave the current position intact.
export function travelPose(index,canPlace,x,z,heading,{front,inbound,recovery=null}={}){
  // Face into a neighborhood gateway even after a U-turn.
  if(inbound&&front)heading=Math.atan2(front[0]-front[2],front[1]-front[3])
  let fallback,road
  for(const h of travelLanes(index,x,z,!recovery,front)){
    if(fallback&&h.r!==road)break
    const dir=h.r.oneway||-h.dx*Math.sin(heading)-h.dz*Math.cos(heading)>=0?1:-1
    const a=Math.atan2(-h.dx*dir,-h.dz*dir)
    const bias=h.r.oneway?0:laneBias(h.r,h.x,h.z,h.dx*dir)*dir
    const u=clamp(h.x-h.dz*bias,-2990,2990),v=clamp(h.z+h.dx*bias,-3290,2990)
    if(!canPlace(u,v,a))continue
    // A legal gap can leave a bumper against the next car. Prefer the
    // adjacent start on this road if both pedals have room to work.
    if(fallback&&Math.hypot(u-fallback.x,v-fallback.z)>6.5)break
    const spot={x:u,z:v,a}
    if(!fallback){fallback=spot;road=h.r}
    const dx=Math.sin(a)*1.5,dz=Math.cos(a)*1.5
    if(canPlace(u-dx,v-dz,a)&&canPlace(u+dx,v+dz,a))return spot
  }
  return fallback||recovery
}
