// West Avenue, south of Jasper Court. The garage and bedroom project past
// the recessed porch. The two small front hips fold into one long rear roof.
import {courses,glass,metal,panel,panes,shift,shrub,turn,white} from './kit.js'
import {finish} from './village/finishes.js'
import {surface} from '../pavement.js'
import {winterWreath,porchGarland} from './holidayTrim.js'
import {sculpture} from '../sissyPatio.js'

const brick=0xb87a5d,trim=0xe8e2cf,green=0x758d7e,shutter=0x3d4140
const front=4.64,recess=2.93,left=-4.56,right=3.7,door=-.52,garage=-7.03
const columns=[-1.98,.81],chairs=[-3.91,-2.46,1.85,3.05]
const beds=[[-3.33,4.04],[4.99,9.6]]

function roof(m){
  const a=[-9.72,2.79,5.1],b=[-4.37,2.79,5.1],c=[3.79,2.79,5.1],d=[9.72,2.79,5.1]
  const e=[-9.72,2.79,-5.1],f=[9.72,2.79,-5.1]
  const l=[-7.045,3.64,2.4],r=[6.13,3.64,2.4]
  const u=[-4.37,3.31,2.4],v=[3.79,3.31,2.4]
  const p=[-5.63,4.135,-.37],q=[5.09,4.135,-.37]
  // Shared valleys keep the metal and its winter cover continuous.
  for(const [i,j,k,t] of [
    [a,b,l],[b,u,l],[b,c,v,u],[c,r,v],[c,d,r],
    [l,u,p],[u,v,q,p],[v,r,q],[e,a,l],[e,l,p],[d,f,r],[r,f,q],[f,e,p,q]
  ])m.face(i,j,k,t,metal,green)
  m.box(0,2.596,0,19.44,.194,10.2,trim,0,0,true)
  m.box(-.27,4.101,-.37,10.82,.079,.154,0x526b5e)
  m.box(0,2.712,5.122,19.49,.104,.118,0xabb2a2)
  const {rod}=sculpture(m,0,0)
  for(const [i,j] of [[a,l],[b,l],[c,r],[d,r]])rod(i,j,.049,.049,0x526b5e,4)
}

function sash(m,x,z,w,y,h){
  panes(m,x,y,z+.024,w,h,1,trim,2)
  for(const side of [-1,1])m.box(x+side*(w/2+.318),y,z+.045,.574,h,.11,shutter,finish.shutter)
}

function shell(m,b){
  roof(m)
  const wall=(x,z,w,angle=0,tint=brick)=>{
    m.place(shift(b,x,z,angle))
    courses(m,0,-.05,0,w,2.65,tint,finish.blend,2.45)
  }
  wall((-9.26+left)/2,front,left+9.26)
  wall((9.26+right)/2,front,9.26-right)
  wall((left+right)/2,recess,right-left,0,0x905d49)
  wall(left,(front+recess)/2,front-recess,turn)
  wall(right,(front+recess)/2,front-recess,-turn)
  wall(-9.26,0,2*front,-turn)
  wall(9.26,0,2*front,turn)
  for(const x of [-2.38,1.54])panes(m,x,.91,.032,1.03,1.44,1,white,2)
  // Rear service door and small window visible above the Jasper fence.
  wall(0,-front,18.52,Math.PI)
  for(const x of [-5.41,-1.85,4.03])panes(m,x,1.02,.032,1.02,1.31,1,white,2)
  m.box(5.58,.09,.028,1.01,2.12,.129,trim,finish.door)
  panel(m,5.58,1.18,.102,.742,.87,glass)
  m.box(5.58,0,.417,1.3,.113,.861,0xb3aca0)
  m.place(b)
  sash(m,6.18,front,1.14,.82,1.673)
  sash(m,-3.02,recess,1.53,1.01,1.464)
  sash(m,2.3,recess,1.14,.857,1.618)
  m.box(garage,.004,front+.027,3.235,2.232,.129,trim)
  panel(m,garage,.04,front+.098,3.061,2.117,0,0xd8d6cd)
  m.box(door,.19,recess+.031,1.095,2.201,.147,white)
  panel(m,door,.396,recess+.112,.893,1.921,glass,0x988579)
  m.box(door,1.186,recess+.124,.953,.048,.044,trim)
  m.box((left+right)/2,.01,3.885,right-left,.198,1.93,0xb7afa4,66,66)
  m.box(door,.01,5.018,1.41,.102,.355,0xbfb8ae,66,66)
  for(const x of columns)m.box(x,.205,4.608,.154,2.396,.154,white)
}

