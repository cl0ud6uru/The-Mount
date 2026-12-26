import {shift,turn,gable,panel,white,shingle,concrete} from './kit.js'
import {surface} from '../pavement.js'

// Local +Z faces Old Mill Road. Keep the front recess and the light
// rear cover separate so pedestrians can pass under the latter.
const roof=0x897f75,trim=0xede6d7,wall=0xd5c7ae,base=0x958575
const blocks=[[0,-1.65,16.5,9.06],[4.99,-7.53,6.52,2.7],[-4.52,6.08,7.46,6.4]]
const drive=[[7.46,5.3,3.14],[7.95,12,2.43],[8.85,23.6,2.03],[8.72,29.3,2],
  [7.3,34.1,2.06],[5.24,38.08,2.55]]
function sash(m,x,z,w=1.28,pair=false){
  m.box(x,.86,z,w,1.36,.092,trim)
  const n=pair?2:1
  for(let i=0;i<n;i++)panel(m,x+(i-(n-1)/2)*w/n,.934,z+.049,w/n-.118,1.21,71)
  panel(m,x,1.515,z+.053,w,.043,0,trim)
  panel(m,x,.818,z+.052,w+.064,.079,0,white)
  for(const s of [-1,1])panel(m,x+s*(w/2+.148),.86,z+.031,.212,1.36,0,0x52544a)
}
function entry(m,x,z){
  m.box(x,.13,z,1.15,2.22,.112,white)
  panel(m,x,.18,z+.062,.99,2.11,0,0x526558)
  panel(m,x,1.31,z+.071,.68,.81,71)
  m.box(x+.36,1.07,z+.094,.058,.072,.054,0xc7ab79)
  m.box(x,.025,z+.46,1.48,.12,.92,0xb3a897,concrete)
}
export const millSouth={
  x:95.48,z:429.57,angle:1.22125,open:true,
  collide(solid,post){
    for(const b of blocks)solid(...b)
    for(const x of [-3.04,1.45])post(x,-9.02,.087)
  },
  plan({patch,walk}){
    for(let i=1;i<drive.length;i++){
      const [x,z,w]=drive[i-1],[a,b,d]=drive[i]
      const skew=i===drive.length-1?.72:0
      patch([[x-w,z],[x+w,z],[a+d,b+skew],[a-d,b-skew]],.009,0x918e85,surface.old)
    }
    walk(2.34,4.75,1.25,3.86)
    walk(3.69,6.19,2.93,1.04)
    walk(-3.21,-7.63,9.68,2.91)
  },
  draw(m,b,near){
    m.place(b)
    if(!near){
      for(const [x,z,w,d] of blocks){
        m.box(x,-.06,z,w,.39,d,base,concrete)
        m.box(x,.33,z,w,2.45,d,wall,16)
      }
      m.place(shift(b,0,-1.65,turn))
      gable(m,0,0,9.7,17.12,2.76,1.62,roof,wall,trim,16,shingle)
      m.place(b)
      gable(m,-4.52,4.01,8.06,11.32,2.765,1.51,roof,wall,trim,16,shingle)
      gable(m,4.99,-5.92,7,6.55,2.74,1.18,roof,wall,trim,16,shingle)
      m.box(-.68,2.52,-7.74,5.03,.134,3.21,white,0,2,true)
      for(const x of [-3.04,1.45])m.box(x,0,-9.02,.125,2.54,.125,trim)
      return
    }
    entry(m,2.34,2.88)
    sash(m,.43,2.88,1.08)
    sash(m,5.55,2.88,2.45,true)
    sash(m,-6.17,9.28)
    sash(m,-2.9,9.28)
    m.box(-4.52,3.02,9.54,.68,.46,.05,trim,5)
    m.place(shift(b,-.79,6.08,turn))
    sash(m,0,0,1.47)
    m.place(shift(b,8.25,0,turn))
    for(const x of [-.83,2.91,6.95])sash(m,x,0)
    m.place(shift(b,-8.25,0,-turn))
    for(const x of [-3.4,.47,4.05,7.28])sash(m,x,0)
    m.place(shift(b,0,0,Math.PI))
    entry(m,.93,6.18)
    sash(m,5.55,6.18,1.94,true)
    sash(m,-4.93,8.88,1.83,true)
    m.place(b)
    for(const z of [2.94,5.47,8.29]){
      m.box(-5.29,3.86,z,.19,.29,.19,0x6b625b)
      m.box(-5.29,4.13,z,.24,.055,.24,0x55514e)
    }
    for(let i=0;i<15;i++){
      const x=-8.34+.545*i,y=2.816+(1-Math.abs(x+4.52)/4.03)*1.51,z=9.676
      m.winterFace?.([x-.046,y,z],[x,y-.066,z],[x+.046,y,z],[x,y+.066,z],0,
        [0xce3337,0xffdf91,0x51995a][i%3])
    }
  }
}
