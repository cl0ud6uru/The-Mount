// Oak Valley Court. The parking and pool share the clubhouse survey frame.
import {shift,turn,iron,flagpole} from '../kit.js'
import {surface} from '../../pavement.js'
import {sculpture} from '../../sissyPatio.js'
import {reservedBay} from '../sanctuary.js'
import {arch} from '../banking.js'
import {finish} from '../village/finishes.js'

const flag=[-15.23,11.27],myrtle=[10.3,20.02],pool=[-20.59,-6.63]
const posts=[-4.04,4.2],stucco=0xcbbda4
const lamps=[[-30.54,-7.42],[-30.49,-1.96],[-30.37,3.38],[-24.07,4.32],[-19.38,4.36],[-21.12,-16.86]]
// The deck gate connects to the lower parking row. The other opening leads
// to the path along the rear elevation.
const rails=[
  [-32.3,-19.54,-12,-19.54],[-32.3,-19.54,-32.3,-19.2],[-32.3,-17.54,-32.3,5.58],
  [-32.3,5.58,-12,5.58],[-12,5.58,-12,-8.23],[-12,-10.17,-12,-19.54]
]
const upper=[
  [[25.13,24.88],[14.74,26.88]],[[22.09,22.27],[15.37,23.03]],
  [[20.16,18.65],[14.28,19.68]],[[18.64,9.64],[11.47,17.56]],
  [[11.24,11.05],[7.82,17.45]],[[6.38,11.9],[5.92,18.9]],
  [[2.4,12.73],[5.33,24.63]],[[-10.38,13.36],[-11.56,25.58]],
  [[-22.24,13],[-19.94,24.92]],[[-33.14,10.78],[-31.2,22.51]],
  [[-41.25,7],[-38.59,20.5]],[[-44.72,2.74],[-46.91,17.96]],
  [[-46.06,-2.06],[-47.08,10.7]]
]
const lower=[
  [[-32.8,-25.04],[-43.73,-32.34]],[[-36.35,-19.57],[-47.11,-27.33]],
  [[-44.1,-7.68],[-55.51,-14.47]],[[-46.06,-2.06],[-57.66,-7.19]],
  [[-47.08,10.7],[-60.73,4.47]],[[-52.25,9.66],[-61.89,7.27]],
  [[-54.27,10.32],[-63.73,11.69]],[[-56.67,19.82],[-67.84,13.91]]
]
const outer=[
  [[-47.11,-27.33],[-52.7,-30.31]],[[-55.51,-14.47],[-62.5,-12.82]],
  [[-57.66,-7.19],[-63.75,-7.25]],[[-60.73,4.47],[-66.07,3.06]]
]
const mix=([x,z],[u,v],t)=>[x+t*(u-x),z+t*(v-z)]
function plan({area,patch,tree}){
  headwall.plan(patch)
  for(const strip of [upper,lower,outer]){
    for(let i=1;i<strip.length;i++){
      const [a,b]=strip[i-1],[c,d]=strip[i]
      patch([a,b,d,c],-.005,0x676568,surface.old)
    }
  }
  // Gravel planting islands on the two inside corners.
  patch([[5.33,24.63],[14.74,26.88],[15.37,23.03],[5.92,18.9]],-.002,0xb0a28f,surface.old)
  patch([[5.92,18.9],[15.37,23.03],[14.28,19.68],[11.47,17.56]],-.001,0xb0a28f,surface.old)
  patch([[5.92,18.9],[11.47,17.56],[9.45,17.37],[7.82,17.45]],-.002,0xb0a28f,surface.old)
  patch([[-47.08,10.7],[-52.25,9.66],[-54.27,10.32],[-46.91,17.96]],-.002,0xb0a28f,surface.old)
  patch([[-46.91,17.96],[-54.27,10.32],[-56.67,19.82],[-49.4,19.51]],-.002,0xb0a28f,surface.old)
  tree(-51.54,13.88,6.3,0)
  const line=([x,z],[u,v])=>area((x+u)/2,(z+v)/2,.11,Math.hypot(u-x,v-z),Math.atan2(u-x,v-z),0xe5dfd1,surface.paint,.006)
  function row(a,b,c,d,n,start=0){
    for(let i=start;i<=n;i++)line(mix(a,c,i/n),mix(b,d,i/n))
  }
  // The approach aisle bends with the road. Preserve the striped transfer
  // space immediately beside the wheelchair stencil.
  const left=[-3.79,25.27],right=[-1.43,24.89],l=[-1.39,19.44],r=[.74,19.55]
  line([4.08,24.55],[5.76,19.13])
  line([1,24.79],[3.37,19.74])
  line(right,r)
  for(let i=0;i<6;i++)line(mix(left,l,(i+.85)/6),mix(right,r,i/6))
  line(l,r)
  reservedBay((x,z,w,d,a,...args)=>{
    const p=shift({x:1.04,z:22.05,angle:-turn-.398},x,z)
    area(p.x,p.z,w,d,a-turn-.398,...args)
  },0,0,1)
  row(left,l,[-12.16,25.35],[-9.58,20.59],3)
  row([-12.16,25.35],[-9.58,20.59],[-22.26,24.41],[-19.07,19.75],3,1)
  row([-22.26,24.41],[-19.07,19.75],[-33.85,21.69],[-30.18,17.24],4,1)
  row([-33.85,21.69],[-30.18,17.24],[-42.45,19.34],[-38.39,14.07],3,1)
  row([-32.88,-24.55],[-37.25,-27.95],[-46.12,-3.21],[-50.29,-6.32],9)
  row([-52.7,-29.55],[-47.45,-26.55],[-61.98,-13.62],[-56.01,-10.71],6)
  row([-61.98,-13.62],[-56.01,-10.71],[-66.02,3.02],[-60.72,4.28],6,1)
  area(.08,10.77,2.74,4.65,0,0xbaaf9e,surface.stone,.017)
  area(-22.15,-6.98,20.33,25.18,0,0xccc1ae,surface.stone,.018)
  area(-4.1,-8.17,16.04,6.24,0,0xb6a997,surface.stone,.019)
  patch([[-32.27,-17.79],[-32.27,-19.04],[-35.26,-21.38],[-35.86,-20.42]],.017,0xcabfaa,surface.stone)
}

