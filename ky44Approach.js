// Local KY 44 approach west of US 31E, by the Oakbrooke businesses.
// The KYAPED aerial shows one westbound through lane, one eastbound
// through lane, and two marked eastbound left-turn pockets at the signal.
const x0=612.1,z0=-175.38,dx=116.04,dz=-60.29,len=Math.hypot(dx,dz)
const station=(x,z)=>((x-x0)*dx+(z-z0)*dz)/len
const ramp=(u,a,b)=>Math.max(0,Math.min(1,(u-a)/(b-a)))
export const ky44Approach=r=>r.name==='Old Mill Road'&&r.ref==='KY 44'&&(
  (r.p.at(-1)[0]===728.14&&r.p.at(-1)[1]===-235.67) ||
  (r.p[0][0]===560.84&&r.p.at(-1)[0]===612.1))

export function ky44Section(u){
  const n=ramp(u,-28,1)
  const west=-3.95-5.15*n,east=3.95+3.15*n,yellow=-5.25*n
  return {west,east,yellow,pockets:n<.5?[]:[yellow+3.55*n,yellow+7.05*n]}
}

export function ky44LaneOffset(x,z,headingX){
  const u=station(x,z),{west,east,yellow}=ky44Section(u)
  // Eastbound ordinary traffic stays out of the left-turn pockets. Westbound
  // traffic uses the sole lane north of the offset yellow center divider.
  const offset=headingX>0 ? (east+yellow+7.05*ramp(u,-28,1))/2 : -(west+yellow)/2
  // Once past the stop bar, join the ordinary lane across the junction.
  const crossing=ramp(u,120,len)
  return offset+(2.09-offset)*crossing
}

export function paintKy44Approach(point,quad,p0,p1,length,surface){
  const start=station(...p0),end=station(...p1)
  if(end<=start)return
  const at=(u,d)=>point((u-start)*length/(end-start),d)
  function band(a,b,lo,hi,y,color,finish){
    a=Math.max(a,start);b=Math.min(b,end)
    if(b-a<.002)return
    const L=u=>lo(ky44Section(u)),H=u=>hi(ky44Section(u))
    quad(at(a,L(a)),at(b,L(b)),at(b,H(b)),at(a,H(a)),y,color,finish)
  }
  const line=(a,b,where,w,col)=>band(a,b,s=>where(s)-w/2,s=>where(s)+w/2,.014,col,surface.paint)
  const white=0xebe7da,gold=0xefaa3e
  // Use map-distance breakpoints even when there is no survey node at the taper.
  const breaks=[start,...[-28,1].filter(t=>t>start&&t<end),end]
  for(let i=1;i<breaks.length;i++){
    const a=breaks[i-1],b=breaks[i]
    band(a,b,s=>s.west,s=>s.east,0,0x777675,surface.road)
    for(const sign of [-1,1])line(a,Math.min(b,120),s=>s.yellow+sign*.105,.145,gold)
    line(a,Math.min(b,120),s=>s.west+.24,.14,white)
    line(a,Math.min(b,120),s=>s.east-.24,.14,white)
  }
  for(const i of [0,1]){
    const atLane=s=>s.pockets[i]??s.yellow
    for(let t=0;t<91;t+=9)line(t,t+3.2,atLane,.12,white)
    line(91,120,atLane,.14,white)
  }
  band(119.55,120,s=>s.yellow+.12,s=>s.east-.2,.016,white,surface.paint)
  // Repeated curved left arrows identify the pockets, not through lanes.
  for(const u of [27,56,91,110]){
    if(u<start||u>=end)continue
    const {yellow,pockets}=ky44Section(u)
    for(const t of [(yellow+pockets[0])/2,(pockets[0]+pockets[1])/2]){
      const ink=(...pts)=>quad(...pts.map(([a,b])=>at(u+a,t+b)),.016,white,surface.paint)
      ink([-1.65,-.10],[.58,-.10],[.58,.10],[-1.65,.10])
      ink([.45,.10],[.68,.10],[1.27,-.54],[1.1,-.68])
      ink([1.05,-.44],[1.72,-.51],[1.39,-1.06],[1.39,-1.06])
    }
  }
}
