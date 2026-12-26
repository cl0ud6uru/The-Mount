// Three roof outlines in the service yard. The yard opens on the east side
// of the detached garage. The folds and the short return follow the survey.
import {concrete,glass,iron,metal,panel,shift,shrub,turn,white} from './kit.js'
import {surface} from '../pavement.js'
import {sculpture} from '../sissyPatio.js'
import {yardGarage} from './yardGarage.js'
import {yardHall} from './yardHall.js'

const zinc=0xdedede,trim=0xf1f0eb,steel=0x686e70,base=0xa19d90
const racks=[[-37.284,-6.41,-.128],[-36.725,-10.53,-.208],[-35.196,-14.63,-.31],[-33.744,-18.595,-.419]]
const fringe=[[16.732,7.382,.511,.673],[17.214,8.157,.749,.953],[9.882,8.661,.489,.534],
  [-9.625,8.592,.463,.719],[24.926,7.655,.736,.932],[25.768,8.677,.811,1.027]]
const wallRuns=[
  [1.65,7.799,29.112,0],[-14.55,1.29,3.288,0],
  [0,-7.801,32.388,Math.PI],[-16.194,-3.2555,9.091,-turn],
  [-12.906,4.5445,6.509,-turn],[16.206,-.001,15.6,turn]
]

function shopRoof(m){
  // The ridge is offset towards the trees, ending at the return in the east wall.
  const a=-16.535,b=16.539,H=4.09,r=1.324
  for(const s of [-1,1]){
    const l=s===1?-13.261:a,z=s===1?8.144:-8.147,Y=s===1?3.334:3.036
    const n=Math.ceil((b-l)/6.28)
    for(let j=0;j<n;j++){
      const x=l+j*(b-l)/n,u=x+(b-l)/n,A=s>0?x:u,B=s>0?u:x
      m.face([A,Y,z],[B,Y,z],[B,H,r],[A,H,r],metal,j%2?0xe1e2e1:zinc)
    }
    m.box((b+l)/2,Y-.139,z,b-l,.138,.12,trim,0,0,true)
    if(s<0)m.face([l,Y-.139,z],[b,Y-.139,z],[b,H-.119,r],[l,H-.119,r],0,0xb5b8b5)
    if(s>0)m.face([l,H-.119,r],[b,H-.119,r],[b,Y-.139,z],[l,Y-.139,z],0,0xb5b8b5)
    const edge=(x,d)=>{
      const y=Y-.137,U=[x,H,r],V=[x,Y,z],A=[x,H-.14,r],B=[x,y,z]
      if(d*s<0)m.face(A,B,V,U,0,white)
      else m.face(B,A,U,V,0,white)
    }
    edge(l,-1);edge(b,1)
  }
  m.box(.002,4.023,r,33.081,.084,.181,0xc5c9c8)
  m.box(-14.892,3.946,r,3.251,.129,.17,trim)
}
function shutter(m,near,x,z,w=3.616){
  if(!near){
    m.box(x,.006,z+.026,w+.223,2.791,.129,steel)
    panel(m,x,.059,z+.102,w,2.619,0,0xc1c3c2)
    return
  }
  for(let i=0;i<15;i++)panel(m,x,.166+i*.166,z+.111,w-.023,.012,0,0x929897)
  for(const s of [-1,1]){
    m.box(x+s*(w/2+.058),.016,z+.143,.079,2.703,.106,white)
    m.box(x+s*(w/2-.372),.29,z+.139,.252,.054,.05,steel)
  }
  m.box(x,2.697,z+.154,w+.255,.145,.195,trim,0,0,true)
}
function wall(m,b,near){
  for(const [x,z,w,a] of wallRuns){
    m.place(shift(b,x,z,a))
    if(!near){
      panel(m,0,-.06,0,w,.315,concrete,base)
      const height=a===0?(z<2?3.99:3.228):a===Math.PI?2.934:2.922
      const n=Math.ceil(w/5.412)
      for(let i=0;i<n;i++)panel(m,(i+.5-n/2)*w/n,.255,0,w/n,height-.255,metal,0xd3d4ce)
      if(a===turn||a===-turn){
        const profile=u=>{
          const v=z-u*Math.sin(a)
          return 3.976-Math.abs(v-1.324)*.111
        }
        const bounds=[-w/2,w/2],mid=(z-1.324)/Math.sin(a)
        if(Math.abs(mid)<w/2)bounds.splice(1,0,mid)
        for(let i=1;i<bounds.length;i++){
          const L=bounds[i-1],R=bounds[i]
          m.face([L,height,0],[R,height,0],[R,profile(R),0],[L,profile(L),0],metal,0xd1d1cc)
        }
      }
    }else{
      m.box(0,.223,.037,w,.063,.058,steel)
      for(const s of [-1,1])m.box(s*(w/2-.061),.033,.056,.1,2.896,.085,trim)
    }
  }
  m.place(shift(b,0,-7.801,Math.PI))
  for(const x of [-10.881,-5.411,5.217,10.694])shutter(m,near,x,0)
  if(!near){
    m.box(.233,.015,.033,1.187,2.264,.127,steel)
    panel(m,.233,.067,.104,1.029,2.127,0,0x9ca4a5)
    panel(m,.233,1.195,.11,.766,.794,glass)
  }else{
    m.box(.636,.904,.137,.057,.239,.091,iron)
    m.box(.233,2.421,.202,.556,.118,.331,steel,0,0,true)
    panel(m,.233,2.442,.374,.492,.067,0,0xf9f0cd)
    for(const x of [-15.88,-3.137,3.006,15.801])
      m.box(x,.034,.113,.087,2.892,.102,trim)
  }
  m.place(shift(b,16.206,-.737,turn))
  shutter(m,near,0,0,4.318)
  m.place(b)
}

