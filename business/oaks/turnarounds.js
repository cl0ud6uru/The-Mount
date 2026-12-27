import {islands} from './islands.js'

const approachLength=12

// Prefer a marked entrance on a shopping aisle over a perimeter road.
// Keep the public road as a backup when the aisle is occupied.
export function* travelLanes(index,x,z,look,front){
  const [u,v]=front||[x,z],entranceIndex=look&&front?index:null
  const road=index.nearest(u,v,true),near=index.nearest(u,v)
  if(road.d>(look?Math.max(32,index.nearest(x,z).d+8):85)){
    yield* recoveryLanes(near,entranceIndex)
    return
  }
  const aisle=entranceIndex&&road.d>road.r.width/2&&near.d<=near.r.width/2
  if(aisle)yield* recoveryLanes(near,entranceIndex)
  yield* recoveryLanes(road,entranceIndex)
  if(!aisle&&near.r!==road.r)yield* recoveryLanes(near,entranceIndex)
}

// Try the nearest lane first. If it is occupied, measure retries along
// the road so a bend or dead end cannot send the car onto a lawn.
export function* recoveryLanes(h,entranceIndex=null){
  const {p,name}=h.r
  const island=islands.find(i=>i.name===name&&Math.hypot(i.center[0]-h.x,i.center[1]-h.z)<approachLength+18)
  const key=island?.center.join()
  // At a planted turnaround the centerline ends inside the flower bed.
  // Count from the island and stay on its open approach.
  const planted=key&&(p[0].join()===key||p.at(-1).join()===key)
  if(!planted)yield h
  const dir=planted&&p.at(-1).join()===key?-1:1
  const minimum=planted?approachLength:0
  const loop=!planted&&p[0].join()===p.at(-1).join()
  const points=dir>0?p:p.slice().reverse(),segments=[]
  let station=0,length=0
  for(let i=1;i<points.length;i++){
    const [x,z]=points[i-1],[a,b]=points[i],len=Math.hypot(a-x,b-z)
    if(!len)continue
    const d=Math.hypot(h.x-x,h.z-z)
    if(Math.abs(d+Math.hypot(h.x-a,h.z-b)-len)<1e-5&&
       (h.dx*(a-x)+h.dz*(b-z))*dir>len-1e-5)station=length+d
    segments.push({x,z,dx:(a-x)/len,dz:(b-z)/len,start:length,end:length+len})
    length+=len
  }
  // Try an extra car position inside the nine-metre entrance radius.
  const offsets=entranceIndex?[0,6,-6,8,-8,12,-12,18,-18]:[0,6,-6,12,-12,18,-18]
  for(const t of offsets){
    if(!planted&&!t)continue
    let at=Math.max(station,minimum)+dir*t
    if(loop)at=(at%length+length)%length
    const s=at>=minimum&&segments.find(s=>at<=s.end)
    if(s)yield {r:h.r,x:s.x+s.dx*(at-s.start),z:s.z+s.dz*(at-s.start),dx:dir*s.dx,dz:dir*s.dz}
    // A survey split beside China Cafe or First Baptist can put the
    // nearest retry on the next segment of the same two-way street.
    else if(entranceIndex&&!planted&&name&&!h.r.oneway&&h.r.type!=='service'&&Math.abs(t)<=8){
      const next=entranceIndex.nearest(h.x+t*h.dx,h.z+t*h.dz,true)
      if(next.r===h.r||next.r.name!==name||next.r.oneway||next.d>.2)continue
      if(Math.abs(next.dx*h.dx+next.dz*h.dz)<.98)continue
      if(next.r.p.some(([x,z])=>p.some(([a,b])=>x===a&&z===b)))yield next
    }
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