function portico(m,near){
  const cx=.08,z=8.48,y=2.36,r=1.09
  if(!near){
    for(const x of posts)m.box(x,.07,z-.16,.28,3.39,.32,stucco)
    for(const s of [-1,1])m.box(cx+s*2.675,y,z-.13,3.17,1.093,.26,stucco)
    // Reveal the recessed double doors through a genuine curved opening.
    for(let i=0;i<14;i++){
      const edge=j=>[cx+r*Math.cos(Math.PI*j/14),y+r*Math.sin(Math.PI*j/14),z]
      const a=edge(i+1),b=edge(i)
      m.face(a,b,[b[0],3.46,z],[a[0],3.46,z],0,stucco)
      m.face(b,a,[a[0],a[1],z-.26],[b[0],b[1],z-.26],0,0x9e9079)
    }
  }else{
    arch(m,cx,y,z+.013,r,.064,.027,0xb8aa96,14)
    for(const x of posts)m.box(x,.07,z-.158,.362,.27,.38,0xc0b399)
    // A shallow leaf relief sits just below the peak.
    const {rod}=sculpture(m,cx,z+.038)
    for(const s of [-1,1]){
      rod([0,5.38,0],[s*.67,5.94,0],.027,.015,0xae9f89,4)
      for(let i=0;i<3;i++){
        const x=s*(.115+i*.163),y=5.49+i*.135
        rod([x,y,0],[x+s*.223,y+.024,0],.054,.013,0xbcaf98,4)
        rod([x,y,0],[x+s*.025,y+.203,0],.041,.012,0xb5a58f,4)
      }
    }
  }
}

