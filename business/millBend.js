// The long gray hip looks toward Old Mill. The small brown gable and
// companion hip share the Branham drive. Elevations are inferred.
import {shift,panel,courses,turn,brick,glass,concrete,shingle,gable,shrub} from './kit.js'
import {surface} from '../pavement.js'

const limestone=0xb7b0a3,charcoal=0x464443
const mill={brick:0xac826b,trim:0xe5dfce,door:0x3e5251,shade:0x384241,roof:0x848b90}
const bend={brick:0x996552,trim:0xf0e6d5,door:0x6d3933,shade:0x433a35,roof:0x806e65}

// Split masonry courses at each corner. The plinth remains visible
// behind the planting and the lower edge of the glazed bays.
function walls(m,b,x0,x1,z0,z1,h,p){
  const w=x1-x0,d=z1-z0,x=(x0+x1)/2,z=(z0+z1)/2
  m.place(b)
  m.box(x,-.044,z,w,.294,d,0xa79d8c,concrete)
  for(const [u,v,a,l] of [[x,z1,0,w],[x,z0,Math.PI,w],[x1,z,turn,d],[x0,z,-turn,d]]){
    m.place(shift(b,u,v,a))
    courses(m,0,.25,0,l,h-.25,p.brick,brick,3.55)
    panel(m,0,h-.143,.008,l,.143,0,p.trim)
  }
  m.place(b)
}

function sash(m,p,near,x,z,w,n=1,shutters=false){
  const y=.856,h=1.466
  if(!near){
    panel(m,x,y-.064,z+.013,w+.129,h+.141,0,p.trim)
    for(let i=0;i<n;i++)
      panel(m,x+(i+(1-n)*.5)*w/n,y,z+.025,w/n-.071,h,glass,0xc1cbd1)
    if(shutters)for(const s of [-1,1])
      panel(m,x+s*(w/2+.273),y-.065,z+.026,.345,h+.137,0,p.shade)
    return
  }
  m.box(x,y-.122,z+.033,w+.21,.083,.176,limestone,concrete)
  m.box(x,y+h+.037,z+.026,w+.197,.096,.104,p.trim)
  for(let i=0;i<n;i++){
    const u=x+(i+(1-n)*.5)*w/n
    panel(m,u,y+.727,z+.039,w/n-.023,.055,0,p.trim)
    for(const c of [-1,1])panel(m,u+c*.16*w/n,y+.755,z+.046,.019,h-.757,0,p.trim)
    panel(m,u,y+1.117,z+.052,w/n-.035,.026,0,p.trim)
  }
  if(shutters)for(const s of [-1,1]){
    const u=x+s*(w/2+.273)
    for(let j=0;j<10;j++)panel(m,u,y+.043+j*.146,z+.034,.266,.028,0,0x605a50)
    m.box(u,y+.706,z+.043,.36,.087,.043,p.shade)
  }
}
function entry(m,p,near,x,z,wide){
  if(!near){
    m.box(x,.241,z+.017,wide?1.749:1.252,2.245,.192,p.trim)
    panel(m,x,.266,z+.117,1.049,2.115,0,p.door)
    panel(m,x,1.618,z+.123,.706,.604,glass,0xadbbc2)
    if(wide)for(const s of [-1,1])panel(m,x+.714*s,.695,z+.127,.19,1.637,glass)
    m.box(x,-.023,z+.685,wide?2.094:1.751,.277,1.373,limestone,concrete,concrete)
    m.box(x,-.04,z+1.536,wide?2.094:1.751,.167,.329,0xcac2b4,concrete,concrete)
    return
  }
  for(const s of [-1,1]){
    panel(m,x+s*.199,.398,z+.131,.346,1.042,0,p.shade)
    panel(m,x+s*.119,1.612,z+.139,.023,.625,0,p.trim)
  }
  panel(m,x,1.912,z+.143,.724,.029,0,p.trim)
  m.box(x+.437,1.121,z+.159,.082,.107,.129,0xa1885c)
  m.box(x,.256,z+.459,.91,.028,.486,0x534d40)
  const u=x+(wide?1.133:.872)
  m.box(u,1.893,z+.058,.172,.344,.164,charcoal)
  m.box(u,1.932,z+.142,.138,.238,.133,0xe8d2a2)
  m.box(u,2.209,z+.117,.227,.051,.254,charcoal)
}

