import {shift,turn,panel,courses,shrub,iron} from './kit.js'
import {finish} from './village/finishes.js'
import {surface} from '../pavement.js'
import {sculpture} from '../sissyPatio.js'
import {winterWreath} from './holidayTrim.js'

// On the inside of East Street's bend the five front doors share a long
// ridge. A smaller brick gable projects out of each taller clapboard gable.
const bays=[-18.28,-9.14,0,9.14,18.28]
const clay=0xd9c4a9,edge=0xf4efe3,siding=0xb6a993,roof=0x695851
const front=4.74,projected=5.46,half=22.85,back=-5.44
const tree=[-23.93,5.82],bin=[9.82,6.29]
const hydrant=[-28.893,-6.678]
const chairs=[-1,1].map(s=>[-9.759+s*.819,5.953,-s*.361])

function mainRoof(m){
  const a=back-.4,b=front+.4,z=(a+b)/2,y=2.76,t=.14,h=6.19,w=half+.31
  for(const s of [-1,1]){
    // Split the long shingle courses without breaking the ridge.
    const e=s>0?b:a
    for(let i=0;i<7;i++){
      const l=s*w*(2*i/7-1),r=l+s*2*w/7
      m.face([l,y+t,e],[r,y+t,e],[r,h+t,z],[l,h+t,z],finish.hip,roof)
    }
    m.face([-s*w,h,z],[s*w,h,z],[s*w,y,e],[-s*w,y,e],0,edge)
    const soffit=e-.43*s
    m.face([-s*w,y,soffit],[s*w,y,soffit],[s*w,y,e],[-s*w,y,e],0,edge)
    m.face([-s*w,y,e],[s*w,y,e],[s*w,y+t,e],[-s*w,y+t,e],0,edge)
    const x=s*half,u=s*w
    m.face([x,y,e],[x,y,s>0?a:b],[x,h,z],null,finish.siding,siding)
    for(const [p,q,v,V] of [[e,z,y,h],[z,s>0?a:b,h,y]])
      m.face([u,v,p],[u,V,q],[u,V+t,q],[u,v+t,p],0,edge)
  }
}

function crossRoof(m,x,z,w,rise,brick){
  const y=2.78,t=.146,h=y+rise,end=z+.276,start=brick?4.75:-.25
  m.face([x-w,y,z],[x+w,y,z],[x,h,z],null,
    brick?finish.gable:finish.siding,brick?clay:siding)
  for(const s of [-1,1]){
    const p=x+s*w,A=s<0?end:start,B=s<0?start:end
    m.face([p,y+t,A],[x,h+t,A],[x,h+t,B],[p,y+t,B],finish.shingle,roof)
    m.face([p,y,B],[x,h,B],[x,h,A],[p,y,A],0,edge)
    m.face([p,y,B],[p,y,A],[p,y+t,A],[p,y+t,B],0,edge)
    const l=s<0?p:x,r=s<0?x:p,u=s<0?y:h,v=s<0?h:y
    m.face([l,u,end],[r,v,end],[r,v+t,end],[l,u+t,end],0,edge)
  }
}

function shell(m){
  m.box(0,-.045,(front+back)/2,half*2,2.836,front-back,siding,finish.siding)
  courses(m,0,-.01,front+.006,half*2,2.79,clay,finish.blend,2.69)
  mainRoof(m)
  for(const c of bays){
    const x=c+2.04
    m.box(x,-.04,5.08,3.95,2.829,.76,clay,finish.blend)
    crossRoof(m,c+1.5,4.99,3.092,3.267,false)
    crossRoof(m,x,projected+.008,2.285,2.312,true)
    m.box(c-3.006,2.686,5.144,3.27,.131,.128,edge,0,0,true)
    for(const s of [-1,1])m.box(x+s*2.061,2.71,5.589,.394,.107,.41,edge,0,0,true)
  }
}

