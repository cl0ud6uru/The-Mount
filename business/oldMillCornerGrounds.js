import {surface as clinicSurface} from '../pavement.js'

// Black tubular guards trace three runs between the entry and the garage
// drive. Stations are x, z and deck height. Each gap opens onto a landing.
const clinicGuards=[
  [[-1.55,5.72,.48],[-1.55,7.25,.48],[-.67,7.25,.48],[-.67,8.31,.018]],
  [[.67,8.31,.018],[.67,7.25,.48],[1.55,7.25,.48],[6.86,7.25,.303]],
  [[1.54,5.98,.48],[6.86,5.98,.303],[8.31,5.98,.303],[8.31,8.73,.303],[6.86,8.73,.303],[4.58,8.73,.225]],
  [[6.86,7.45,.303],[4.58,7.45,.225],[3.10,7.45,.225],[3.10,10.20,.225],[4.58,10.20,.225],[10.43,10.20,.026]],
  [[4.58,8.92,.225],[10.43,8.92,.026]]
]
const clinicSteel=0x252729
// Sloped square tube or deck. The narrow faces close the exposed ends.
function clinicBeam(m,[x,z,y],[u,v,Y],width,depth,color,skin=0){
  const f=width*.5/Math.hypot(u-x,v-z),dx=(z-v)*f,dz=(u-x)*f
  const top=[[x+dx,y,z+dz],[u+dx,Y,v+dz],[u-dx,Y,v-dz],[x-dx,y,z-dz]]
  const base=top.map(([a,h,b])=>[a,h-depth,b])
  m.face(...top,skin,color)
  m.face(base[3],base[2],base[1],base[0],0,color)
  for(let i=0;i<4;i++){
    if(width<.1&&i%2===1)continue // Guards terminate inside solid uprights.
    const j=(i+1)%4
    m.face(base[i],base[j],top[j],top[i],0,color)
  }
}
function clinicRail(m,near){
  for(const path of clinicGuards)for(let i=1;i<path.length;i++){
    const [x,z,y]=path[i-1],[u,v,Y]=path[i]
    const count=Math.ceil(Math.hypot(u-x,v-z)/1.65)
    if(!near)for(let j=i===1?0:1;j<=count;j++){
      const t=j/count
      m.box(x+t*(u-x),-.018,z+t*(v-z),.053,y+t*(Y-y)+1.002,.053,clinicSteel)
    }
    for(const h of near?[.51,.102]:[.98]){
      const w=h>.9?.049:.032
      clinicBeam(m,[x,z,y+h],[u,v,Y+h],w,w,clinicSteel)
    }
  }
}

// Low rubber stops, set across the head of each bay. Four amber inserts
// on the sloping shoulders catch the light from the Snapp approach.
function clinicStops(m){
  function stop(x,z){
    const at=(s,h,a,t)=>[x+s*a,h,z+t]
    m.face([x-.055,.127,z+.878],[x+.055,.127,z+.878],
      [x+.055,.127,z-.878],[x-.055,.127,z-.878],0,clinicSteel)
    for(const s of [1,-1]){
      m.face(at(s,.012,.132,.918*s),at(s,.012,.132,-.918*s),
        at(s,.127,.055,-.878*s),at(s,.127,.055,.878*s),0,clinicSteel)
      m.face([x-.132*s,.012,z+.918*s],[x+.132*s,.012,z+.918*s],
        [x+.055*s,.127,z+.878*s],[x-.055*s,.127,z+.878*s],0,clinicSteel)
      for(const q of [-.71,-.43,.43,.71])
        m.face(at(s,.046,.115,q+.076*s),at(s,.046,.115,q-.076*s),
          at(s,.118,.067,q-.076*s),at(s,.118,.067,q+.076*s),0,0xeebd66)
    }
  }
  for(const z of [-4.26,-1.36,1.54])stop(-8.39,z)
  for(const z of [-5.79,-2.89])stop(-22.87,z)
}
function clinicEntry(m,b,near){
  m.place(b)
  if(!near){
    m.box(0,-.016,6.45,3.20,.496,1.72,0xb5aa97,66,66)
    for(let i=0;i<3;i++)m.box(0,.008,7.48+.34*i,1.54,.356-.115*i,.34,0xb8ad99,66,66)
    // The open steel deck turns twice, with a flat pad at each return.
    clinicBeam(m,[1.60,6.62,.48],[6.86,6.62,.303],1.38,.069,0x8c8980,66)
    clinicBeam(m,[4.58,8.09,.225],[6.86,8.09,.303],1.38,.069,0x8c8980,66)
    clinicBeam(m,[4.58,9.56,.225],[10.48,9.56,.026],1.38,.069,0x8c8980,66)
    m.box(7.61,.232,7.355,1.5,.071,2.85,0x918f86,0,66,true)
    m.box(3.815,.154,8.825,1.53,.071,2.85,0x918f86,0,66,true)
  }else{
    for(let i=0;i<3;i++)m.box(0,.329-.115*i,7.658+.34*i,1.55,.037,.031,0xa39985)
    clinicStops(m)
  }
  clinicRail(m,near)
}
function clinicGuardColliders(solid){
  for(const path of clinicGuards)for(let i=1;i<path.length;i++){
    const [x,z]=path[i-1],[u,v]=path[i]
    solid((x+u)/2,(z+v)/2,Math.abs(x-u)+.059,Math.abs(z-v)+.059)
  }
}

