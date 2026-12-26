// West side of Old Mill. The two pale metal roofs and the alley building
// follow the project outlines and Kentucky aerial. Elevations are estimates.
import {shift,panel,gable,turn,brick,concrete,glass,metal} from './kit.js'
import {surface} from '../pavement.js'

const linen=0xeee8dc,shadow=0x6e6b62,silver=0xc8ccca
const north={wall:0xe7e4d9,trim:0xf7f4e9,base:0x9c6e57,door:0x335451,shade:0x485856}
const south={wall:0xb78a6f,trim:0xf0ece3,base:0x86604e,door:0x6d3b39,shade:0x423e3a}

// Hipped standing-seam roofs. The end pitch can be steeper than the front.
function hip(m,x,z,w,d,y,rise,run,color,trim){
  const l=x-w/2,r=x+w/2,f=z+d/2,b=z-d/2,h=y+.16
  const a=[l,h,f],c=[r,h,f],e=[r,h,b],g=[l,h,b]
  const u=[l+run,h+rise,z],v=[r-run,h+rise,z]
  m.box(x,y,z,w,.16,d,trim,0,0,true)
  m.face(a,c,v,u,metal,color)
  m.face(c,e,v,null,metal,color)
  m.face(e,g,u,v,metal,color)
  m.face(g,a,u,null,metal,color)
  m.box(x,h+rise-.038,z,w-run*2,.069,.154,color)
}
function room(m,x,z,w,d,h,p){
  m.box(x,-.055,z,w,.509,d,p.base,brick)
  m.box(x,.454,z,w-.062,h-.454,d-.062,p.wall,p===south?brick:0)
}
function windowBay(m,x,z,w,p,near,n=1){
  const y=1.006,H=1.483
  if(!near){
    panel(m,x,y-.046,z,w+.105,H+.104,0,p.trim)
    for(let i=0;i<n;i++)
      panel(m,x+(i+(1-n)/2)*w/n,y,z+.014,w/n-.069,H,glass,0xc7cbd0)
    return
  }
  const step=w/n
  m.box(x,y-.094,z+.017,w+.211,.085,.163,p.trim)
  m.box(x,y+H+.017,z+.021,w+.169,.111,.109,p.trim)
  for(let i=0;i<n;i++){
    const u=x+(i+(1-n)/2)*step
    panel(m,u,y+.738,z+.031,step-.042,.053,0,p.trim)
    for(const side of [-1,1])
      panel(m,u+step*side*.156,y+.791,z+.037,.022,.692,0,p.trim)
  }
  if(w<1.31)for(const sign of [-1,1]){
    const u=x+sign*(w/2+.241)
    m.box(u,y-.025,z,.318,H+.064,.087,p.shade)
    for(const t of [.047,.799])panel(m,u,y+t,z+.046,.235,.658,0,p.door)
  }
}
function door(m,x,z,p,near){
  if(!near){
    m.box(x,.441,z,1.285,2.236,.109,p.trim)
    panel(m,x,.484,z+.062,1.056,2.097,0,p.door)
    panel(m,x,1.524,z+.07,.764,.894,glass,0xb8c3c0)
    return
  }
  m.box(x,.456,z+.078,1.196,.045,.194,shadow)
  for(const side of [-1,1]){
    panel(m,x+side*.211,.624,z+.071,.341,.781,0,p.shade)
    panel(m,x+side*.127,1.521,z+.074,.024,.907,0,p.trim)
  }
  panel(m,x,1.967,z+.083,.773,.03,0,p.trim)
  m.box(x+.436,1.282,z+.071,.089,.114,.145,0xbc9f6e)
  m.box(x-.885,2.021,z,.18,.346,.182,0x383735)
  m.box(x-.885,2.079,z+.063,.15,.215,.121,0xefe0b8)
}
function porch(m,p,near,x,wall,w,depth,entry,posts){
  const z=wall+depth
  if(!near){
    m.box(x,-.046,wall+depth/2,w,.493,depth,p.base,brick,concrete)
    m.box(x,.394,wall+depth/2,w+.064,.07,depth+.064,0xc4bcab,concrete,concrete)
    m.box(x,2.736,z-.172,w,.239,.226,p.trim,0,0,true)
    for(const u of posts)m.box(u,.464,z-.172,.169,2.287,.169,p.trim)
    for(let i=0;i<3;i++)
      m.box(entry,-.044,z+.176+.33*i,1.789,.39-.116*i,.33,0xc2b9a7,concrete,concrete)
  }else{
    for(const u of posts){
      const h=p===south?.693:.155
      m.box(u,.464,z-.172,.301,h,.301,p===south?p.base:p.trim,p===south?brick:0)
      for(const y of [.464+h,2.665])m.box(u,y,z-.172,.293,.077,.284,p.trim)
    }
    for(const side of [-1,1])m.box(x+side*(w/2-.13),.038,z-.11,.084,2.904,.087,p.trim)
  }
}
function louvers(m,x,y,z,w,n){
  panel(m,x,y,z,w,.348,0,shadow)
  for(let j=0;j<n;j++)panel(m,x,y+.025+j*.34/n,z+.009,w,.027,0,linen)
}
function northHouse(m,b,near){
  const p=north
  m.place(b)
  if(!near){
    room(m,.19,-.261,10.14,11.922,2.987,p)
    // The rear wing steps out into the yard beside the drive.
    room(m,-5.396,-2.326,1.577,5.668,2.747,p)
    hip(m,.19,4.704,10.946,7.36,2.964,1.572,2.662,silver,p.trim)
    hip(m,-2.98,-2.552,7.155,7.924,2.965,1.164,1.934,0xb3baba,p.trim)
    m.place(shift(b,1.54,-2.136,turn))
    hip(m,0,0,9.471,8.152,2.973,1.328,1.799,0xc5cbcc,p.trim)
    m.place(b)
    // Narrow centered pediment extends through the forward slope.
    gable(m,.251,6.952,2.898,3.117,3.045,1.047,silver,p.wall,p.trim,0,metal)
  }else{
    louvers(m,.251,3.243,8.3585,.726,6)
    for(let i=0;i<17;i++){
      const y=.538+.128*i
      for(const x of [-1.963,2.385])panel(m,x,y,5.673,3.344,.012,0,0xcfcdbf)
    }
    for(const x of [-4.779,5.158])m.box(x,.434,5.67,.137,2.562,.074,p.trim)
  }
  porch(m,p,near,.19,5.675,10.139,2.346,.251,[-4.54,-2.488,-.899,1.402,3.001,4.92])
  door(m,.251,5.7,p,near)
  for(const x of [-2.739,3.125])windowBay(m,x,5.696,1.833,p,near,2)
  for(const side of [-1,1]){
    m.place(shift(b,.19+side*5.07,0,side*turn))
    for(const z of side<0?[2.12,4.25]:[-4.731,-1.658,1.763,4.352])windowBay(m,-side*z,0,.862,p,near)
  }
  m.place(shift(b,.19,-6.222,Math.PI))
  for(const x of [-3.558,.869,3.689])windowBay(m,x,0,.954,p,near)
  m.place(b)
}
function southHouse(m,b,near){
  const p=south
  m.place(b)
  if(!near){
    room(m,1.968,-.681,12.904,10.314,2.976,p)
    room(m,-6.334,-3.326,4.194,5.174,2.671,p)
    hip(m,1.968,.301,13.715,13.002,2.954,1.795,3.349,0xc4c3be,p.trim)
    // Secondary roof of the narrow southern return and front hipped hood.
    hip(m,-5.967,-3.342,5.766,5.877,2.651,1.114,1.747,0xcecdca,p.trim)
    gable(m,1.836,4.643,3.073,2.936,3.759,.781,0xbcbdb9,p.trim,p.trim,0,metal)
    m.box(1.836,3.254,4.821,2.517,.522,2.278,p.trim)
  }else{
    louvers(m,1.836,3.824,5.961,.856,5)
    for(const x of [-3.2,.192,3.517,6.891])panel(m,x,.143,6.486,.439,.156,0,shadow)
  }
  porch(m,p,near,1.968,4.449,12.904,2.029,1.836,[-4.127,-1.46,.66,3.027,5.278,8.052])
  door(m,1.836,4.478,p,near)
  for(const x of [-2.392,6.273])windowBay(m,x,4.474,2.337,p,near,3)
  m.place(shift(b,8.42,0,turn))
  for(const x of [-2.868,.048,3.922])windowBay(m,x,0,1.051,p,near)
  m.place(shift(b,-4.484,0,-turn))
  windowBay(m,1.891,0,1.876,p,near,2)
  m.place(shift(b,-8.431,0,-turn))
  windowBay(m,-3.325,0,1.833,p,near,2)
  m.place(shift(b,1.968,-5.838,Math.PI))
  for(const x of [-4.721,-1.772,3.958])windowBay(m,x,0,1.036,p,near)
  m.place(b)
  door(m,-6.428,-.733,p,near)
  if(!near)for(let i=0;i<3;i++)m.box(-6.428,-.035,-.489+i*.327,1.502,.413-.127*i,.327,0xb9ac94,concrete)
}