// The arch has its own curved brick soldier course. The muntins radiate
// from a small inner semicircle above the central meeting stile.
function fanlight(m,x,i,near){
  const y=2.292,z=projected+.058,pt=(a,r,d)=>[x+r*Math.cos(a),y+r*Math.sin(a),z+d]
  const band=(a,b,r,R,d,tint,tile=0)=>
    m.face(pt(a,r,d),pt(a,R,d),pt(b,R,d),pt(b,r,d),tile,tint)
  for(let j=0;j<12;j++){
    const a=j*Math.PI/12,b=(j+1)*Math.PI/12
    if(!near){
      m.face([x,y,z],pt(a,.872,0),pt(b,.872,0),null,0,0x34414a)
      band(a,b,.872,.941,0,edge)
      band(a,b,.941,1.141,-.018,clay,finish.arch)
    }else{
      band(a,b,1.141,1.184,-.011,0x975e45)
      band(a,b,.302,.329,.009,0xd4cbb4)
      if(j&&j%2===0)band(a-.018,a+.018,.329,.872,.009,0xd4cbb4)
    }
  }
  if(!near){
    panel(m,x,.704,z,1.882,y-.704,0,edge)
    for(const s of [-1,1]){
      const u=x+s*.456
      panel(m,u,.769,z+.008,.829,1.454,87)
      if(i===3||i===4)panel(m,u,i===3?.77:1.53,z+.014,.829,i===3?1.45:.69,finish.blinds,0xefeadd)
      panel(m,u,1.481,z+.021,.844,.047,0,edge)
    }
    m.box(x,.618,z-.008,2.064,.094,.18,0xb29b84,finish.soldier)
    return
  }
  for(const s of [-1,1]){
    const u=x+s*.456
    for(const d of [-1,1])panel(m,u+d*.139,.767,z+.026,.022,1.457,0,edge)
    for(const h of [1.12,1.873])panel(m,u,h,z+.023,.831,.024,0,edge)
    panel(m,x+s*1.163,.43,z-.013,.042,y-.43,0,0x975e45)
  }
}

function lantern(m,x,z){
  m.box(x,1.908,z,.114,.273,.081,iron)
  m.box(x,1.949,z+.078,.149,.161,.127,0xf2d697)
  for(const y of [1.916,2.108])m.box(x,y,z+.08,.183,.039,.175,iron)
}

function openings(m,c,i,near){
  const g=c-2.949,d=c-.619,z=front+.04
  fanlight(m,c+2.04,i,near)
  if(!near){
    m.box(g,.007,z,2.896,2.413,.095,edge)
    panel(m,g,.023,z+.056,2.729,2.322,0,0x988e80)
    for(let k=0;k<4;k++)panel(m,g,.03+.576*k,z+.066,2.674,.562,0,0xece7db)
    m.box(d,.083,z,1.126,2.338,.118,edge)
    panel(m,d,.152,z+.067,.98,2.226,finish.door,i===3?0x6c3234:0x772d35)
    m.box(d,.022,5.032,1.244,.117,.591,0xc4b6a0)
    return
  }
  for(let k=0;k<4;k++)for(let j=0;j<4;j++)
    panel(m,g+(j-1.5)*.647,.057+.576*k,z+.074,.624,.514,finish.panel,0xf3f1e9)
  lantern(m,c-1.441,z+.028)
  lantern(m,c+.209,projected+.047)
  m.box(d+.376,1.019,z+.098,.064,.128,.084,0xb99c61)
  m.box(d,.14,5.112,.852,.011,.388,0x524f47)
  if(i===1||i===3){
    const p=(j,r)=>[d+r*Math.cos(j*Math.PI/6),1.63+r*Math.sin(j*Math.PI/6),z+.078]
    for(let j=0;j<12;j++)
      m.face(p(j,.138),p(j,.224),p(j+1,.224),p(j+1,.138),0,j%3?0xc5ba97:0xf2e9d7)
    panel(m,d,1.39,z+.087,.13,.087,0,0x993f38)
    winterWreath(m,d,1.63,z+.112)
  }
  m.box(c-4.485,.054,4.827,.077,2.668,.081,edge)
  m.box(c-4.485,2.641,4.956,.083,.092,.317,edge)
}