function stacking(m,b,near){
  for(const [x,z,a] of racks){
    m.place(shift(b,x,z,a))
    if(!near){
      m.box(0,.068,0,5.521,.393,2.196,0x615445)
      m.box(0,.461,0,5.36,.512,2.023,0xbba17c)
    }else{
      for(const u of [-2.47,0,2.47]){
        m.box(u,.956,0,.064,.048,2.08,0x62615b)
        for(const s of [-1,1])m.box(u,.383,s*1.028,.063,.607,.054,iron)
      }
      for(let i=0;i<7;i++)m.box(.015,.972,(i-3)*.286,5.38,.039,.264,i%2?0xb69670:0xd1b489)
    }
  }
  m.place(b)
}
function details(m,b){
  const {rod}=sculpture(m,0,0)
  for(const [i,x] of [12.508,9.642].entries()){
    const z=6.661-i*.491,r=i?.109:.203
    rod([x,3.312,z],[x,3.99,z],r,r,0x9b9d9f,8)
    rod([x,3.984,z],[x,4.081,z],r*1.35,r*.799,steel,8)
  }
  // A short stack of pipe beside the east wall.
  for(let i=0;i<5;i++){
    const x=-18.162+(i%3)*.448+(i>2?.225:0),y=i>2?.592:.207
    rod([x,y,-6.825],[x,y,-2.119],.222,.222,i%2?0xc1bcb1:0xb1aca3,7)
  }
  for(const z of [-6.453,-2.467])m.box(-17.711,-.036,z,1.483,.116,.192,0x907856)
  m.box(-17.58,.012,-20.23,.217,6.097,.217,0x795b42)
  m.box(-17.58,5.564,-20.23,1.042,.089,.107,steel)
  for(const x of [-17.967,-17.193]){
    m.box(x,5.645,-20.23,.112,.199,.116,0x373a3c)
    m.box(x,5.221,-20.23,.347,.136,.309,steel,0,0,true)
    panel(m,x,5.249,-20.063,.279,.074,0,0xe9e6d5)
  }
  for(const p of fringe)shrub(m,...p)
}

// Paving continues west between the long roof lines. The two adjacent
// service approaches stay free of additional parking or road furniture.
function plan({area,patch}){
  const {gravel,stone,old,paint}=surface
  area(2.55,-16.556,52.478,18.393,0,0xb1a999,gravel,-.012)
  area(25.226,-3.365,17.9,15.795,0,0xbaaf9e,gravel,-.013)
  area(17.882,-.714,3.367,11.714,0,0xc7beb0,stone,-.007)
  area(-.188,-9.535,31.971,3.473,0,0xc6bcb0,stone,-.006)
  area(1.361,-15.991,43.152,6.466,0,0xbab4a8,old,-.01)
  patch([[-39.203,4.559],[-17.507,1.217],[-16.311,-9.289],[-41.766,-9.55]],-.009,0xb5afa4,old)
  patch([[-41.766,-9.55],[-16.311,-9.289],[-15.1,-25.694],[-38.97,-25.756]],-.009,0xaaa596,old)
  patch([[-29.697,6.39],[-36.923,12.146],[-43.496,3.764],[-38.88,-3.044]],-.006,0xb8b4a9,old)
  area(-17.611,-20.194,.708,.726,0,0xc0b8ad,stone,.009)
  for(let i=0;i<=5;i++)area(-14.906+i*5.546,-9.618,.026,3.316,0,0x99928b,paint,-.003)
}

const shop={
  x:305.96,z:463.99,angle:2.79934,open:true,plan,
  draw(m,b,near){
    m.place(b)
    if(near)details(m,b)
    else shopRoof(m)
    stacking(m,b,near)
    wall(m,b,near)
  },
  collide(solid,post){
    solid(.006,-3.2555,32.4,9.091)
    solid(1.65,4.5445,29.112,6.509)
    for(const [x,z,a] of racks)solid(x,z,5.521,2.196,a)
    solid(-17.711,-4.472,1.483,4.706)
    post(-17.58,-20.23,.149)
  }
}

const garage={...yardGarage,plan({area,patch}){
  area(0,.06,8.677,9.12,0,0xa09d96,surface.stone,.007)
  patch([[-4.866,4.587],[4.883,4.587],[5.493,14.093],[-5.775,13.005]],.003,0xbab6aa,surface.stone)
}}

// The two rows on the east apron follow the warehouse and the bend
// independently. The open area at the south end joins the service loop.
const hall={...yardHall,plan({patch,area}){
  const {old,stone,paint,gravel}=surface
  patch([[-53.351,9.903],[-26.823,9.736],[-26.823,-19.912],[-45.537,-18.467]],-.005,0x9e9890,old)
  patch([[-45.537,-18.467],[-26.823,-19.912],[-23.352,-26.063],[-42.164,-23.039]],-.005,0xb6afa4,old)
  area(-27.354,-.372,1.041,19.807,0,0xbab4ab,stone,.003)
  area(-22.784,-14.885,8.105,10.376,0,0xafa58f,gravel,-.011)
  for(let i=0;i<=11;i++)area(-30.653,8.584-i*2.548,5.533,.101,0,0xede9df,paint,.004)
  for(let i=0;i<=8;i++){
    const z=6.933-i*2.584
    area(-47.932+i*.736,z,5.627,.107,-.269,0xe9e3da,paint,.004)
  }
}}
export const collegeYard=[shop,garage,hall]