function overhead(m,p,near,x,z,w){
  if(!near){
    panel(m,x,-.019,z+.018,w+.204,2.465,0,p.trim)
    panel(m,x,-.011,z+.026,w+.044,2.382,0,0x615b52)
    panel(m,x,.022,z+.037,w-.067,2.292,0,0xd2cfc4)
    return
  }
  const n=w>4?8:4
  for(let i=0;i<n;i++){
    const u=x+(i-(n-1)/2)*(w-.16)/n
    panel(m,u,1.858,z+.049,(w-.16)/n-.098,.261,0,charcoal)
    panel(m,u,1.877,z+.052,(w-.16)/n-.145,.221,glass,0xb4bfc6)
    panel(m,u,1.871,z+.058,.02,.235,0,p.trim)
  }
  for(let i=1;i<5;i++)panel(m,x,.022+i*.456,z+.056,w-.089,.017,0,0xa29c92)
  for(const s of [-1,1])m.box(x+s*(w/2+.045),.016,z+.071,.116,2.412,.119,p.trim)
  m.box(x,2.396,z+.081,w+.276,.118,.172,p.trim)
  m.box(x,.546,z+.076,.268,.047,.06,0x6b655e)
}
function drain(m,x,z,h,tint){
  m.box(x,.157,z,.091,h-.157,.106,tint)
  m.box(x,.102,z+.093,.107,.11,.295,tint)
  for(const y of [.542,2.334])m.box(x,y,z,.115,.042,.136,0x9d9486)
}
function eave(m,x0,x1,z0,z1,h,trim){
  m.box((x0+x1)/2,h-.164,(z0+z1)/2,x1-x0,.164,z1-z0,trim,0,0,true)
}

// The Old Mill roof steps outward beyond the drive. The shorter ridge
// meets the longer at the diagonal starting at the front notch.
function longHip(m){
  const h=2.936,p=mill
  const a=[-13.118,h,3.191],b=[-5.832,h,3.191],c=[-5.832,h,4.907]
  const d=[12.845,h,4.907],e=[12.845,h,-5.024],f=[-13.118,h,-5.024]
  const l=[-9.08,4.181,-.907],k=[-1.799,4.442,-.097],r=[7.89,4.442,-.097]
  eave(m,a[0],b[0],f[2],a[2],h,p.trim)
  eave(m,c[0],d[0],f[2],c[2],h-.004,p.trim)
  const roof=(a,b,c,d=null)=>m.face(a,b,c,d,shingle,p.roof)
  roof(a,b,k,l)
  roof(b,c,k)
  roof(c,d,r,k)
  roof(d,e,r)
  roof(e,f,l,k)
  roof(e,k,r)
  roof(f,a,l)
  m.box(3.048,4.414,-.097,9.705,.059,.133,p.roof)
}
function longHome(m,b,near){
  const p=mill
  m.place(b)
  if(!near){
    walls(m,b,-12.747,-5.525,-4.632,2.826,2.794,p)
    walls(m,b,-5.527,12.465,-4.631,4.532,2.786,p)
    longHip(m)
  }else{
    drain(m,-12.58,2.894,2.82,p.trim)
    for(const x of [-5.346,12.297])drain(m,x,4.603,2.82,p.trim)
    for(const x of [-8.089,-5.989,-2.929,.071,3.074,6.071]){
      const z=x< -4?-1.909:-1.512,y=x< -4?3.771:3.901
      m.box(x,y,z,.272,.227,.277,0x676665)
      m.box(x,y+.193,z,.353,.076,.342,0x565754)
    }
    for(const [x,r] of [[-4.667,.452],[-3.278,.529],[3.113,.56],[4.385,.506]])shrub(m,x,5.242,r,.807)
  }
  overhead(m,p,near,-9.445,2.826,5.257)
  entry(m,p,near,.852,4.532,true)
  sash(m,p,near,-3.224,4.532,2.028,2)
  sash(m,p,near,4.554,4.532,2.609,3)
  sash(m,p,near,9.625,4.532,1.993,2,true)
  m.place(shift(b,12.465,0,turn))
  for(const x of [-2.48,2.051])sash(m,p,near,x,0,.979,1,true)
  m.place(shift(b,0,-4.631,Math.PI))
  for(const x of [-9.58,-5.377,1.521,4.14,10.536])sash(m,p,near,x,0,1.48,2)
  entry(m,p,near,-1.953,0,false)
  m.place(b)
}