function garden(m,b){
  for(const [i,c] of bays.entries()){
    const x=c+2.04
    for(const s of [-1,0,1])shrub(m,x+s*1.024,6.028+.085*s,.49+.062*((i+s+2)%3),.53+.075*((i-s+1)%4))
  }
  for(const [z,r,h] of [[-4.47,.937,1.75],[-1.51,1.071,2.196],[1.87,1.328,2.59]]){
    shrub(m,-23.659,z,r*.85,h*.96)
    shrub(m,-23.841,z-r*.37,r*.61,h*.67)
    shrub(m,-23.816,z+r*.41,r*.55,h*.72)
  }
  // Two blue folding chairs flank the second red door.
  for(const chair of chairs){
    m.place(shift(b,...chair))
    m.box(0,.409,0,.526,.067,.485,0x475c73)
    m.box(0,.467,-.22,.531,.414,.051,0x576e7d)
    for(const u of [-.224,.224])for(const v of [-.193,.193])m.box(u,.016,v,.033,.405,.033,iron)
  }
  m.place(b)
  const [x,z]=bin
  m.box(x,.068,z,.581,.946,.668,0x3d4437)
  m.box(x,.997,z,.638,.089,.719,0x2b352d)
  for(const s of [-1,1])m.box(x+.28*s,.016,z-.238,.069,.189,.193,iron)
}

function endDetails(m,b){
  // Two low service banks on the clapboard wall beside the ranch.
  m.place(shift(b,half,0,turn))
  const metal=0x898c87
  for(let i=0;i<5;i++){
    const x=-3.252+i*.527
    m.box(x,.008,.12,.059,.449,.068,iron)
    m.box(x,.347,.098,.341,.297,.193,metal)
    sculpture(m,x,.187).rod([0,.51,0],[0,.51,.081],.123,.103,0x676c68,6)
  }
  for(const x of [3.16,3.686,4.212]){
    m.box(x,.017,.115,.067,.682,.072,iron)
    m.box(x,.554,.083,.484,.723,.166,0xabaea8)
    m.box(x,.792,.176,.169,.135,.043,iron)
  }
  // An orange hydrant stands on the inside lawn where East turns south.
  m.place(shift(b,...hydrant,-1.66))
  const {rod}=sculpture(m,0,0),body=0xcb5925,cap=0xd9773f
  rod([0,-.026,0],[0,.659,0],.143,.117,body,8)
  rod([0,.613,0],[0,.697,0],.182,.182,cap,8)
  rod([0,.689,0],[0,.797,0],.152,.082,body,8)
  rod([0,.788,0],[0,.844,0],.053,.053,cap)
  rod([-.231,.442,0],[.231,.442,0],.096,.096,cap)
  rod([0,.364,.066],[0,.364,.209],.107,.107,body)
  m.place(b)
}

function draw(m,b,near){
  m.place(b)
  if(!near)shell(m)
  for(const [i,c] of bays.entries())openings(m,c,i,near)
  if(near){
    garden(m,b)
    endDetails(m,b)
    m.box(-half-.03,2.886,-3.862,.078,.183,.168,edge)
    m.box(-half-.051,.083,4.646,.082,2.645,.089,edge)
    m.box(-half-.051,2.649,4.776,.085,.091,.355,edge)
    m.place(shift(b,0,back,2*turn))
    for(const c of bays){
      for(const x of [c-2.793,c+2.51]){
        panel(m,x,.84,.021,1.025,1.48,0,edge)
        panel(m,x,.909,.036,.889,1.344,87)
        panel(m,x,1.559,.048,.898,.047,0,edge)
      }
      panel(m,c,.031,.019,1.079,2.17,0,edge)
      panel(m,c,.074,.035,.941,2.058,finish.door,0xb7ab96)
    }
  }
  m.place(b)
}

