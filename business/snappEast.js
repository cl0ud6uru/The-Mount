// East of Dooley Drive. The aerial establishes the ridges, return,
// decks and hardstanding. Exterior finishes and openings are estimates.
import {shift,turn,panel,glass,concrete,brick,shingle,gable,shrub} from './kit.js'
import {surface} from '../pavement.js'

const porcelain=0xf1ebe1,iron=0x44443e,oak=0xa5815e,stone=0xb9b2a6
const gray={roof:0x848987,wall:0xd2d2c9,door:0x384f54,trim:0xf0eee3,shade:0x414a4d}
const sand={roof:0xb3a593,wall:0xe5d9c6,door:0x654137,trim:0xf3ebde,shade:0x594d44}
function shell(m,x,z,w,d,p){
  m.box(x,-.049,z,w,.327,d,p===gray?0x9d9b94:0x9f7563,p===gray?concrete:brick,concrete)
  m.box(x,.278,z,w-.026,2.549,d-.026,p.wall)
}
function sash(m,x,z,p,near,n=1,shutters=false){
  const width=n===1?.937:n===2?1.689:2.427,h=1.356,y=.891
  if(!near){
    panel(m,x,y-.048,z,width+.115,h+.116,0,p.trim)
    for(let i=0;i<n;i++)panel(m,x+width*((i+.5)/n-.5),y,z+.014,width/n-.059,h,glass,0xc6cdd1)
    if(shutters)for(const sign of [-1,1])panel(m,x+sign*(width*.5+.246),y-.052,z+.016,.304,h+.091,0,p.shade)
    return
  }
  m.box(x,y-.109,z+.03,width+.227,.081,.142,p.trim)
  m.box(x,y+h+.042,z+.018,width+.191,.089,.119,p.trim)
  for(let i=0;i<n;i++){
    const u=x+width*((i+.5)/n-.5)
    panel(m,u,y+.674,z+.031,width/n-.028,.051,0,p.trim)
    panel(m,u,y+.727,z+.044,.019,.629,0,p.trim)
    if(p===sand)panel(m,u,y+1.027,z+.051,width/n-.032,.021,0,p.trim)
  }
  if(shutters)for(const s of [-1,1])for(let j=0;j<8;j++)
    panel(m,x+s*(width*.5+.246),y+.077+j*.17,z+.028,.232,.019,0,0x81746a)
}
function door(m,x,z,p,near){
  if(!near){
    m.box(x,.236,z+.031,1.246,2.177,.123,p.trim)
    panel(m,x,.256,z+.105,1.064,2.084,0,p.door)
    panel(m,x,1.536,z+.117,.747,.607,glass)
  }else{
    for(const s of [-1,1]){
      panel(m,x+s*.205,.47,z+.114,.348,.925,0,p.shade)
      panel(m,x+s*.127,1.532,z+.128,.027,.622,0,p.trim)
    }
    panel(m,x,1.845,z+.137,.751,.029,0,p.trim)
    m.box(x+.449,1.113,z+.106,.088,.095,.158,0x947f61)
    m.box(x,.257,z+.175,1.112,.03,.322,stone)
    m.box(x-.876,1.979,z+.035,.139,.301,.16,iron)
    m.box(x-.876,2.017,z+.117,.121,.198,.116,0xf0dbaf)
    m.box(x-.876,2.237,z+.082,.227,.061,.192,iron)
  }
}
function trim(m,lo,hi,z,p){
  for(let i=1;i<16;i++)panel(m,(lo+hi)*.5,.256+i*.154,z-.008,hi-lo,.011,0,p===gray?0xb3b5af:0xc4b59e)
  for(const x of [lo+.082,hi-.082]){
    m.box(x,.218,z,.099,2.559,.073,p.trim)
    m.box(x,.114,z+.049,.113,.123,.219,p.trim)
  }
}
function ac(m,x,z){
  m.box(x,.014,z,.937,.113,.936,stone,concrete,concrete)
  m.box(x,.127,z,.797,.827,.804,0x939490,5)
  m.box(x,.948,z,.851,.062,.877,0x77797a,0,5)
}