// The smaller back building sits parallel to the narrow service lane.
// Set the long wall inward from the survey envelope to keep the lane free.
function alley(m,b,near){
  m.place(b)
  if(!near){
    m.box(.911,-.055,0,6.434,.232,8.152,0xaaa698,concrete)
    m.box(.911,.177,0,6.392,2.334,8.121,0xd9dad4,metal)
    gable(m,.911,0,6.922,8.653,2.485,.886,0x90969b,linen,linen,metal,metal)
  }else{
    louvers(m,.911,2.685,4.172,.713,4)
    for(const side of [-1,1]){
      m.box(.911+side*3.2,.015,4.036,.11,2.508,.12,linen)
      m.box(.911+side*3.392,2.43,0,.21,.119,8.69,linen)
    }
  }
  for(const c of [-.586,2.408]){
    if(!near){
      panel(m,c,.006,4.089,2.81,2.31,0,shadow)
      panel(m,c,.034,4.092,2.661,2.191,0,linen)
    }else{
      for(let i=1;i<5;i++)panel(m,c,.034+.438*i,4.103,2.651,.023,0,0xaeaead)
      for(const d of [-.927,-.309,.309,.927])panel(m,c+d,1.861,4.112,.509,.262,glass,0xb1babb)
      m.box(c,.544,4.118,.267,.039,.055,shadow)
    }
  }
  m.place(b)
}