// Edge of pavement, inner end of the sidewalk and lawn edge along the
// bend. Offsets follow the game's mitered joins on East Street.
const verge=[
  [[22.96,12.328],[22.96,10.226],[22.96,4.61]],
  [[-9.178,11.505],[-9.06,9.419],[-9.04,4.61]],
  [[-23.496,10.26],[-23.09,8.198],[-22.724,4.61]],
  [[-27.957,8.87],[-26.957,6.993],[-22.724,3.391]],
  [[-30.825,6.565],[-29.13,5.246],[-22.724,1.922]],
  [[-32.358,3.217],[-30.32,2.648],[-22.724,.015]],
  [[-32.884,-1.324],[-30.788,-1.39],[-22.724,-2.53]],
  [[-32.583,-7.089],[-30.503,-6.847],[-22.724,-7.018]],
  [[-32.157,-9.434],[-30.116,-9.018],[-22.724,-9.018]]
]
const mix=([x,z],[u,v],t)=>[x+t*(u-x),z+t*(v-z)]
// Follow the original road seam exactly. Round the two sides of the
// path inside the turn with short, tangent quadratic sections.
function roundedVerge(){
  const points=verge.slice(0,3)
  for(let i=3;i<verge.length-1;i++){
    for(let step=0;step<6;step++){
      const t=step/6
      points.push(verge[i].map((p,j)=>{
        const a=mix(verge[i-1][j],p,.5),b=mix(p,verge[i+1][j],.5)
        if(j===0)return t<.5?mix(a,p,t*2):mix(p,b,2*t-1)
        return mix(mix(a,p,t),mix(p,b,t),t)
      }))
    }
  }
  points.push(verge.at(-1).map((p,j)=>mix(verge.at(-2)[j],p,.5)),verge.at(-1))
  return points
}
function plan({patch,area,tree:plant}){
  const grass=0x768545,stone=0xb9b09f,joint=0x928979
  const path=roundedVerge()
  let distance=0
  for(let i=1;i<path.length;i++){
    const [a,b,c]=path[i-1],[p,q,r]=path[i]
    const length=Math.hypot(q[0]-b[0],q[1]-b[1])
    const outer=mix(a,b,.45),next=mix(p,q,.45)
    patch([a,p,mix(p,q,.211),mix(a,b,.211)],.002,0xbcb4a7,surface.stone)
    patch([mix(a,b,.211),mix(p,q,.211),next,outer],-.008,grass,surface.grass)
    patch([outer,next,q,b],.007,stone,surface.stone)
    patch([b,q,r,c],-.008,grass,surface.grass)
    for(let j=1.54-distance%1.54;j<=length;j+=1.54){
      const t=j/length,k=Math.min(.018/length,t)
      patch([mix(outer,next,t-k),mix(outer,next,t),mix(b,q,t),mix(b,q,t-k)],.01,joint,surface.stone)
    }
    distance+=length
  }
  const curb=x=>{
    const [[u,v]]=x< -9.178?verge[2]:verge[0]
    return 11.505+(x+9.178)*(v-11.505)/(u+9.178)
  }
  for(const c of bays){
    const l=c-4.471,r=c+.048,a=4.719
    const point=(x,t)=>[x,a+(curb(x)-a)*t]
    const slab=(u,v,f,t,h,color)=>patch([point(u,f),point(v,f),point(v,t),point(u,t)],h,color,surface.stone)
    slab(l,r,0,1,.016,stone)
    for(const t of [1/3,2/3])slab(l,r,t-.003,t,.019,joint)
    slab(c-1.92,c-1.901,0,1,.021,joint)
    area(c+2.058,6.016,3.879,1.281,0,0x664a39,surface.old,.004)
  }
  area(0,-7.048,45.44,3.628,0,grass,surface.grass,-.008)
  plant(...tree,5.73,1,.824)
  // A broad shade tree across the street stands alone in the open lot.
  area(1.32,27.08,7.28,8.1,0,0x768846,surface.grass,-.029)
  plant(1.4,27.72,11.64,0,1.13)
}

export const bend31={
  x:424.26,z:384.01,angle:2.71221,open:true,draw,plan,
  collide(solid,post){
    solid(0,(front+back)/2,half*2,front-back)
    for(const c of bays)solid(c+2.04,5.112,3.95,.79)
    for(const [x,z,a] of chairs)solid(x,z,.526,.49,a)
    solid(...bin,.613,.69)
    solid(half+.11,2.198,.22,2.471)
    solid(half+.095,-3.686,.19,1.551)
    post(...hydrant,.178)
  }
}
