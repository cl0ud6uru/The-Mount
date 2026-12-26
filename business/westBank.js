// West Street. The shared gravel drive is laid out from the middle house.
import {shift,turn,white,panel,gable,hip,shedRoof,concrete,metal,shrub} from './kit.js'
import {finish as f} from './village/finishes.js'
import {surface} from '../pavement.js'

const slate=0x747784,ink=0x344748
function sash(m,x,z,w=1.13,y=.93,h=1.49,shutters=false){
  panel(m,x,y,z+.024,w,h,87)
  m.box(x,y-.076,z+.034,w+.16,.086,.184,white)
  if(shutters)for(const s of [-1,1])panel(m,x+s*(w/2+.205),y,z+.032,.354,h,f.shutter,ink)
}
function entry(m,x,z,tint){
  m.box(x,0,z+.024,1.23,2.35,.157,white)
  panel(m,x,.06,z+.114,1.02,2.18,f.door,tint)
  m.box(x,.023,z+.24,1.29,.027,.5,0x504339)
  const point=(i,r)=>[x+r*Math.cos(i*Math.PI/6),1.62+r*Math.sin(i*Math.PI/6),z+.151]
  for(let i=0;i<12;i++)
    m.winterFace?.(point(i,.27),point(i+1,.27),point(i+1,.15),point(i,.15),0,i%2?0x286140:0x16472d)
  for(const s of [-1,1])m.winterFace?.([x,1.44,z+.158],[x+.126*s,1.44-.075*s,z+.158],[x+.126*s,1.44+.075*s,z+.158],null,0,0xb01f29)
}

const metalHall={
  x:32.92,z:299.72,angle:1.10779,open:true,
  collide(solid){solid(0,-.53,20.9,10.54);solid(-3.25,5.24,14.4,1.15)},
  draw(m,b,near){
    const siding=0xd6d5cb
    m.place(b)
    if(!near){
      m.box(0,-.04,-.53,20.9,3.01,10.54,siding,metal)
      m.box(-3.25,-.03,5.2775,14.4,2.76,1.075,0xb3b8b5,metal)
      m.place(shift(b,0,-.53,turn))
      gable(m,0,0,11.05,21.41,2.97,1.45,0xd1d6d7,siding,0xa3aaac,metal,metal)
      m.place(b)
      shedRoof(m,-10.65,4.14,6.04,4.65,2.75,3.22,metal,0xc7cacc,0xa3aaac)
      m.face([3.95,2.73,5.815],[3.95,2.73,4.69],[3.95,3.19,4.69],[3.95,2.79,5.815],metal,siding)
      m.face([-10.45,2.73,4.69],[-10.45,2.73,5.815],[-10.45,2.79,5.815],[-10.45,3.19,4.69],metal,siding)
      m.box(-3.255,2.63,5.97,14.79,.14,.153,0x929998)
      return
    }
    m.box(0,-.05,-.53,20.99,.33,10.64,0xa6a39c,concrete)
    for(const x of [-10.41,-6.8,-3.22,.38,3.92])m.box(x,0,5.833,.127,2.7,.124,0x939b9a)
    for(const x of [-8.5,-1.36,2.13])sash(m,x,5.818,1.58,1.63,.66)
    entry(m,6.3,4.78,0x52676c)
    m.place(shift(b,10.45,-.53,turn))
    for(const x of [-2.39,2.39]){
      m.box(x,0,.04,4.08,2.76,.16,0x636966)
      panel(m,x,.045,.13,3.83,2.58,58,0xece9df)
      for(const j of [-1,0,1])panel(m,x+j*.84,1.7,.151,.7,.29,81)
    }
    m.place(b)
  }
}