function smallGable(m,b,near){
  const p=bend
  m.place(b)
  if(!near){
    walls(m,b,-3.67,3.67,-4.273,3.883,2.632,p)
    gable(m,0,-.197,8.021,8.829,2.618,1.124,p.roof,0xd1bda9,p.trim)
  }else{
    for(const x of [-3.568,3.568])drain(m,x,3.952,2.693,p.trim)
    panel(m,0,2.81,4.066,.715,.392,0,0x594b42)
    for(let i=0;i<6;i++)panel(m,0,2.831+i*.062,4.071,.662,.024,0,p.trim)
    for(const x of [-1.399,1.398])m.box(x,3.375,-1.064,.234,.232,.274,0x584e4c)
  }
  for(const x of [-1.713,1.713])overhead(m,p,near,x,3.883,2.91)
  m.place(shift(b,3.67,0,turn))
  sash(m,p,near,1.452,0,1.466,2)
  entry(m,p,near,-1.894,0,false)
  m.place(b)
}

function crossingHip(m){
  const h=2.971,t=4.447,p=bend
  const a=[-8.02,h,3.689],b=[-2.717,h,3.689],c=[-2.717,h,4.688]
  const d=[7.965,h,4.688],e=[7.965,h,-4.762],f=[-8.02,h,-4.762]
  const u=[-4.366,4.29,-.538],v=[.797,t,-.037],w=[3.695,t,-.037]
  eave(m,a[0],b[0],f[2],a[2],h,p.trim)
  eave(m,c[0],d[0],f[2],c[2],h-.004,p.trim)
  const roof=(a,b,c,d=null)=>m.face(a,b,c,d,shingle,p.roof)
  roof(a,b,v,u)
  roof(b,c,v)
  roof(c,d,w,v)
  roof(d,e,w)
  roof(e,f,u,v)
  roof(e,v,w)
  roof(f,a,u)
  m.box(2.246,t-.039,-.037,2.933,.077,.178,p.roof)
}

const screen=[
  [-18.606,-6.777],[-18.903,-8.442],[4.769,-18.605],[17.631,1.714],[7.593,2.982]
]
const segments=screen.slice(1).map(([x,z],i)=>{
  const [u,v]=screen[i]
  return [(x+u)/2,(z+v)/2,Math.hypot(x-u,z-v),Math.atan2(v-z,x-u)]
})
function enclosure(m,b,near){
  for(const [x,z,len,angle] of segments){
    m.place(shift(b,x,z,angle))
    const count=Math.ceil(len/2.472)
    if(!near){
      m.box(0,.022,0,len,1.751,.072,0x88705a)
      m.box(0,1.772,0,len,.051,.111,0xa48b70)
    }else{
      for(let i=0;i<count;i++)m.box(len*(i/count-.5),-.03,0,.117,1.903,.146,0x675546)
      for(const y of [.271,1.414])m.box(0,y,.041,len,.119,.057,0x796047)
      const n=Math.ceil(len/.249)
      for(const side of [-1,1]){
        m.place(shift(b,x,z,angle+(side<0?Math.PI:0)))
        for(let i=1;i<n;i++)panel(m,len*(i/n-.5),.025,.041,.018,1.737,0,0x624e42)
      }
    }
  }
  m.place(b)
}

function branham(m,b,near){
  const p=bend
  m.place(b)
  if(!near){
    walls(m,b,-7.676,-2.45,-4.403,3.325,2.833,p)
    walls(m,b,-2.451,7.591,-4.404,4.329,2.831,p)
    crossingHip(m)
  }else{
    for(const x of [-2.245,7.393])drain(m,x,4.402,2.895,p.trim)
    drain(m,-7.532,3.396,2.893,p.trim)
    for(const x of [-3.326,-1.411,.443]){
      m.box(x,-.026,-5.211,.821,.893,.728,0x777874,5)
      m.box(x,.852,-5.211,.863,.071,.771,0x9a9a91)
    }
    for(const x of [-2.942,-.971,1.771])m.box(x,3.89,-1.098,.195,.389,.198,0x898981)
    for(const x of [-1.766,3.442,6.183])shrub(m,x,4.99,.416,.752)
  }
  entry(m,p,near,1.333,4.329,false)
  sash(m,p,near,-5.362,3.325,2.18,2,true)
  sash(m,p,near,-.593,4.329,.894)
  sash(m,p,near,4.894,4.329,2.019,2,true)
  m.place(shift(b,-7.676,0,-turn))
  sash(m,p,near,-2.41,0,1.024)
  entry(m,p,near,1.167,0,false)
  m.place(shift(b,7.591,0,turn))
  for(const x of [-1.833,1.859])sash(m,p,near,x,0,.961)
  m.place(shift(b,0,-4.404,Math.PI))
  for(const x of [-5.766,-2.16,2.215,5.257])sash(m,p,near,x,0,1.224)
  enclosure(m,b,near)
}

