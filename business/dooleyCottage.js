// Snapp Street corner. The porch posts sit just beyond the surveyed
// footprint. Keep the threshold accessible between them.
import {shift,turn,gable,shingle,concrete,panel,shrub,iron,steel} from './kit.js'
import {sculpture} from '../sissyPatio.js'
import {winterWreath,porchGarland} from './holidayTrim.js'

const trim=0xf5f1e7,sand=0xfff4d9,siding=16,roof=0x845f53,shutter=0x201e29
const posts=[-2.95,2.57],front=4.51,door=-.28
const deck=.135,base=0xa39a88,mat=0x282729
// Looking back up Dooley, both side walls run obliquely between the
// Snapp facade and the rear stoop. Keep the survey frame for both walks.
const rear=-6.33,run=.133,yaw=-Math.atan(run),size=Math.hypot(1,run)
const sideX=(x,z)=>x+(front-z)*run
const west=[5.144,-.76,1.886,3.54,yaw],east=[-3.742,.04,.985,2.572,yaw]
const bin=[-1.79,-7.55]
const hedges=[[-3.58,5.93,.434,.618],[-3.56,6.47,.408,.511],
  [3.34,4.98,.497,.754],[3.32,5.59,.465,.683],[3.34,6.17,.437,.591],[3.28,6.69,.362,.401]]

function body(m){
  const corners=[[-4,front],[3.8,front],[sideX(3.8,rear),rear],[sideX(-4,rear),rear]]
  for(const [lo,hi,skin,tint] of [[-.063,.289,concrete,base],[.289,2.604,siding,sand]]){
    const rim=y=>corners.map(([x,z])=>[x,y,z])
    const a=rim(lo),b=rim(hi)
    for(let i=0;i<4;i++){
      const j=(i+1)%4
      m.face(a[i],a[j],b[j],b[i],skin,tint)
    }
    if(hi>2)m.face(...b,0,trim)
  }
}

function projection(m,b,[x,z,w,d,a],rise){
  m.place(shift(b,x,z,a+turn))
  m.box(0,-.063,0,d-.041,.346,w-.041,base,concrete)
  m.box(0,.275,0,d,2.336,w,sand,siding)
  gable(m,0,0,d+.471,w+.346,2.574,rise,roof,sand,trim,siding)
  m.place(b)
}

// Expose the soffit under each rake. The roof projects farther on the west
// than the walls do, and the main ridge is well forward of the rear ell.
function pitch(m,a,b,c,d){
  const bottom=([x,y,z])=>[x,y-.119,z]
  m.face(a,b,c,d,shingle,roof)
  m.face(bottom(d),bottom(c),bottom(b),bottom(a),0,trim)
  for(const [p,q] of [[a,b],[b,c],[d,a]])m.face(bottom(p),bottom(q),q,p,0,trim)
}

function crossGables(m){
  const l=[-4.08,4.835,.883],r=[4.597,4.835,.883]
  const p=[-3.644,3.625,-2.719],q=[5.079,3.625,-2.719]
  pitch(m,[-4.27,2.678,5.147],[4.184,2.678,5.147],r,l)
  pitch(m,q,p,l,r)
  // The long rear eave flattens above the back door.
  pitch(m,[5.655,2.777,-6.618],[-2.94,2.777,-6.618],p,q)
  m.box(1.342,2.588,-6.312,7.764,.122,.113,trim,0,0,true)
  for(const x of [-4.012,3.812]){
    const point=(y,z)=>[sideX(x,z),y,z]
    const a=point(2.568,5.147),b=point(2.568,-5.5),c=point(2.568,-6.415)
    m.face(x>0?a:b,x>0?b:a,point(4.744,.883),null,siding,sand)
    const d=point(2.731,-6.415),e=point(3.516,-2.719)
    if(x>0)m.face(b,c,d,e,siding,sand)
    else m.face(c,b,e,d,siding,sand)
  }
  // Portico face is inset behind the leading white rake and the columns.
  const tip=[-.128,4.402,6.919],valley=[-.128,4.402,1.189]
  pitch(m,[-3.212,2.686,1.189],[-3.212,2.686,6.919],tip,valley)
  pitch(m,[2.956,2.686,6.919],[2.956,2.686,1.189],valley,tip)
  m.face([-3.212,2.535,6.379],[2.956,2.535,6.379],[-.128,4.292,6.379],null,siding,sand)
}

function shell(m,b){
  body(m)
  crossGables(m)
  projection(m,b,west,1.105)
  projection(m,b,east,.562)
  m.box(-1.57,3.876,1.096,.407,1.573,.454,0x946e5f,80)
  m.box(-1.57,5.396,1.096,.462,.107,.503,0x69524b)
  m.box(-1.57,5.492,1.096,.426,.164,.464,iron,5)
  m.box(-1.57,5.641,1.096,.57,.057,.604,0x4a4845,0,0,true)

  // Ceiling and two white square columns.
  m.box(-.145,2.497,5.626,5.925,.087,2.28,0xe9e2d4,0,0,true)
  m.box(-.175,-.061,5.66,5.85,deck+.061,2.32,0xc6b99e,concrete,concrete)
  for(const x of posts)m.box(x,deck,6.66,.146,2.384,.146,trim)
  m.box(door,deck,4.734,1.26,.265,.522,base,concrete,concrete)
  m.box(door,deck,5.157,1.26,.132,.325,0xb7ad99,concrete,concrete)
  m.box(door,.40,4.587,1.134,2.033,.154,trim)
  panel(m,door,.531,4.669,.771,1.756,81,0xb4bab9)
}