function recreation(m,b,near){
  const [x,z]=pool
  if(!near){
    // Pale coping around the rounded rectangular pool.
    const ring=(r,y)=>Array.from({length:20},(_,i)=>{
      const k=Math.floor(i/5),a=-turn*(k+i%5/4)
      return [x+(k===0||k===3?2.18:-2.18)+r*Math.cos(a),y,z+(k<2?-5.17:5.17)+r*Math.sin(a)]
    })
    const outer=ring(2.28,.052),inner=ring(1.68,.052),water=ring(1.68,.032)
    for(let i=0;i<20;i++){
      const j=(i+1)%20
      m.face(outer[i],outer[j],inner[j],inner[i],0,0xe8dcc6)
      m.face(inner[i],inner[j],water[j],water[i],0,0xbbc9bf)
      m.face([x,.032,z],water[i],water[j],null,0,0x4d9d9e)
    }
    // Tension straps run all the way to the anchors in the deck.
    m.winterFace?.([x-4.5,.075,z+8.4],[x+4.5,.075,z+8.4],
      [x+4.5,.075,z-8.4],[x-4.5,.075,z-8.4],finish.poolCover)
    for(const [u,v] of lamps){
      m.box(u,.02,v,.081,2.85,.081,iron)
      m.box(u,2.81,v,.068,.068,.76,iron)
      const {round}=sculpture(m,u,v)
      for(const t of [-.31,.31])round(0,2.97,t,.147,.176,.147,0xf0e4c2,6,4)
    }
  }else{
    for(let i=0;i<17;i++){
      const u=x+2.72*Math.sin(i*3.74),v=z+(i-8)*.696
      m.box(u,.034,v,.52+i%3*.17,.004,.024,0x92c2ba)
    }
    // A row of dark recliners along the west edge.
    for(const [i,v] of [-14.4,-12.78,-11.51,-9.07,-5.61,-4.03,.11,1.71].entries()){
      const u=-28.13
      m.box(u,.35,v,1.3,.075,.657,i===6?0xcdb65e:iron)
      for(const t of [-.51,.51])m.box(u+t,.024,v,.059,.327,.622,iron)
      m.face([u-.64,.43,v-.328],[u-1.04,.967,v-.328],[u-1.04,.967,v+.328],[u-.64,.43,v+.328],0,iron)
    }
  }
  for(const [x,z,u,v] of rails){
    const d=Math.hypot(u-x,v-z),count=Math.ceil(d/(near?.192:2.45))
    m.place(shift(b,(x+u)/2,(z+v)/2,Math.atan2(u-x,v-z)))
    if(!near){
      for(const y of [.12,1.19,1.31])m.box(0,y,0,.054,.048,d,iron)
      for(let i=0;i<=count;i++)m.box(0,0,d*(i/count-.5),.079,1.39,.079,iron)
    }else{
      for(let i=1;i<count;i++){
        const t=d*(i/count-.5)
        m.face([0,.09,t-.014],[0,.09,t+.014],[0,1.347,t+.014],[0,1.347,t-.014],0,iron)
      }
    }
  }
  m.place(b)
}

function draw(m,b,near){
  m.place(b)
  portico(m,near)
  recreation(m,b,near)
  headwall.draw(m,b,near)
  m.place(b)
  if(!near){
    flagpole(m,b,...flag,6.37,-1.19)
    const {rod,round}=sculpture(m,...myrtle)
    for(let i=0;i<6;i++){
      const u=Math.cos(i*Math.PI/3),v=Math.sin(i*Math.PI/3),y=1.48+(i%3)*.27
      rod([.116*u,0,.116*v],[.75*u,y,.71*v],.048,.029,0x795748,5)
      round(.75*u,y,.71*v,.64,.59,.63,0x435435,7,4)
      round(.97*u,y+.25,.94*v,.245,.228,.261,0x9c4149,6,3)
    }
    return
  }
  // Skip the two gate paths, the seam between the lots and the front walk.
  for(const edge of [upper.slice(0,7).map(p=>p[0]),upper.slice(7).map(p=>p[0]),
    upper.map(p=>p[1]),lower.slice(1,4).map(p=>p[0]),lower.slice(4).map(p=>p[0]),
    outer.map(p=>p[1]),lower.slice(4).map(p=>p[1])]){
    for(let i=1;i<edge.length;i++){
      const [x,z]=edge[i-1],[u,v]=edge[i]
      m.place(shift(b,(x+u)/2,(z+v)/2,Math.atan2(u-x,v-z)))
      m.box(0,-.027,0,.141,.119,Math.hypot(u-x,v-z)+.021,0xb4a796)
    }
  }
  m.place(b)
}

function collide(solid,post){
  for(const x of posts)solid(x,8.32,.28,.32)
  headwall.collide(solid)
  post(...flag,.079)
  post(...myrtle,.168)
  solid(...pool,7.72,13.77)
  for(const [x,z] of lamps)post(x,z,.061)
  for(const [x,z,u,v] of rails)solid((x+u)/2,(z+v)/2,.071,Math.hypot(u-x,v-z),Math.atan2(u-x,v-z))
}

