import {islands} from './islands.js'

const tau=Math.PI*2
const names=new Set([...islands.map(i=>i.name),'Cedar Point Drive','Oak Creek Drive',
  'Oak Park Drive','Oak Valley Drive','Walter Road'])
const ends=new Map(islands.map(i=>[i.center.join(),i]))
export const length=([x,z],[u,v])=>Math.hypot(x-u,z-v)
export const mix=([x,z],[u,v],t)=>[x+(u-x)*t,z+(v-z)*t]
const turn=(a,b)=>(b-a+tau)%tau

// Follow one side of the road all the way around a block. At a junction
// take the next arm in angular order. Each arm belongs to just one walk.
// The small triangular splitter islands have curbs but no footways.
export function oaksBlocks(roads){
  const nodes=new Map()
  function node(p){
    const key=p.join()
    if(!nodes.has(key))nodes.set(key,{p,arms:[],end:ends.get(key)})
    return nodes.get(key)
  }
  function arm(a,b){
    const angle=bearing(a.p,b.p)
    a.arms.push({a,b,angle})
  }
  for(const {name,type,p} of roads){
    if(!names.has(name)||type==='service'||!p.length||!length(p[0],p.at(-1)))continue
    let points=p
    if(name==='Walter Road')points=p.slice(p.findIndex(v=>v[0]<2141))
    if(name==='Twelve Oaks Drive')points=[mix(p[1],p[2],.19),...p.slice(2)]
    // The survey has complete loops at these ends. Use their centers
    // for the outer walk, leaving the routing polylines untouched.
    if(name==='White Oak Court'||name==='Ashford Drive'&&p.at(-1)[1]>500)
      points=[...p.slice(0,-1),islands.find(i=>i.name===name).center]
    let a=node(points[0])
    for(const p of points.slice(1)){
      const b=node(p)
      arm(a,b)
      arm(b,a)
      a=b
    }
  }
  for(const {arms} of nodes.values())arms.sort((a,b)=>a.angle-b.angle)
  const blocks=[]
  for(const {arms} of nodes.values())for(const first of arms){
    if(first.used)continue
    const corners=[]
    let edge=first,perimeter=0
    do{
      edge.used=true
      const {a,b}=edge
      perimeter+=length(a.p,b.p)
      const i=b.arms.findIndex(e=>e.b===a)
      const next=b.arms[(i+1)%b.arms.length]
      corners.push({p:b.p,junction:b.arms.length>2,terminal:b.arms.length===1,end:b.end})
      edge=next
    }while(edge!==first)
    blocks.push({corners,perimeter})
  }
  return blocks
}

const bearing=([x,z],[u,v])=>Math.atan2(v-z,u-x)

// A tight junction can consume a short survey segment. Keep the next
// usable vertex on that side to avoid a folded curb or backward slab.
function simplify(corners,offset,small){
  const path=small?corners.filter(c=>c.junction):corners.slice()
  const radius=11+offset-3.3
  for(let pass=0;pass<corners.length;pass++){
    const count=path.length
    const result=path.map((c,i)=>{
      const a=path.at(i-1).p,b=path[(i+1)%count].p
      const from=bearing(c.p,a),to=bearing(c.p,b),gap=turn(from,to)
      const d=c.end?Math.sqrt(radius*radius-offset*offset):
        c.terminal?0:offset/Math.tan(gap/2)
      const extra=!c.junction||gap>=2.75?0:
        Math.min(offset>5?2.3:3.4,(small?.75:2.9)/Math.tan(gap/2))
      return {...c,from,to,d,extra}
    })
    let skip=-1
    for(let i=0;i<count;i++){
      const j=(i+1)%count,a=result[i],b=result[j]
      const left=length(a.p,b.p)-a.d-b.d-.12
      if(left>=a.extra+b.extra)continue
      if(left<.35&&!small){
        if(!a.terminal&&!a.junction)skip=i
        else if(!b.terminal&&!b.junction)skip=j
        if(skip!==-1)break
      }
      const k=Math.max(0,left/(a.extra+b.extra||1))
      a.extra*=k
      b.extra*=k
    }
    if(skip===-1)return result
    path.splice(skip,1)
  }
  return []
}