// Direction of the boards is perpendicular to the long wall.
function deck(m,x,z,w,d,near){
  if(!near){
    m.box(x,.041,z,w,.206,d,oak)
    for(const s of [-1,1])for(const u of [x-w/2+.072,x+w/2-.072])
      m.box(u,-.022,z+s*(d/2-.066),.118,.526,.118,0x77573b)
  }else{
    const count=Math.round(d/.181)
    for(let i=1;i<count;i++)m.box(x,.245,z+(i/count-.5)*d,w,.006,.016,0x694c36)
  }
}
function narrow(m,b,near){
  m.place(b)
  const p=gray
  if(!near){
    shell(m,0,-.278,7.143,16.952,p)
    gable(m,0,-.278,7.824,17.723,2.784,1.062,p.roof,p.wall,p.trim)
    // Pale landing at the street side and projecting timber rear platform.
    m.box(-4.187,-.035,1.383,1.294,.273,2.028,stone,concrete,concrete)
    m.box(-5.013,-.031,1.383,.367,.155,2.035,stone,concrete,concrete)
    m.box(.127,-.028,8.754,1.777,.248,1.169,stone,concrete,concrete)
  }else{
    for(const z of [-5.604,-3.53,-1.407,1.535,4.479]){
      m.box(.713,3.686,z,.223,.194,.225,0x777977)
      m.box(.713,3.846,z,.311,.058,.323,0x575856)
    }
    ac(m,4.436,-6.517)
    for(const z of [-2.89,-1.86])shrub(m,-4.211,z,.516,.873)
  }
  deck(m,4.822,4.916,2.565,3.417,near)
  door(m,.127,8.198,p,near)
  for(const x of [-2.255,2.407])sash(m,x,8.198,p,near,1,true)
  if(near){
    trim(m,-3.564,3.564,8.198,p)
    panel(m,0,2.96,8.432,.778,.365,0,iron)
    for(let i=0;i<5;i++)panel(m,0,2.997+i*.069,8.443,.719,.017,0,p.trim)
  }
  m.place(shift(b,-3.5715,0,-turn))
  door(m,1.383,0,p,near)
  for(const x of [-6.926,-3.348,5.239])sash(m,x,0,p,near,x===5.239?2:1,true)
  if(near)trim(m,-8.744,8.184,0,p)
  m.place(shift(b,3.5715,0,turn))
  door(m,-4.844,0,p,near)
  for(const x of [-1.233,3.074])sash(m,x,0,p,near,2)
  if(near)trim(m,-8.184,8.744,0,p)
  m.place(shift(b,0,-8.754,Math.PI))
  for(const x of [-1.837,1.837])sash(m,x,0,p,near,2)
  m.place(b)
}