// Octagonal louvered vent, set into the porch gable above the glass door.
function porchVent(m){
  const point=(i,r,z)=>{
    const a=(i+.5)*Math.PI/4
    return [-.128+Math.cos(a)*r,3.715+Math.sin(a)*r,z]
  }
  for(let i=0;i<8;i++){
    const a=point(i,.285,6.426),b=point(i+1,.285,6.426)
    m.face(point(i,.285,6.377),point(i+1,.285,6.377),b,a,0,0xd0c7b8)
    m.face(a,b,point(i+1,.221,6.426),point(i,.221,6.426),0,trim)
    m.face(point(i,.221,6.421),point(i+1,.221,6.421),[-.128,3.715,6.421],null,0,0x827f72)
  }
  for(let i=-2;i<=2;i++)m.box(-.128,3.701+i*.073,6.433,
    Math.abs(i)===2?.273:.397,.034,.023,0xe0ddcf)
}

function sash(m,near,x,z,y,w,h,blades=false){
  if(!near){
    m.box(x,y,z+.023,w,h,.085,trim)
    panel(m,x,y+.082,z+.071,w-.148,h-.157,87,0xc0bdb7)
    if(blades)for(const s of [-1,1])m.box(x+s*(w*.5+.182),y-.015,z+.027,.347,h+.039,.086,shutter,5)
    return
  }
  m.box(x,y-.032,z+.06,w+.058,.055,.153,0xe5ddcf)
  m.box(x,y+h*.5-.024,z+.085,w-.107,.048,.034,trim)
  const n=w<.82?2:3
  for(let i=1;i<n;i++)panel(m,x+(w-.148)*(i/n-.5),y+.078,z+.089,.014,h-.151,0,trim)
  for(const k of [.257,.742])panel(m,x,y+h*k,z+.092,w-.141,.016,0,trim)
}

function openings(m,b,near){
  for(const x of [-2.39,2.44])sash(m,near,x,front,.999,.884,1.443,true)
  m.place(shift(b,sideX(3.8,0),0,turn+yaw))
  sash(m,near,-2.077,0,.986,.847,1.322)
  sash(m,near,3.086,0,1.061,.677,1.263)
  sash(m,near,5.015,0,1.367,.929,.814)
  if(near){
    m.box(-.883,3.474,.038,.606,.688,.089,trim)
    panel(m,-.883,3.542,.087,.482,.561,5,0x5e5d59)
    m.box(-3.58,1.033,.062,.298,.443,.149,steel)
    m.box(-3.58,.112,.041,.049,2.49,.063,iron)
    m.box(-1.397,1.124,.083,.236,.402,.173,iron)
  }
  for(const [s,[x,z,w,d,a]] of [[1,west],[-1,east]]){
    m.place(shift(b,x,z,a+s*turn))
    sash(m,near,0,w/2,s>0?1.416:1.041,s>0?.861:1.08,s>0?.846:1.373)
    if(near)for(const t of [-1,1])m.box(t*(d/2-.046),.222,w/2-.033,.119,2.382,.112,trim)
  }
  m.place(shift(b,sideX(-4,0),0,-turn+yaw))
  sash(m,near,-3.002,0,1.321,.653,.941)
  m.place(b)
}

// Low covered storage beside the rear entry. Leave the front open
// between the two slender legs of the shelter.
function rearPorch(m,b,near){
  m.place(shift(b,0,rear,Math.PI))
  sash(m,near,-.711,0,1.721,.996,.841,true)
  if(!near){
    m.box(-3.421,.523,.032,1.023,2.043,.086,trim)
    panel(m,-3.421,.552,.081,.894,1.898,0,0xdad4bf)
    panel(m,-3.421,1.221,.087,.572,.989,87)
    m.box(-3.421,-.046,.262,1.52,.575,.524,0xd3caba,concrete,concrete)
    for(let i=0;i<3;i++)
      m.box(-3.421,-.046,.671+i*.294,1.52,.445-i*.13,.294,0xd3caba,concrete,concrete)
  }else{
    for(const x of [-4.133,-2.716]){
      m.box(x,.512,.108,.069,.796,.068,trim)
      m.box(x,.106,1.246,.072,.831,.071,trim)
      sculpture(m,x,0).rod([0,1.31,.077],[0,.954,1.289],.034,.034,trim,5)
    }
    m.box(-2.402,2.202,.065,.247,.227,.146,iron)
    m.box(-2.402,2.234,.145,.139,.114,.092,0xede0b1)
    m.box(-3.758,1.329,.097,.058,.07,.083,steel)
    for(const x of [-5.194,2.521])m.box(x,.124,.023,.116,2.51,.104,trim)
  }
  m.place(shift(b,bin[0],bin[1],Math.PI))
  if(!near){
    gable(m,0,-.227,1.968,1.943,1.611,.551,roof,sand,trim,siding)
    for(const x of [-.783,.783])m.box(x,-.043,.559,.094,1.685,.094,trim)
    panel(m,0,.021,-1.119,1.554,1.603,siding,0x928875)
    m.box(0,.001,-.098,1.427,.679,1.176,0x383831,0,0,true)
    m.box(0,.669,-.092,1.469,.1,1.204,0x282c29,0,0,true)
  }else{
    for(const x of [-.783,.783]){
      for(let i=0;i<7;i++)m.box(x,.149+i*.196,-.285,.075,.124,1.59,0xdad5c7)
      m.box(x,.003,-1.081,.095,1.634,.093,trim)
      m.box(x,1.521,-.288,.121,.097,1.757,trim)
    }
    m.box(0,1.534,.56,1.659,.091,.103,trim)
    m.box(0,.605,.502,.457,.051,.052,iron)
  }
  m.place(b)
}