function rocker(m,b,x,i){
  const wood=0x986542,oak=0xc18b57
  m.place(shift(b,x,3.82,i%2?-.18:.18))
  m.box(0,.638,0,.565,.067,.53,wood,0,72,true)
  for(const s of [-1,1]){
    const u=s*.256
    m.box(u,.209,0,.047,.054,.826,wood)
    m.box(u,.254,.207,.048,.616,.054,oak)
    m.box(u,.252,-.22,.048,1.196,.054,oak)
    m.box(u,.858,0,.071,.047,.632,oak)
  }
  for(const u of [-.147,-.049,.049,.147])panel(m,u,.699,-.22,.048,.678,0,oak)
  m.box(0,1.36,-.221,.574,.103,.068,wood)
}

function garden(m){
  for(const [x,w] of beds)m.box(x,.021,5.65,w,.067,.115,0xa69881,66,66)
  // The two bright flower heads are just to the right of the step.
  for(const [x,y,z] of [[.94,.388,5.16],[1.158,.456,5.167]]){
    m.box(x,.013,5.13,.026,y-.013,.027,0x6a7635)
    const petal=(i,r)=>[x+r*Math.cos(i*Math.PI/8),y+r*Math.sin(i*Math.PI/8),z]
    for(let i=0;i<16;i++){
      const a=petal(i,.064),b=petal(i+1,.064)
      m.face(a,petal(i,i%2?.115:.159),petal(i+1,i%2?.159:.115),b,0,0xf8cd42)
      m.face([x,y,z],a,b,null,0,0x66422c)
    }
  }
  for(const [x,z,r,h] of [[-4.77,5.067,.332,.32],[-3.12,5.17,.313,.243],
    [3.59,5.14,.36,.284],[5.57,5.1,.539,.752],[7.89,5.12,.382,.429],[9.24,4.91,.839,1.48]])
    shrub(m,x,z,r,h,.039)
}

function details(m,b){
  porchGarland(m,columns[0],columns[1],2.536,4.748)
  winterWreath(m,door,1.586,recess+.177)
  for(let i=0;i<4;i++)for(let j=0;j<4;j++)
    panel(m,garage+(i-1.5)*.761,.046+j*.526,front+.108,.752,.518,finish.panel,white)
  m.box(garage,2.377,front+.061,.203,.132,.183,0xe9dbc4)
  m.box(door-.437,1.114,recess+.151,.056,.119,.066,0xb08b57)
  m.box(door,.21,3.43,.961,.018,.542,0x4e4b47)
  for(const x of [-9.14,9.14])m.box(x,.053,front+.052,.097,2.545,.122,trim)
  for(const x of columns)for(const y of [.209,2.519])m.box(x,y,4.608,.216,.079,.216,trim)
  chairs.forEach((x,i)=>rocker(m,b,x,i))
  m.place(b)
  garden(m)
}

export const jasperWest={
  x:266.19,z:-1.75,angle:1.00237,open:true,
  draw(m,b,near){
    m.place(b)
    if(near)details(m,b)
    else shell(m,b)
  },
  plan({area,walk,patch}){
    // Concrete lane with a worn parking strip on the left, then a dark
    // apron ending at the near edge of West. The path turns at the step.
    area(garage,10.05,3.36,10.86,0,0xc2b9a9,surface.stone,.013)
    area(-9.835,10.05,2.25,10.86,0,0x9e907d,surface.old,.013)
    for(const z of [7.36,10.1,12.84])area(garage,z,3.36,.026,0,0x8a8277,surface.paint,.018)
    patch([[-10.96,15.48],[-5.35,15.48],[-5.22,18.17],[-11.15,18.17]],.012,0x716e6b,surface.old)
    walk(-2.585,6.24,5.53,1.06)
    walk(door,5.262,1.4,.896)
    for(const [x,w] of beds)area(x,5.264,w,.877,0,0x745840,surface.grass,.029)
  },
  collide(solid){
    solid(0,(recess-front)/2,18.52,front+recess)
    solid((-9.26+left)/2,(front+recess)/2,left+9.26,front-recess)
    solid((9.26+right)/2,(front+recess)/2,9.26-right,front-recess)
    solid(garage,front+.055,3.235,.11)
    solid(door,recess+.062,1.095,.124)
    for(const x of columns)solid(x,4.608,.176,.176)
    chairs.forEach((x,i)=>solid(x,3.82,.581,.826,i%2?-.18:.18))
  }
}
