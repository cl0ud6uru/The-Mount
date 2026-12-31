import {shift,turn,white,concrete,metal} from '../kit.js'
import {surface} from '../../pavement.js'
import {sculpture} from '../../sissyPatio.js'
import {hall,bay,serviceDoor} from './architecture.js'
import {parcel} from './survey.js'

// The open gable bay and the two white doors on the longer wall
// face different parts of the same gravel yard.
const outline=[-.486,.764,18.788,15.31]
const dividers=[-6.382,-1.117,3.216,7.524,11.733,15.978,20.396]
const loads=[0xb7a38b,0x9c9287,0xa79c8e,0x847b75,0xc7b294,0x999689]
const stock=[
  [-18.928,-10.827,6.522,1.431,0xf5f1e8],[-17.374,-10.141,5.061,1.202,0x4d806e],
  [-15.678,-10.879,4.775,.964,0x508672],[-13.923,-11.924,6.029,1.406,0x446c59],
  [-12.191,-11.926,6.059,1.123,0x3a7966],[-10.464,-11.991,6.106,1.524,0x558672],
  [-17.731,-6.028,4.808,1.151,0x47705f,turn-.036],[-17.251,-4.33,6.017,1.234,0xe6e3d6,turn+.043],
  [-13.196,-1.455,4.781,.813,0xaf905d,turn-.032],[-14.282,3.294,3.885,.842,0xb39774,-.051],
  [-11.976,5.188,4.641,1.362,0xbda482,-.015],[17.122,-7.104,4.978,1.153,0xd4d4c9,.044]
]
function bulkBays(m,near){
  const z=-11.869
  if(!near){
    m.box(7.007,-.021,-8.364,27.128,1.349,.325,0xc3bbb0,concrete,concrete)
    for(const x of dividers)m.box(x,-.034,z,.344,1.314,6.719,0xc5bdb0,concrete,concrete)
  }else{
    for(const x of dividers){
      for(let j=0;j<3;j++)m.box(x,.03,-9.478-j*2.319,.368,1.273,2.276,0xaea698,concrete,concrete)
    }
  }
  if(near)return
  for(let i=0;i<loads.length;i++){
    const a=dividers[i]+.201,c=dividers[i+1]-.201
    const h=[1.052,.89,1.21,.94,.747,1.176][i],far=-14.956+i%3*.482
    const l=[a,.018,far],r=[c,.018,far+.33],u=[a,.016,-8.543],v=[c,.016,-8.543]
    const p=[a+.346,h,-10.173],q=[c-.59,h*.957,-10.437]
    m.face(r,l,p,q,concrete,loads[i])
    m.face(l,u,p,null,concrete,loads[i])
    m.face(v,r,q,null,concrete,loads[i])
    m.face(u,v,q,p,concrete,loads[i])
  }
}

// Individual faded sheets and two rows of fasteners interrupt the rust.
function roofSheets(m){
  const tints=[0x99766a,0x8e6959,0xa48a7f,0x936755,0x915846,0x9a7d70,0x986854]
  const [x,z,w,d]=outline,run=d/2+.18
  for(const s of [-1,1]){
    const point=(u,t)=>[x+u,6.133-1.295*t,z+s*run*t]
    for(let i=0;i<21;i++){
      const u=(w+.25)*(i/21-.5),v=u+.846,t=.023+.056*(i%4)
      const a=point(u,t),b=point(v,t),c=point(v,.974),e=point(u,.974)
      const color=tints[(i*i+5*i+(s<0?1:4))%7]
      if(s>0)m.face(b,a,e,c,metal,color)
      else m.face(a,b,c,e,metal,color)
    }
    for(const t of [.365,.686]){
      const [u,y,v]=point(0,t)
      m.box(u,y,v,w+.195,.023,.047,0xb7a592)
    }
  }
}
const supplies=parcel(373,{
  turns:.023/turn,type:'industrial',open:true,height:6.117,roofColor:0x895e50,footprints:[outline],
  plan({area}){
    area(.787,.181,44.368,33.883,0,0xb4a99b,surface.gravel,.003)
    area(3.602,18.664,51.295,7.213,.038,0xb8aea0,surface.gravel,.004)
    area(-.566,9.202,18.634,1.705,0,0xaca393,surface.stone,.01)
    area(10.011,.713,2.531,4.735,0,0xaaa395,surface.stone,.012)
  },
  collide(solid){
    solid(...outline)
    for(const z of [-2.161,3.603])solid(9.652,z,.183,.183)
    solid(7.007,-11.852,27.128,7.267)
    for(const [x,z,d,,,a] of stock)solid(x,z,1.404,d,a)
  },
  draw(m,b,near){
    m.place(b)
    if(!near){
      hall(m,b,...outline,4.672,1.295,{shape:'side',wall:0x99998b,roof:0x895e50,trim:0xdedcd3})
      bay(m,-7.19,8.424,4.023,3.972,0xe4e3dc,0,white)
      bay(m,-.97,8.424,4.064,3.955,0xe5e6df,0,white)
      serviceDoor(m,3.093,8.424,0x806d59)
      m.place(shift(b,0,0,turn))
      bay(m,-.693,8.912,4.347,3.976,null,0,0x706e61)
      m.place(b)
      roofSheets(m)
    }else{
      for(const x of [-7.19,-.97,3.093])m.box(x,x>2?2.567:4.302,8.587,.462,.091,.299,white)
      for(const z of [-2.161,3.603])m.box(9.652,.01,z,.183,1.082,.183,0xb99242)
    }
    bulkBays(m,near)
    for(const [x,z,d,h,color,a=0] of stock){
      m.place(shift(b,x,z,a))
      if(!near){
        for(const v of [-.33*d,.33*d])m.box(0,.031,v,1.389,.151,.268,0x917958,72)
        m.box(0,.192,0,1.368,h,d,color,metal)
      }else{
        for(const t of [-.343,0,.343])m.box(0,.174,d*t,1.397,h+.041,.063,white)
      }
    }
    m.place(b)
    if(near){
      const {rod}=sculpture(m,0,0)
      for(const z of [-2.161,3.603])rod([9.652,1.084,z],[9.652,1.161,z],.126,.079,white)
    }
  }
})

export const supplyYard=[supplies]