function threshold(m){
  porchGarland(m,posts[0],posts[1],2.523,6.79)
  winterWreath(m,door,1.605,4.699,.297)
  for(const x of posts){
    m.box(x,deck,6.66,.188,.088,.188,trim)
    m.box(x,2.424,6.66,.202,.082,.202,trim)
  }
  m.box(door,.404,4.704,1.117,.039,.185,0xbdb9ae)
  m.box(door-.419,1.254,4.721,.042,.142,.115,steel)
  m.box(door-.417,1.333,4.781,.127,.031,.037,iron)
  panel(m,door,1.824,4.676,.279,.14,0,0xd8d7bd)
  m.box(door,deck,5.869,1.161,.013,1.088,mat)
  m.box(1.426,deck,6.123,2.121,.014,.817,0x252426)
  for(const [z,y] of [[4.779,.398],[5.152,.267]])
    m.box(door,y,z,1.162,.011,z<5?.345:.306,mat)

  // The short black handrail is only on the left side of the two rises.
  const {rod}=sculpture(m,-.886,4.609)
  rod([0,1.295,0],[0,1.295,.308],.024,.024,iron,5)
  rod([0,1.295,.308],[0,1.017,.997],.024,.024,iron,5)
  for(let j=0;j<=7;j++){
    const d=.136*j,y=Math.max(deck,.393-.132*Math.floor((d+.01)/.34))
    const h=1.295-.278*Math.max(0,d-.308)/.689
    m.box(-.886,y,4.609+d,j%7?.017:.036,h-y,.026,iron)
  }

  // Wall-mounted mail slot and the freestanding red payment box.
  m.box(-1.147,1.344,4.58,.422,.291,.154,0x302e30)
  m.box(-1.147,1.613,4.593,.461,.049,.188,iron)
  panel(m,-1.147,1.395,4.661,.232,.064,0,0xe6e0d5)
  m.box(-1.389,deck,4.93,.374,.788,.349,0xa75042)
  m.box(-1.389,.141,4.931,.409,.051,.381,0x73352e)
  m.box(-1.389,.916,4.931,.414,.077,.387,0xbc5345)
  panel(m,-1.389,.739,5.11,.269,.083,0,0xddd7c9)
  m.box(-1.389,.859,5.112,.294,.033,.036,iron)
}

function detail(m){
  porchVent(m)
  threshold(m)
  for(const x of [-3.957,3.757]){
    m.box(x,.246,4.48,.125,2.31,.112,trim)
    m.box(x+.127*Math.sign(x),.13,4.509,.093,2.503,.103,trim)
  }
  for(const x of [-3.731,3.56])m.box(x,2.538,5.134,1.13,.091,.131,trim)
  m.box(-4.499,-.04,2.298,.783,.68,.741,0x636263,5,6)
  m.box(-4.499,.629,2.298,.799,.05,.755,steel,0,6)
  for(const [x,z,r,h] of hedges)shrub(m,x,z,r,h)
}

export const cottage={
  x:428.83,z:185.03,angle:2.79826,open:true,
  draw(m,b,near){
    m.place(b)
    if(near)detail(m)
    else shell(m,b)
    openings(m,b,near)
    rearPorch(m,b,near)
  },
  collide(solid,post){
    // Keep the end faces flush with their respective thresholds.
    const mid=(front+rear)/2
    solid(sideX(-.10,mid),mid,7.8/size,(front-rear)*size-7.8*run/size,yaw)
    for(const z of [front-.531,rear+.531])solid(sideX(-.10,z),z,7.791,1.062)
    solid(...west)
    solid(...east)
    solid(...bin,1.652,1.401)
    for(const x of [2.716,4.133])solid(x,rear-.691,.073,1.247)
    for(const x of posts)post(x,6.66,.096)
    solid(-.886,5.098,.048,1.003)
    solid(-1.389,4.93,.414,.387)
    solid(-4.499,2.298,.799,.755)
    for(const [x,z,r] of hedges)post(x,z,r*.76)
  }
}