// Oak Park Drive, below the south end of the clubhouse lot. The two
// projecting collars and short returns share one flat stone apron.
const headwallFrame={x:-88.25,z:-20.22,angle:.9094}
const drainWalls=[
  [0,-.08,3.76,.44,0,1.53],[-2.32,1.105,.29,2.46,-.402,1.19],
  [2.665,1.12,.29,2.83,.629,1.36]
]
const headwall={
  // Taper the bank down to the level verge on Oak Park Drive. The
  // retaining wings step down either side of the drainage channel.
  plan(patch){
    const at=([x,z])=>{
      const p=shift(headwallFrame,x,z)
      return [p.x,p.z]
    }
    // Each cross section runs from the back of the wall to lawn level.
    const bank=[
      [[-2.85,2.29,.08],[-4.6,3.42]], [[-2.54,1.5,.86],[-6.64,1.78]],
      [[-1.92,.015,1.16],[-6.58,-2.52]], [[-1.81,-.24,1.43],[-3.48,-3.92]],
      [[0,-.24,1.49],[0,-4.71]], [[1.81,-.24,1.44],[3.04,-4.49]],
      [[1.93,.02,1.32],[6.52,-2.9]], [[3.08,1.65,.87],[7.2,1.57]],
      [[3.53,2.29,.09],[5.29,3.64]]
    ]
    for(let i=1;i<bank.length;i++){
      const [a,b]=bank[i-1],[c,d]=bank[i]
      patch([a,b,d,c].map(at),[a[2],-.047,-.047,c[2]],0x869356,surface.grass)
    }
  },
  collide(solid){
    // Keep the walkable ground and the player's feet on the same plane.
    for(const [x,z,w,d,a] of [...drainWalls,[0,-1.81,7.42,3.35,0],
      [-3.54,.15,2.01,3.83,-.42],[3.59,.18,1.96,4.14,.61]]){
      const p=shift(headwallFrame,x,z,a)
      solid(p.x,p.z,w,d,p.angle)
    }
    for(const u of [-.85,.85]){
      const p=shift(headwallFrame,u,.24)
      solid(p.x,p.z,1.32,.23,p.angle)
    }
  },
  draw(m,b,near){
    if(near)return
    const h=shift(b,headwallFrame.x,headwallFrame.z,headwallFrame.angle)
    for(const [x,z,w,d,a,height] of drainWalls){
      m.place(shift(h,x,z,a))
      m.box(0,-.04,0,w,height+.04,d,0x928b7b,66,66)
    }
    m.place(h)
    for(const x of [-.85,.85]){
      const rim=(i,r,z)=>[x+r*Math.cos(i*Math.PI/6),.31+r*Math.sin(i*Math.PI/6),z]
      for(let i=0;i<12;i++){
        const j=i+1
        m.face([x,.31,.154],rim(i,.556,.154),rim(j,.556,.154),null,0,0x24231e)
        m.face(rim(i,.556,.35),rim(j,.556,.35),rim(j,.556,.154),rim(i,.556,.154),0,0x504b42)
        m.face(rim(i,.66,.137),rim(j,.66,.137),rim(j,.66,.35),rim(i,.66,.35),66,0xa7a092)
        m.face(rim(i,.66,.35),rim(j,.66,.35),rim(j,.556,.35),rim(i,.556,.35),66,0xc1bbab)
      }
    }
    // The pale riprap flares east. Only the narrow gravel seam continues
    // north beside the lower stalls. Leave grade and player height alone.
    const bed=(a,b,c,d,tint)=>m.face(...[a,b,c,d].map(p=>p&&[p[0],-.023,p[1]]),73,tint)
    const spine=[[-1.81,.06],[-1.49,2.35],[-.64,4.92],[.53,7.29],[3.4,10.72],
      [8.1,11.93],[13.41,12.74],[20.95,14.54]]
    const bank=[[1.81,.06],[1.19,2.42],[1.02,4.81],[1.73,6.94],[4.03,10.18],
      [8.34,11.32],[13.52,12.15],[21.01,14.21]]
    for(let i=1;i<spine.length;i++)
      bed(spine[i-1],spine[i],bank[i],bank[i-1],i<3?0x938979:0x776c53)
    const east=[[-2.8,2.2],[-4.42,4.77],[-5.33,9.46],[-3.59,10.73]]
    const inner=[spine[1],spine[2],[-1.05,7.42],[-2.67,9.81]]
    bed(spine[0],east[0],inner[0],null,0xddd5c7)
    for(let i=1;i<east.length;i++)bed(east[i-1],east[i],inner[i],inner[i-1],0xddd5c7)
  }
}

export const clubhouse={plan,draw,collide}