// Follow the Old Mill pavement and cross the dropped Snapp curb between
// the two raised returns. A small overlap keeps the gutter seam closed.
const millEdge=x=>20.329+.14604*x
const snappEdge=z=>-28.464-.03253*z
function clinicPlan({area,patch,row}){
  const mix=([x,z],[u,v],t)=>[x+(u-x)*t,z+(v-z)*t]
  const stone=clinicSurface.stone,slab=0xbcb19f
  function joint(a,b,y=.016){
    const t=.012/Math.hypot(a[0]-b[0],a[1]-b[1])
    const dx=(b[1]-a[1])*t,dz=(a[0]-b[0])*t
    const at=([x,z],s)=>[x+dx*s,z+dz*s]
    patch([at(a,-1),at(b,-1),at(b,1),at(a,1)],y,0x8c8171,stone)
  }
  function panels(a,b,c,d,n=1,k=1,color=slab,y=.011){
    patch([a,b,c,d],y,color,stone)
    for(let i=1;i<n;i++)joint(mix(a,b,i/n),mix(d,c,i/n),y+.005)
    for(let j=1;j<k;j++)joint(mix(a,d,j/k),mix(b,c,j/k),y+.008)
  }
  const lawn=(l,r,z)=>patch([[l,z],[r,z],[r,millEdge(r)-1.98],[l,millEdge(l)-1.98]],
    -.009,0x81874b,clinicSurface.grass)
  lawn(-26.82,-6.21,-15.31)
  lawn(-6.21,19.48,2.46)

  // Rear entrance into the two facing rows. The corner nearest Old Mill
  // follows the diagonal line of the grass, as do the ends of the joints.
  const left=-23.61,rear=-20.31,back=-5.83
  panels([left,rear],[back,rear],[back,-6],[left,-6],5,5)
  panels([left,-6],[-7.87,-6],[-7.87,-2.55],[left,-2.55],5)
  panels([left,-2.55],[-7.87,-2.55],[-8.18,4.29],[-21.68,1.58],5,2)
  panels([-7.87,-6],[back,-6],[-6.31,-5.37],[-7.87,-4.62])
  const approach=(z,d)=>[snappEdge(z)+d,z]
  const start=-22.08,end=-15.98
  patch([approach(start,.18),approach(start,3.04),approach(end,3.04),approach(end,.18)],
    [.007,.011,.011,.007],slab,stone)
  panels(approach(start,3.04),[left,-21.8],[left,-15.6],approach(end,3.04))
  panels([left,-21.8],[-8.54,-20.82],[back,rear],[left,rear])
  // The survey shows two vehicles beside the gable, on plain concrete.
  // Their marked-bay layer stays under the continuous jointed panels.
  row(-10.91,-8.91,2,Math.PI/2,[0,1],2.94)

  // The side walk rises past the corner downspout to the foot of the steps.
  panels([-10.18,3.32],[-8.91,3.41],[-7.21,6.81],[-8.17,7.98],3,1,0xc8bda9,.021)
  panels([-8.17,7.98],[-7.21,6.81],[-.77,8.26],[-.77,9.56],1,5,0xc8bda9,.021)
  area(0,8.91,1.54,1.30,0,0xc8bda9,stone,.021)

  // Broad concrete drive to both garage bays. Narrow the mouth beside
  // the mapped globe and continue the existing public walk across it.
  const a=[10.68,4.23],b=[17.15,4.23],c=[16.22,10.42],d=[10.23,10.42]
  const e=[10.28,15.67],f=[15.77,15.67]
  const walk=x=>[x,millEdge(x)-1.94],street=x=>[x,millEdge(x)]
  panels(a,b,c,d,2,2)
  panels(d,c,f,e,2,2,0xb9ae9e)
  panels(e,f,walk(16.41),walk(10.62),2,2)
  panels(walk(10.62),walk(16.41),street(17.24),street(10.25),3,1,0xbdb5a8)
  joint(walk(10.62),walk(16.41))
}
export const clinicGrounds={draw:clinicEntry,collide:clinicGuardColliders,plan:clinicPlan}