// Continuous roof valley. The return ridge dies into the back slope,
// leaving the full long front plane and its projecting porch intact.
function roof(m){
  const l=-13.139,r=12.761,f=8.144,k=-1.679,u=-6.056,v=-9.39
  const y=2.913,Y=4.592,a=(k+f)*.5,x=(u+l)*.5,h=4.103
  const p=sand
  const frontLeft=[l,y,f],frontRight=[r,y,f],left=[l,Y,a],right=[r,Y,a]
  const join=[x,h,k+(a-k)*(h-y)/(Y-y)],peak=[x,h,v]
  const panel=(A,B,C,D=null)=>m.face(A,B,C,D,shingle,p.roof)
  panel(frontLeft,frontRight,right,left)
  panel([r,y,k],[u,y,k],join,right)
  panel(right,join,left)
  panel([l,y,k],left,join)
  panel([l,y,v],[l,y,k],join,peak)
  panel([u,y,k],[u,y,v],peak,join)
  // Painted soffit, gable walls and overhanging rakes.
  m.box((l+r)/2,y-.154,a,r-l,.154,f-k,p.trim,0,0,true)
  m.box(x,y-.154,(v+k)/2,u-l,.154,k-v,p.trim,0,0,true)
  for(const s of [-1,1]){
    const X=s<0?l:r,A=s<0?k:f,B=s<0?f:k,wall=X-s*.157
    m.face([wall,y-.131,A],[wall,y-.131,B],[wall,Y-.131,a],null,0,p.wall)
    for(const [L,R,t,T] of [[A,a,y,Y],[a,B,Y,y]]){
      m.face([X,t-.131,L],[X,T-.131,R],[X,T,R],[X,t,L],0,p.trim)
      m.face([X,t-.131,L],[wall,t-.131,L],[wall,T-.131,R],[X,T-.131,R],0,p.trim)
    }
  }
  m.face([u,y-.128,v+.144],[l,y-.128,v+.144],[x,h-.128,v+.144],null,0,p.wall)
  for(const [L,R,t,T] of [[u,x,y,h],[x,l,h,y]]){
    m.face([L,t-.128,v],[R,T-.128,v],[R,T,v],[L,t,v],0,p.trim)
    m.face([L,t-.128,v],[L,t-.128,v+.144],[R,T-.128,v+.144],[R,T-.128,v],0,p.trim)
  }
  m.box((l+r)/2,Y-.028,a,r-l,.047,.152,p.roof)
  m.box(x,h-.031,(v+join[2])/2,.166,.052,join[2]-v,p.roof)
}
function gallery(m,near){
  const l=-12.731,r=2.486,d=9.397,f=7.821,p=sand
  if(!near){
    m.box((l+r)/2,-.038,8.517,r-l,.284,1.775,0xad9e8c,brick,concrete)
    m.box(-4.605,-.022,d+.17,1.743,.138,.354,stone,concrete,concrete)
    m.box((l+r)/2,2.392,d-.189,r-l,.154,.177,p.trim)
    m.face([l,2.625,d],[r,2.625,d],[r,2.863,f],[l,2.863,f],shingle,p.roof)
    m.face([l,2.765,f],[r,2.765,f],[r,2.527,d],[l,2.527,d],0,p.trim)
    m.box((l+r)/2,2.501,d,r-l,.131,.11,p.trim)
    for(const side of [-1,1]){
      const X=side<0?l:r,A=[X,2.625,d],B=[X,2.863,f],C=[X,2.765,f],D=[X,2.527,d]
      if(side>0)m.face(D,C,B,A,0,p.trim)
      else m.face(A,B,C,D,0,p.trim)
    }
  }
  for(const x of [-12.566,-9.333,-6.091,-3.152,-.421,2.308]){
    if(!near)m.box(x,.244,d-.191,.164,2.191,.161,p.trim)
    else for(const y of [.244,2.312])m.box(x,y,d-.191,.256,.109,.246,p.trim)
  }
}
function elbow(m,b,near){
  const p=sand
  m.place(b)
  if(!near){
    shell(m,-.189,3.149,25.058,9.004,p)
    shell(m,-9.621,-5.217,6.192,7.751,p)
    roof(m)
  }else{
    trim(m,-12.713,12.336,7.651,p)
    ac(m,-8.589,-9.819)
    for(const x of [-10.079,-3.509,2.002,6.72,9.57]){
      m.box(x,4.208,4.068,.177,.237,.186,0x76685b)
      m.box(x,4.398,4.068,.235,.063,.229,0x655f56)
    }
    for(const x of [-8.575,-7.511,.716,1.773])shrub(m,x,10.034,.448,.811)
  }
  gallery(m,near)
  door(m,-4.605,7.651,p,near)
  for(const x of [-10.644,-7.464,-1.157])sash(m,x,7.651,p,near,2,true)
  for(const x of [4.591,9.447])sash(m,x,7.651,p,near,3,true)
  deck(m,6.029,-3.388,7.024,4.182,near)
  m.place(shift(b,0,-1.353,Math.PI))
  door(m,-4.475,0,p,near)
  for(const x of [-9.774,.074,3.588])sash(m,x,0,p,near,2)
  m.place(shift(b,-12.718,0,-turn))
  for(const x of [-6.508,-2.949,1.467,5.348])sash(m,x,0,p,near,1,true)
  if(near)trim(m,-9.08,7.637,0,p)
  m.place(shift(b,12.34,0,turn))
  for(const x of [-5.53,-.749])sash(m,x,0,p,near,1,true)
  m.place(shift(b,-6.525,0,turn))
  sash(m,5.413,0,p,near,2)
  m.place(shift(b,-9.621,-9.0925,Math.PI))
  for(const x of [-1.659,1.66])sash(m,x,0,p,near,1)
  m.place(b)
}