// Keep the drive mouths just beneath the mapped road surface. The two
// different lots meet Old Mill and Branham respectively.
function millPlan({patch,area}){
  const drive=p=>patch(p,-.008,0x878480,surface.old)
  drive([[-12.769,2.767],[-5.712,2.767],[-7.641,11.705],[-11.909,11.705]])
  drive([[-11.909,11.705],[-7.641,11.705],[-10.642,35.896],[-14.663,35.896]])
  drive([[-14.663,35.896],[-10.642,35.896],[-10.417,41.995],[-16.194,40.868]])
  patch([[-7.13,5.715],[3.852,6.594],[3.811,7.737],[-7.611,6.917]],.005,0xbeb7a9,surface.stone)
  area(.85,6.438,1.598,1.249,0,0xbab7ac,surface.stone,.009)
  area(-2.999,5.105,5.167,1.259,0,0x655044,surface.old,-.006)
  area(4.787,5.079,5.193,1.156,0,0x615043,surface.old,-.006)
  area(-1.923,-5.958,3.003,2.726,0,0xb4a998,surface.stone,.006)
}
function garagePlan({patch,area}){
  const slab=p=>patch(p,-.003,0xbcb8b1,surface.stone)
  slab([[-3.652,3.807],[3.672,3.807],[4.292,11.898],[-2.531,11.898]])
  slab([[-2.531,11.898],[4.292,11.898],[5.628,21.309],[-2.043,21.965]])
  for(let j=0;j<4;j++){
    const t=j/4
    area(.132+1.424*t,6.436+j*3.811,6.893,.027,0,0x8d8a84,surface.stone,.004)
  }
  patch([[-.016,3.914],[.008,3.914],[1.796,21.49],[1.768,21.49]],.006,0x8d8a84,surface.stone)
  area(4.503,4.798,1.293,2.684,0,0xc1b9a8,surface.stone,.003)
}
function bendPlan({area,patch}){
  const walk=p=>patch(p,.007,0xc4bbaa,surface.stone)
  walk([[-11.963,4.773],[-4.029,4.817],[-4.125,5.919],[-11.971,5.924]])
  walk([[-4.029,4.817],[-.273,5.778],[-.456,6.807],[-4.125,5.919]])
  walk([[-.273,5.778],[7.343,5.85],[7.294,6.864],[-.456,6.807]])
  area(-8.648,3.749,1.221,3.906,0,0xbab4a6,surface.stone,.005)
  area(1.324,5.971,1.424,1.337,0,0xbab4a6,surface.stone,.01)
  area(4.758,4.943,4.787,1.346,0,0x655548,surface.old,-.004)
  area(-1.461,-5.29,5.83,1.818,0,0xbfb8ad,surface.stone,.002)
}
export const millBend=[
  {x:166.42,z:478.27,angle:-2.00255,draw:longHome,plan:millPlan,open:true,
    collide(solid,post){
      solid(-9.136,-.903,7.222,7.458)
      solid(3.469,-.0495,17.992,9.163)
      solid(.852,5.383,2.094,1.701)
      solid(1.953,-5.482,1.751,1.701)
      for(const x of [-4.667,-3.278,3.113,4.385])post(x,5.242,.335)
    }},
  {x:151.7,z:498.23,angle:-1.0615,draw:smallGable,plan:garagePlan,open:true,
    collide(solid){
      solid(0,-.195,7.34,8.156)
      solid(4.52,1.894,1.7,1.751)
    }},
  {x:157.96,z:512.42,angle:-1.0071,draw:branham,plan:bendPlan,open:true,
    collide(solid,post){
      solid(-5.063,-.539,5.226,7.728)
      solid(2.57,-.0375,10.042,8.733)
      solid(1.333,5.179,1.751,1.7)
      solid(-8.526,1.167,1.7,1.751)
      for(const [x,z,w,a] of segments)solid(x,z,w,.117,a)
      for(const x of [-3.326,-1.411,.443])solid(x,-5.211,.829,.735)
      for(const x of [-1.766,3.442,6.183])post(x,4.99,.283)
    }}
]
