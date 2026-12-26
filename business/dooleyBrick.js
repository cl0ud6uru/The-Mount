// Paired brick fronts on Bardstown just past Lloyd House. The right entrance
// sits between the garage return and the smaller shuttered window gable.
import {concrete,gable,metal,panel,shift,turn} from './kit.js'
import {finish} from './village/finishes.js'
import {plantBeds} from './village/landscape.js'

const brick=0xad6250,roof=0x55535a,trim=0xf1ede2,shade=0xbcb7ad,shutter=0x30282a
// Each interval has an independent front and rear wall. The collision shell
// follows these same offsets so both sheltered entrance walks stay open.
const bays=[
  [-12.65,-6.91,9.9,-10.5],[-6.91,-1.08,6.19,-10.5],
  [-1.08,-.06,10.5,-10.5],[-.06,4.58,10.5,-9.46],
  [4.58,6.50,5.48,-9.46],[6.50,11.12,6.94,-9.46]
]
const garages=[[-9.78,9.9],[1.75,10.5]]
const shrubs=[
  [-12.36,10.24,.24,.42],[-12.88,10.1,.29,.36],[-7.48,10.24,.23,.43],
  [-3.18,6.64,.34,.49],[-2.5,6.61,.32,.58],[-1.82,6.6,.28,.39],
  [-.68,10.83,.27,.47],[4.04,10.83,.22,.38],
  [7.12,7.43,.28,.49],[7.9,7.51,.27,.38],[9.22,7.52,.32,.66],
  [10.05,7.55,.27,.39],[11.83,6.41,1.08,2.93],[12.43,7.24,.6,1.26]
]
function wall(m,a,b,x,z,rear=false){
  const n=Math.max(1,Math.round(Math.hypot(x-a,z-b)/2.65))
  const at=(i,y)=>[a+(x-a)*i/n,y,b+(z-b)*i/n]
  for(let i=0;i<n;i++){
    m.face(at(i,-.043),at(i+1,-.043),at(i+1,.126),at(i,.126),concrete,0xb6a798)
    m.face(at(i,.126),at(i+1,.126),at(i+1,2.92),at(i,2.92),
      rear?finish.siding:finish.blend,rear?0xdbd6cb:brick,[.82,.82,.96,.96])
  }
}

function shell(m){
  for(const [i,[l,r,front,back]] of bays.entries()){
    wall(m,l,front,r,front)
    wall(m,r,back,l,back,true)
    if(i){
      const [,,f,v]=bays[i-1]
      if(f!==front)wall(m,l,f,l,front)
      if(v!==back)wall(m,l,back,l,v,true)
    }
  }
  wall(m,-12.65,-10.5,-12.65,9.9)
  wall(m,11.12,6.94,11.12,-9.46)
  // The metal seams run down each slope. Four atlas spans bring the pitch
  // of the ribs on the long roof close to that of the three smaller ridges.
  const l=-12.96,r=11.43,z=-2.02,y=2.91,top=7.63
  for(const s of [-1,1]){
    const v=z+s*8.84,X=s>0?r:l
    const edge=i=>(s>0?l:r)+s*(r-l)*i/4
    for(let i=0;i<4;i++){
      const a=edge(i),u=edge(i+1)
      m.face([a,y+.137,v],[u,y+.137,v],[u,top,z],[a,top,z],metal,roof)
    }
    m.face([edge(0),y,z],[edge(4),y,z],[edge(4),y,v],[edge(0),y,v],0,shade)
    m.box((l+r)/2,y,v,r-l,.137,.114,trim)
    // Box out the lap siding below the end rake to cover the cross-gable returns.
    const x=X-s*.022
    m.face([x,2.92,z+s*8.84],[x,2.92,z-s*8.84],[x,top-.137,z],null,finish.siding,0xd8d1c2)
    m.box(x,2.855,z,.061,.096,17.69,trim)
    for(const end of [-1,1]){
      const a=z+end*8.84,u=[X,y,a],p=[X,top-.137,z],h=[X,top,z],q=[X,y+.137,a]
      const A=[x,2.92,a],B=[x,top-.137,z]
      if(end===s){m.face(u,p,h,q,0,trim);m.face(A,B,p,u,0,shade)}
      else{m.face(p,u,q,h,0,trim);m.face(B,A,u,p,0,shade)}
    }
  }
  m.box((l+r)/2,top-.04,z,r-l+.046,.093,.164,0x46444b)
  for(const [x,front,w,rise] of [[-9.78,9.9,6.28,2.05],[1.75,10.5,6.19,2.09],[8.81,6.94,5.08,1.58]]){
    const end=front+.173,start=1.87
    gable(m,x,(start+end)/2,w,end-start,2.89,rise,roof,brick,trim,finish.gable,metal)
    m.box(x,3.003+rise,(start+end)/2,.108,.068,end-start+.07,0x45444b)
    for(const side of [-1,1])m.box(x+side*w/2,2.851,(front+6.52)/2,.118,.149,front-6.17,trim)
  }
}