function narrowPlan({area,patch}){
  // Dooley follows local -X here. The two end drives have different finishes.
  patch([[-19.804,-13.631],[-3.436,-13.731],[-3.477,-10.344],[-19.824,-10.208]],-.011,0x767375,surface.old)
  patch([[-19.955,10.371],[-5.089,9.957],[-4.916,13.071],[-19.988,13.887]],-.011,0x928f89,surface.old)
  patch([[-5.118,10.144],[3.174,9.452],[3.277,10.647],[-5.046,11.397]],.004,0xbcb8ac,surface.stone)
  area(.127,9.741,1.398,1.389,0,0xbdb6ac,surface.stone,.007)
  area(-5.752,6.253,1.093,8.087,0,0xb0aa9f,surface.stone,.006)
  area(-5.626,1.72,1.373,1.624,0,0xc0b8ae,surface.stone,.007)
  area(-4.253,-2.379,1.356,3.332,0,0x735847,surface.old,-.005)
}
function elbowPlan({area,patch}){
  // The rear strip meets the existing apron at 481.29. Preserve the
  // full route from that building out to Snapp and Dooley.
  const drive=p=>patch(p,-.011,0x777572,surface.old)
  drive([[-18.483,-8.917],[-14.909,-8.956],[-14.252,9.361],[-18.933,9.361]])
  drive([[-18.933,9.361],[-14.252,9.361],[-13.123,21.459],[-19.391,20.849]])
  drive([[5.969,9.627],[10.641,9.667],[11.457,23.608],[5.279,23.094]])
  area(6.301,-3.675,7.712,4.696,0,0x986f56,surface.old,-.009)
  for(const [x,w] of [[-8.025,2.517],[1.246,2.169]])
    area(x,10.023,w,1.219,0,0x695245,surface.old,-.005)
  area(-4.605,10.479,1.482,1.553,0,0xbeb3a1,surface.stone,.006)
}
export const snappEast=[
  {x:484.02,z:168.89,angle:-.59576,open:true,draw:narrow,plan:narrowPlan,
    collide(solid,post){
      solid(0,-.278,7.143,16.952)
      solid(-4.383,1.383,1.624,2.035)
      solid(.127,8.754,1.777,1.169)
      solid(4.822,4.916,2.565,3.417)
      solid(4.436,-6.517,.867,.867)
      for(const z of [-2.89,-1.86])post(-4.211,z,.363)
    }},
  {x:462.7,z:204.96,angle:-2.06664,open:true,draw:elbow,plan:elbowPlan,
    collide(solid,post){
      solid(-.189,3.149,25.058,9.004)
      solid(-9.621,-5.217,6.192,7.751)
      solid(-5.1225,8.517,15.217,1.775)
      solid(-4.605,9.567,1.743,.354)
      solid(6.029,-3.388,7.024,4.182)
      solid(-8.589,-9.819,.867,.867)
      for(const x of [-8.575,-7.511,.716,1.773])post(x,10.034,.317)
    }}
]