function northPlan({patch,area}){
  // A straight concrete walk and a separate widening drive to the rear.
  patch([[-.329,8.505],[.832,8.505],[.838,17.76],[-.312,17.616]],.008,0xbfb9ad,surface.stone)
  for(let i=0;i<6;i++)area(.255,9.547+i*1.397,1.127,.024,0,0x968e83,surface.stone,.011)
  const drive=p=>patch(p,-.011,0x99968c,surface.old)
  drive([[10.714,2.75],[15.824,2.75],[17.178,18.487],[11.677,17.886]])
  drive([[7.337,-8.03],[14.505,-8.03],[15.824,2.75],[10.714,2.75]])
  drive([[4.306,-16.759],[13.886,-16.759],[14.505,-8.03],[7.337,-8.03]])
  drive([[11.677,17.886],[13.332,18.101],[13.043,20.419],[11.609,20.228]])
  area(5.881,1.837,.962,7.252,0,0x786552,surface.old,-.006)
}
function southPlan({patch,area}){
  // Narrow paths preserve the lawn between the gallery and Old Mill.
  area(1.836,9.939,1.121,5.193,0,0xb8b3a7,surface.stone,.009)
  area(-6.406,1.094,1.673,2.157,0,0xbeb8ac,surface.stone,.008)
  patch([[-9.267,-1.57],[-9.003,-.324],[-13.658,-.192],[-13.669,-1.632]],-.006,0xa49b89,surface.gravel)
  patch([[-10.142,-1.513],[-9.267,-1.57],[-8.86,1.49],[-10.049,1.49]],-.005,0xa49b89,surface.gravel)
  area(-8.019,.889,2.039,1.202,0,0xaaa18d,surface.gravel,-.004)
  patch([[-16.48,-5.341],[-13.107,-5.924],[-13.446,1.479],[-16.612,1.936]],-.009,0x807c72,surface.old)
  for(let i=0;i<4;i++)area(1.836,7.952+i*1.281,1.106,.025,0,0x938e83,surface.stone,.012)
}
function alleyPlan({patch}){
  patch([[-2.414,4.051],[4.065,4.051],[1.777,8.208],[-3.768,8.208]],-.007,0x827f78,surface.old)
}
export const millWest=[
  {x:151.64,z:376.96,angle:1.11903,open:true,draw:northHouse,plan:northPlan,
    collide(solid){
      solid(.19,.8995,10.14,14.243)
      solid(-5.396,-2.326,1.577,5.668)
      solid(.251,8.518,1.789,.99)
    }},
  {x:142.36,z:401.11,angle:1.05715,open:true,draw:southHouse,plan:southPlan,
    collide(solid){
      solid(1.968,.32,12.904,12.316)
      solid(-6.334,-3.326,4.194,5.174)
      solid(1.836,6.979,1.789,.986)
      solid(-6.428,-.157,1.502,.989)
    }},
  {x:123.65,z:408.52,angle:1.21428,open:true,draw:alley,plan:alleyPlan,
    collide(solid){solid(.911,0,6.434,8.152)}}
]