// Angles are measured from the east towards the south. The land is
// always to the same side of an outline, including around a return bulb.
export function outline({corners,perimeter},offset,fill){
  const walk=offset>5,points=[]
  if(walk&&perimeter<100)return points
  for(const {p:[x,z],from,to,d,extra:cut,terminal,end} of simplify(corners,offset,perimeter<100)){
    const at=(a,d,s)=>[x+d*Math.cos(a)-s*Math.sin(a),z+d*Math.sin(a)+s*Math.cos(a)]
    // Preserve both wing angles at the entrance. The short slabs already
    // under each arch are part of the entry site. Narrow them to meet the
    // public path before the first driveway on either side.
    if(walk&&x<922.3){
      if(x===922.2){
        if(Math.cos(from)>0)points.push([918.49,-65.19],[914.05,-65.13],
          [909.96,-65.33],[908.23,-66.37],[906.57,-68.026],null)
        else points.push([920.85,-87.28],[923.45,-85.34],[925.74,-81.41],
          [927.31,-78.96],[929.58,-77.04])
      }
      continue
    }
    // Cedar Point Drive extends across the fork to a planted loop.
    // The east side of the court follows the outer edge of the bay.
    if(x===1439.78&&Math.sin(from)<0&&Math.sin(to)>0){
      if(walk)points.push([1451.99,348.09],[1451.72,349.22],[1452.31,350.06],[1453.69,350.42],
        [1457.37,351.15],[1460.27,353.85],[1462.16,356.54],[1463.15,359.74],
        [1462.73,362.91],[1461.11,366.43],[1458.84,369.16],[1454.34,371.58],
        [1450.83,372.27],[1446.66,371.74],[1442.36,370.28],[1439.48,369.52],[1438.2,370.01])
      else points.push([1448.39,346.68],[1448.1,347.63],[1448.18,348.73],[1451,350.33],
        [1453.83,352],[1457,354.5],[1458.5,356.67],[1459.5,359],[1459.17,361.67],
        [1458,364.33],[1456.17,366.5],[1453.5,367.83],[1450.67,368.5],[1447.33,368],
        [1444.17,366.67],[1441.5,364.5],[1439.62,363.24],[1438.55,363.36],[1437.45,363.95])
      continue
    }
    if(terminal){
      if(!end){
        points.push(at(from,0,offset),null,at(from,0,-offset))
        continue
      }
      const r=11+offset-3.3,angle=Math.asin(offset/r),count=walk?52:48
      // The walk bends away from the Willow Wood pond as it joins the circle.
      if(walk&&end.name==='Willow Wood Drive')
        points.push([1640.81,-217.08],[1640.87,-219.03],[1640.73,-220.76],
          [1640.36,-222.29],[1639.74,-223.62],[1638.84,-224.73])
      const bend=Math.atan2(Math.sin(to-from),Math.cos(to-from))
      for(let i=0;i<=count;i++)points.push(at(from+angle+(tau-angle*2+bend)*i/count,r,0))
      continue
    }
    const center=at(from,d,offset)
    // Leave space for the perpendicular bays in the clubhouse parking lot.
    if(walk&&Math.sin(from)>0){
      if(x===1843.87)center[0]+=.9
      if(x===1841.33||x===1835.18)center[0]+=1.9
    }
    if(cut<.25){
      points.push(center)
      continue
    }
    const a=at(from,d+cut,offset),b=at(to,d+cut,-offset)
    points.push(a)
    const angle=turn(from,to),r=cut*Math.tan(angle/2)
    for(let i=1;i<=6;i++){
      const t=i/6
      // Round each curb with a circular fillet. A quadratic can double
      // back on itself along the inside of a narrow splitter island.
      const v=from+(angle-Math.PI)*t
      const q=[a[0]+r*(Math.sin(v)-Math.sin(from)),a[1]+r*(Math.cos(from)-Math.cos(v))]
      if(fill)fill(center,points.at(-1),q)
      points.push(q)
    }
  }
  return points
}
