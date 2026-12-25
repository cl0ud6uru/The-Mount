import {islands} from './islands.js'

const approachLength=12

// The surveyed centerline ends in a flower bed. For a reset near that
// end, try the open approach and follow its bends if a car blocks it.
export function* recoveryLanes(h){
  const offsets=[0,6,-6,12,-12,18,-18],{p,name}=h.r
  const island=islands.find(i=>i.name===name&&Math.hypot(i.center[0]-h.x,i.center[1]-h.z)<approachLength+18)
  const key=island?.center.join()
  const dir=!key?0:p[0].join()===key?1:p.at(-1).join()===key?-1:0
  if(!dir){
    for(const t of offsets)yield {...h,t}
    return
  }
  const points=dir>0?p:p.slice().reverse(),segments=[]
  let station=0,length=0
  for(let i=1;i<points.length;i++){
    const [x,z]=points[i-1],[a,b]=points[i],len=Math.hypot(a-x,b-z)
    if(!len)continue
    const d=Math.hypot(h.x-x,h.z-z)
    if(Math.abs(d+Math.hypot(h.x-a,h.z-b)-len)<1e-5)station=length+d
    segments.push({x,z,dx:(a-x)/len,dz:(b-z)/len,start:length,end:length+len})
    length+=len
  }
  for(const t of offsets){
    const at=Math.max(station,approachLength)+dir*t
    if(at<approachLength)continue
    const s=segments.find(s=>at<=s.end)
    if(s)yield {r:h.r,x:s.x+s.dx*(at-s.start),z:s.z+s.dz*(at-s.start),dx:dir*s.dx,dz:dir*s.dz,t:0,turnaround:true}
  }
}

// Keep the surveyed edges and their spawn weights. Their final metres on
// each side of a dead end become the lead-in and lead-out of a turn. Only
// the additional distance needs a private, non-spawning traffic edge.
export function connectTurnarounds(vertices){
  for(const {center} of islands){
    const hub=vertices.get(center.join(','))
    if(hub?.exits.length!==1)continue
    const exit=hub.exits[0]
    const entry=exit.b.exits.find(e=>e.b===hub&&e.road===exit.road)
    if(!entry||entry.len<9.6)continue

    // In coordinates along and right of the entry lane, the turn starts
    // at (-lead,offset). A right bend tangent to the circle around the
    // island turns into a left sweep, mirrored on the way back out.
    const {dx,dz,offset}=entry
    // Leave room for both pickups' inside corners as they pass at the
    // entrance. A shorter approach needs a smaller sweep around the bed.
    const lead=Math.min(approachLength,entry.len),bend=9.5,speed=4.5
    const r=Math.hypot(lead,offset+bend)-bend
    const angle=Math.atan2(lead,offset+bend),arc=bend*angle
    const half=arc+r*(Math.PI/2+angle)
    function pose(v,d,sign){
      // A spawn can start less than one braking distance from the bed.
      if(d<0){
        if(sign>0)v.speed=Math.min(v.speed,Math.sqrt(speed*speed-11*d))
        return
      }
      v.speed=Math.min(v.speed,speed)
      const a=d<arc?d/bend:angle-(d-arc)/r
      const c=Math.cos(a),s=Math.sin(a)
      if(d<arc){
        // Apply the bend on top of locate's normal survey-joint smoothing.
        const along=bend*s-d,right=sign*bend*(1-c)
        v.x+=dx*along-dz*right
        v.z+=dz*along+dx*right
        const x=v.dx,z=v.dz
        v.dx=c*x-sign*s*z
        v.dz=c*z+sign*s*x
      }else{
        v.x=hub.x-r*(dx*s+dz*c*sign)
        v.z=hub.z-r*(dz*s-dx*c*sign)
        v.dx=dx*c*sign-dz*s
        v.dz=dz*c*sign+dx*s
      }
    }
    const link={...entry,a:hub,dx:-dz,dz:dx,len:2*(half-lead),speed,via:exit}
    entry.turnIn=lead
    entry.via=link
    entry.turn=v=>pose(v,v.dist-entry.len+lead,1)
    link.turn=v=>pose(v,lead+Math.min(v.dist,link.len-v.dist),v.dist<link.len/2?1:-1)
    exit.turn=v=>pose(v,lead-v.dist,-1)
  }
}
