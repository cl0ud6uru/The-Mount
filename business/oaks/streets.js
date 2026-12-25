import {surface} from '../../pavement.js'
import {shift} from '../kit.js'
import {grounds} from '../village/paths.js'
import {oaksBlocks,outline,mix,length} from './blocks.js'

const verge=7.08,half=.6,curb=.094
const cement=[0xc2bbaf,0xbcb5ac,0xc1b9ad,0xbeb6a9,0xbdb4a8]
const unit=([x,z],[u,v])=>{
  const d=Math.hypot(u-x,v-z)
  return [(v-z)/d,(x-u)/d]
}
const move=([x,z],[a,b],d)=>[x+a*d,z+b*d]

// Project the curb onto the actual flared drive panels. A single circle
// at the driveway center can leave raised concrete across a skewed apron.
function entrances(roads,homes){
  const openings=[]
  function add(points,margin=.56){
    const xs=points.map(q=>q[0]),zs=points.map(q=>q[1])
    const sides=[]
    for(let i=0;i<points.length;i++){
      const a=points.at(i-1),b=points[i]
      if(length(a,b)<.0001)continue
      const n=unit(a,b),c=points[(i+1)%points.length]
      const sign=(c[0]-a[0])*n[0]+(c[1]-a[1])*n[1]>0?1:-1
      const u=sign*n[0],v=sign*n[1]
      sides.push([u,v,u*a[0]+v*a[1]-margin])
    }
    openings.push({sides,left:Math.min(...xs)-margin,right:Math.max(...xs)+margin,
      top:Math.min(...zs)-margin,bottom:Math.max(...zs)+margin})
  }
  for(const h of homes)grounds({tree(){},patch(points,y){
    if(y!==.011&&y!==.013)return
    add(points.map(([x,z])=>{
      const p=shift(h,x,z)
      return [p.x,p.z]
    }))
  }},h)
  for(const {p,type,width} of roads){
    if(type!=='service')continue
    for(let i=1;i<p.length;i++){
      const a=p[i-1],b=p[i]
      if(a[0]<740||a[0]>2250||a[1]<-345||a[1]>835||length(a,b)<.01)continue
      const n=unit(a,b),h=width/2
      add([move(a,n,h),move(b,n,h),move(b,n,-h),move(a,n,-h)])
    }
  }
  // Recreation parking in Cedar Point and the two clubhouse entrances.
  add([[1327.77,233.49],[1338.6,258.08],[1329.74,259.38],[1320.43,238.26]])
  add([[1829.5,-20.7],[1833.92,-9.25],[1826.49,-6.54],[1822.44,-17.35]])
  add([[1838.9,62.01],[1834.66,74.67],[1827.43,72.32],[1831.18,59.43]])
  return openings
}

// Find the parts of a segment outside all of the driveway mouths.
function breaks(a,b,openings){
  const left=Math.min(a[0],b[0]),right=Math.max(a[0],b[0])
  const top=Math.min(a[1],b[1]),bottom=Math.max(a[1],b[1])
  const cuts=[]
  for(const p of openings){
    if(p.right<left||p.left>right||p.bottom<top||p.top>bottom)continue
    let start=0,end=1
    for(const [u,v,t] of p.sides){
      const x=u*a[0]+v*a[1]-t,y=u*b[0]+v*b[1]-t
      if(x<0&&y<0){end=-1;break}
      if(x<0)start=Math.max(start,x/(x-y))
      if(y<0)end=Math.min(end,x/(x-y))
    }
    if(start<end)cuts.push([start,end])
  }
  return cuts.sort((a,b)=>a[0]-b[0])
}

// Miter the slab edges, even where the walk changes direction at a court.
function eachEdge(path,draw){
  const normals=path.map((p,i)=>p&&path.at(i-1)?unit(path.at(i-1),p):null)
  const joins=path.map((q,i)=>{
    if(!q)return null
    const next=normals[(i+1)%path.length],a=normals[i]??next,b=next??a
    const k=1/Math.max(.72,1+a[0]*b[0]+a[1]*b[1])
    return [(a[0]+b[0])*k,(a[1]+b[1])*k]
  })
  for(let i=0;i<path.length;i++){
    const a=path.at(i-1),b=path[i]
    if(!a||!b)continue
    const point=(t,d)=>move(mix(a,b,t),mix(joins.at(i-1),joins[i],t),d)
    draw(a,b,point)
  }
}

function wooded([x,z]){
  if(x>1695&&x<1732&&z>368&&z<404&&(z<387||x>1725.5))return true
  const angle=Math.atan2(x-2003.54,-145.47-z)*180/Math.PI
  return Math.hypot(x-2003.54,z+145.47)<15&&angle>-78&&angle<-29
}

export function oaksStreets(roads,tile,quad,homes){
  const openings=entrances(roads,homes)
  let panel=0
  function walk(a,b,point){
    if(wooded(mix(a,b,.5)))return
    tile(...a)
    const n=Math.max(1,Math.round(length(a,b)/1.43))
    const strip=(u,v,color)=>quad(point(u,-half),point(v,-half),point(v,half),point(u,half),.004,color)
    for(let i=0;i<n;i++){
      const t=(i+.986)/n
      strip(i/n,t,cement[panel++%cement.length])
      strip(t,(i+1)/n,0x8d8579)
    }
  }
  function edge(a,b,point){
    // The existing red pavers taper back into asphalt after the gate.
    if(a[0]<940&&b[0]<940&&Math.abs((a[0]+b[0])/2-907.9)<13)return
    tile(...a)
    const span=length(a,b)
    const strip=(s,t,u,v,y,c,finish)=>quad(point(s,u),point(t,u),point(t,v),point(s,v),y,c,finish)
    strip(0,1,-.037,.46,.002,0xb6aea3)
    function lip(s,t,y,Y){
      strip(s,t,.17,.28,[.002,.002,Y,y],0x9b9488)
      strip(s,t,.28,.445,[y,Y,Y,y],0xcac2b7)
      strip(s,t,.445,.47,[y,Y,-.032,-.032],0x999083)
    }
    function raised(start,end){
      if(end-start<.0001)return
      const ramp=Math.min(.54/span,(end-start)*.4)
      const left=start>0?start+ramp:start,right=end<1?end-ramp:end
      if(start<left)lip(start,left,.004,curb)
      lip(left,right,curb,curb)
      if(right<end)lip(right,end,curb,.004)
    }
    let from=0
    for(const [s,t] of breaks(point(0,.28),point(1,.28),openings)){
      if(s>from)raised(from,s)
      from=Math.max(from,t)
    }
    if(from<1)raised(from,1)
    // Keep the grass under aprons, drives and service lanes. At the
    // tight corner returns the yard texture continues up to the curb.
    if(a[0]<922.3||b[0]<922.3)return
    const u=point(0,3.4),v=point(1,3.4)
    if((v[0]-u[0])*(b[0]-a[0])+(v[1]-u[1])*(b[1]-a[1])>span*span*.24)
      strip(0,1,.44,3.4,-.022,0x829052,surface.grass)
  }
  function fillet(a,b,c){
    tile(...a)
    quad(b,a,c,c,-.005,0x89857c,surface.old)
  }
  for(const block of oaksBlocks(roads)){
    eachEdge(outline(block,3.3,fillet),edge)
    eachEdge(outline(block,verge),walk)
  }
}