function garage(m,x,z,near){
  if(!near){
    m.box(x,.014,z+.014,3.84,2.21,.099,shade)
    for(let j=0;j<4;j++)for(let i=-2;i<=2;i++)
      panel(m,x+i*.737,.032+j*.528,z+.068,.737,.528,finish.panel,0xfdfbf6)
    for(const s of [-1,1])m.box(x+s*1.89,.018,z+.073,.084,2.193,.116,trim)
    m.box(x,2.146,z+.073,3.861,.088,.117,trim)
    return
  }
  panel(m,x,2.242,z+.013,3.87,.176,finish.soldier,brick)
  m.box(x,.841,z+.091,.193,.034,.038,0x9d988f)
  m.box(x,2.361,z+.108,.113,.201,.129,0x6b5142)
  m.box(x,2.397,z+.186,.119,.143,.095,0xf3dbad)
  m.box(x,2.539,z+.169,.192,.044,.181,shutter)
}

function doorway(m,x,z,near){
  if(!near){
    m.box(x,.027,z+.14,1.17,.118,.28,0xb7ada0,concrete,concrete)
    m.box(x,.143,z+.036,1.054,2.154,.098,trim)
    panel(m,x,.165,z+.091,.914,2.065,finish.door,0x55413a)
    panel(m,x,.628,z+.097,.772,1.499,87,0xa2a8a8)
    return
  }
  m.box(x,.588,z+.114,.854,.062,.043,shade)
  m.box(x+.375,1.017,z+.145,.039,.135,.064,0xc6a562)
  m.box(x-.711,1.66,z+.071,.118,.261,.125,shutter)
  m.box(x-.711,1.719,z+.146,.121,.173,.101,0xf2dbb7)
  m.box(x-.711,1.892,z+.121,.165,.058,.174,shutter)
}

function sash(m,x,z,near,blind=false,front=true){
  if(!near){
    m.box(x,1.062,z+.024,.921,1.538,.087,trim)
    panel(m,x,1.122,z+.072,.805,1.418,blind?finish.blinds:87,blind?0xd6d2c7:0xffffff)
    m.box(x,1.018,z+.064,1.031,.061,.154,trim)
    if(front)for(const s of [-1,1])
      panel(m,x+s*.664,1.038,z+.042,.334,1.586,finish.shutter,shutter)
    return
  }
  if(front){
    m.box(x,2.59,z+.069,1.058,.082,.134,trim)
    for(const i of [-1,1])panel(m,x+.136*i,1.122,z+.081,.022,1.421,0,trim)
    for(const v of [1.465,2.188])panel(m,x,v,z+.082,.82,.022,0,trim)
  }
  panel(m,x,1.808,z+.085,.837,.049,0,trim)
}

function details(m,b){
  // Rainwater leaders, a junction box on the east garage return and a
  // short flue above the ridge are visible on the oblique approach.
  for(const [x,z] of [[-12.59,9.9],[-6.97,9.9],[-1.02,10.5],[4.52,10.5],[11.06,6.94]]){
    m.box(x,.191,z+.084,.078,2.758,.087,shade)
    m.box(x,.126,z+.174,.089,.101,.271,shade)
    for(const y of [.59,2.12])m.box(x,y,z+.094,.103,.033,.107,trim)
  }
  m.box(4.632,1.293,8.776,.161,.254,.26,0x8f7b67)
  m.box(4.616,1.544,8.776,.062,1.369,.049,0x866153)
  m.box(-6.17,7.31,-1.71,.144,.676,.144,0x393537)
  m.box(-6.17,7.953,-1.71,.223,.067,.223,0x282629)
  // Clip the mulch to the two drives and the apron joining them.
  plantBeds(m,b,{x:b.x,shrubs,
    drive:[[-9.77,9.89,3.98],[-9.855,17.26,4.43]],
    drive2:[[1.755,10.49,3.91],[1.74,17.26,4.34]],
    walk:[[-7.64,14.235,6.05],[-.43,14.235,6.05]]
  })
}

export const brickHouse={
  x:451.78,z:248.51,angle:-.39336,open:true,
  draw(m,b,near){
    m.place(b)
    if(!near)shell(m)
    for(const [x,z] of garages)garage(m,x,z,near)
    doorway(m,-5.42,6.19,near)
    doorway(m,5.54,5.48,near)
    sash(m,-2.83,6.19,near,true)
    sash(m,8.72,6.94,near)
    for(const s of [-1,1]){
      m.place(shift(b,s>0?11.12:-12.65,-4.49,s*turn))
      sash(m,0,0,near,true,false)
      m.place(shift(b,s>0?5.48:-6.06,s>0?-9.46:-10.5,Math.PI))
      for(const x of [-2.85,.72,2.87])sash(m,x,0,near,x<0,false)
    }
    m.place(b)
    if(near)details(m,b)
  },
  collide(solid){
    for(const [l,r,f,v] of bays)solid((l+r)/2,(v+f)/2,r-l,f-v)
    solid(11.95,6.55,1.61,1.667)
  }
}