const dormers={
  x:55.39,z:308.46,angle:1.09852,open:true,
  collide(solid){
    solid(1.47,2.52,11.9,10.9)
    solid(-7.32,-2.5,5.65,10.92)
    solid(8.76,.53,2.77,6.89)
    for(const x of [-4.06,-1.31])solid(x,9.17,.34,.34)
  },
  plan({patch,walk,area}){
    patch([[9.65,-17.7],[16.53,-17.7],[15.25,23.44],[10.94,23.44]],-.01,0xb7ac99,surface.gravel)
    patch([[7.91,-28.16],[16.8,-28.16],[16.53,-17.7],[8.1,-17.7]],-.01,0xb7ac99,surface.gravel)
    walk(-2.68,8.72,3.29,1.55)
    walk(-2.68,10.23,1.11,1.47)
    walk(4.47,10.4,13.19,1.1)
    area(3.47,8.63,7.8,1.26,0,0x765f48,surface.gravel,.003)
  },
  draw(m,b,near){
    const paint=0xe0d7bf
    m.place(b)
    if(!near){
      m.box(1.47,-.03,2.52,11.9,3.48,10.9,paint,f.siding)
      m.box(-7.32,-.025,-2.5,5.65,2.98,10.92,0xdddacf,f.siding)
      m.box(8.76,-.026,.53,2.77,2.99,6.89,paint,f.siding)
      m.place(shift(b,1.47,2.52,turn))
      gable(m,0,0,11.68,12.52,3.45,3.12,slate,paint,white,f.gable,f.shingle)
      gable(m,1.99,6.88,7.6,4.27,2.95,1.8,0x696d77,paint,white,f.gable,f.shingle)
      m.place(b)
      gable(m,-7.32,-2.5,6.29,11.54,2.94,1.38,0x80828a,paint,white,f.gable,f.shingle)
      gable(m,-2.68,8.12,3.42,2.83,2.83,1.32,0x777983,white,white,f.gable,f.shingle)
      for(const x of [-4.06,-1.31])m.box(x,0,9.17,.21,2.87,.21,white)
      for(const x of [-1.77,1.49,4.76]){
        m.box(x,4.065,5.19,1.73,1.54,3.44,paint,f.siding)
        gable(m,x,5.24,2.04,3.82,5.58,.75,slate,white,white,f.gable,f.shingle)
      }
      return
    }
    for(const x of [-1.77,1.49,4.76])sash(m,x,6.915,1.02,4.38,1.1)
    m.box(1.47,-.03,2.52,11.99,.414,10.95,0xab9787,concrete)
    entry(m,-2.68,8,0x733630)
    for(const x of [.06,2.93,5.78]){
      sash(m,x,7.975,1.4,.93,1.69,true)
      shrub(m,x,8.61,.54,.74)
    }
    for(const x of [-4.06,-1.31]){
      m.box(x,0,9.17,.34,.54,.34,0xa28470,f.pier)
      m.box(x,2.59,9.17,.34,.2,.34,white)
    }
    sash(m,-7.46,2.97,1.61)
    m.place(shift(b,10.145,.53,turn))
    entry(m,-1.9,0,ink)
    sash(m,.88,0,1.46)
    m.place(shift(b,1.47,-2.93,Math.PI))
    for(const x of [-4.16,0,4.16])sash(m,x,0)
    m.place(shift(b,-10.145,-2.5,-turn))
    for(const x of [-2.76,1.88])sash(m,x,0)
    m.place(b)
  }
}

const hipCorner={
  x:76.49,z:349.33,angle:-2.07828,open:true,
  collide(solid){
    solid(0,0,11.17,15.2)
    for(const x of [-1.91,2.32])solid(x,9.23,.5,.5)
  },
  plan({walk,area}){
    walk(.21,8.62,4.86,2.11)
    walk(1.41,11.03,1.22,2.72)
    walk(5.62,12.31,7.2,1.29)
    area(5.67,17.4,7.5,8.88,0,0x999895,surface.old,-.013)
  },
  draw(m,b,near){
    m.place(b)
    if(!near){
      m.box(0,-.028,0,11.17,3.71,15.2,0xb78672,f.brick)
      m.place(shift(b,0,0,turn))
      hip(m,0,0,16.14,12.12,3.75,2.97,0x696975,f.hip,white,f.hipEnd)
      m.place(b)
      hip(m,.21,8.29,5.35,3.17,2.97,1.03,0x585964,f.hip,white,f.hipEnd)
      for(const x of [-1.91,2.32])m.box(x,0,9.23,.31,2.88,.31,white)
      return
    }
    m.box(0,0,0,11.28,.34,15.3,0xc3bdb2,concrete)
    for(const x of [-1.91,2.32]){
      m.box(x,0,9.23,.5,.69,.5,0x9f7462,f.pier)
      m.box(x,.68,9.23,.56,.095,.56,white)
    }
    entry(m,.21,7.61,ink)
    for(const s of [-1,1]){
      panel(m,.21+s*.838,.35,7.65,.36,1.96,86)
      sash(m,s*3.84,7.62,1.74,.88,1.84)
      m.place(shift(b,s*5.585,0,s*turn))
      for(const x of [-5.49,-1.82,1.82,5.49])sash(m,x,0,1.58,.88,1.84,true)
      m.place(b)
    }
    m.place(shift(b,0,-7.6,Math.PI))
    for(const x of [-3.68,3.68])sash(m,x,0,1.34,1.26,1.21)
    m.place(b)
  }
}

export const westBank=[metalHall,dormers,hipCorner]
