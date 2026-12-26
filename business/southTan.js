// North Bardstown. Survey footprint and Kentucky aerial, with estimated elevations.
import {shift,turn,hip,gable,shingle,concrete,panel,shrub} from './kit.js'

const cream=0xf3ead6,wall=0xdac4a5,umber=0x644638,roof=0xab9982
const front=8.09,back=-4.83,door=.82
const columns=[-4.38,-1.25,2.22,5.02]
const walk=[[.82,8.98],[.82,10.17],[1.21,11.16],[2.15,12.06],[3.35,12.72],[5.92,13.59]]
const shrubs=[[-4.61,8.99,.58,1.06],[-3.31,8.83,.47,.74],[-1.67,8.91,.51,.81],
  [3.39,8.91,.62,.93],[4.61,8.99,.59,1.17],[-5.67,6.78,.65,1.23],[-5.59,-4.64,.53,.89]]

function elevation(m,near,z,openings){
  for(const [x,w] of openings){
    if(!near){
      m.box(x,1.025,z+.029,w,1.527,.086,cream)
      panel(m,x,1.099,z+.077,w-.143,1.378,81,0xc7d2d4)
    }else{
      panel(m,x,1.778,z+.086,w-.103,.047,0,cream)
      if(w>1.5)m.box(x,1.084,z+.09,.058,1.412,.034,cream)
      m.box(x,.987,z+.057,w+.089,.079,.185,cream)
      for(const s of [-1,1])m.box(x+s*(w/2+.158),1.023,z+.033,.278,1.534,.062,umber,5)
    }
  }
}

function entry(m,x,z,near){
  if(!near){
    m.box(x,.333,z+.043,1.217,2.243,.125,cream)
    panel(m,x,.383,z+.112,.997,2.089,0,umber)
    panel(m,x,1.314,z+.119,.777,1.022,81)
  }else{
    m.box(x,.348,z+.113,1.115,.046,.226,0x9a8a75)
    for(const s of [-1,1])m.box(x+.208*s,.548,z+.12,.339,.582,.023,0x795649)
    m.box(x+.409,1.157,z+.159,.054,.158,.069,0xb2996d)
    m.box(x-.834,1.976,z+.111,.17,.339,.174,0x433b36)
    m.box(x-.834,2.034,z+.199,.122,.206,.046,0xf1d5a4)
  }
}

function envelope(m,b){
  m.box(.33,-.055,1.63,10.027,.399,12.951,0xa59c8d,concrete)
  m.box(.33,.337,1.63,10,2.577,12.92,wall,16)
  m.place(shift(b,.33,1.63,turn))
  hip(m,0,0,13.58,10.64,3.023,2.257,roof,shingle,cream)
  m.place(b)
  // The two small projections sit on the opposite slopes of the long ridge.
  for(const [x,z,a] of [[-.57,5.93,0],[1.46,-2.661,Math.PI]]){
    m.place(shift(b,x,z,a))
    m.box(0,3.615,.486,1.919,.601,1.11,wall,16)
    gable(m,0,-.63,2.246,3.83,4.204,.407,roof,cream,cream,16)
    panel(m,0,3.739,1.048,1.02,.414,0,cream)
    panel(m,0,3.792,1.054,.887,.307,81)
  }
  m.place(b)
  // A lower, darker lean-to spans the rear terrace.
  const L=-4.799,R=5.44
  m.face([L,2.606,-4.78],[R,2.606,-4.78],[R,2.323,-7.31],[L,2.323,-7.31],2,0x987a6a)
  m.face([L,2.323,-7.31],[R,2.323,-7.31],[R,2.606,-4.78],[L,2.606,-4.78],0,cream)
  m.box(.32,2.196,-7.265,10.256,.135,.111,cream,0,0,true)
  m.box(.32,-.036,-6.009,10.22,.361,2.369,0xad9e8a,concrete,concrete)
  for(const x of columns)m.box(x,.32,-7.03,.127,1.96,.129,cream)
  for(const [w,z,top] of [[1.971,8.579,.35],[1.633,9.264,.184]])
    m.box(door,.004,z,w,top-.004,z<9?1.026:.384,0xb9ad99,concrete,concrete)
}

export const southTan={
  x:516.4,z:344.01,angle:2.58386,open:true,
  draw(m,b,near){
    m.place(b)
    if(!near)envelope(m,b)
    elevation(m,near,front,[[-2.434,2.244],[3.469,1.444]])
    entry(m,door,front,near)
    m.place(shift(b,0,back,Math.PI))
    elevation(m,near,0,[[-3.62,1.405],[.9,1.21],[3.153,1.074]])
    entry(m,-1.303,0,near)
    for(const s of [-1,1]){
      m.place(shift(b,.33+5*s,1.63,turn*s))
      elevation(m,near,0,[[-4.18,1.229],[-1.112,1.098],[3.711,1.445]])
    }
    m.place(b)
    if(!near)return
    for(const x of [-4.652,5.312])for(const z of [-4.813,8.073])
      m.box(x,.194,z,.123,2.687,.123,cream)
    for(const p of shrubs)shrub(m,...p)
    for(const x of columns)m.box(x,.323,-7.03,.199,.141,.204,0xe3d7c7)
    m.box(1.303,0,-7.393,1.667,.163,.421,0xbeb5a6,concrete,concrete)
  },
  plan({patch,area}){
    // Stations trace the east asphalt drive, leaving the median lawn intact.
    const stations=[[-25.91,3.73,7.71],[-18.83,1.71,7.89],[-16.56,1.556,11.22],
      [-11.79,2.8,11.32],[-9.17,5.92,11.39],[-4,6.169,11.45],[8,6.018,11.689],[17.69,5.27,11.908]]
    const edge=x=>23.679-.12098*x
    let pair
    for(const [z,l,r] of [...stations,[0,5.013,12.104]]){
      const row=[[l,z||edge(l)],[r,z||edge(r)]]
      if(pair)patch([pair[0],pair[1],row[1],row[0]],.004,0x565457,2)
      pair=row
    }
    // A single ribbon keeps joins in the curving walk flush.
    let previous
    for(let i=0;i<walk.length;i++){
      const [x,z]=walk[i],[a,b]=walk[Math.max(0,i-1)],[u,v]=walk[Math.min(i+1,walk.length-1)]
      const k=.511/Math.hypot(u-a,v-b),dx=(v-b)*k,dz=(a-u)*k
      const row=[[x-dx,z-dz],[x+dx,z+dz]]
      if(previous)patch([previous[0],previous[1],row[1],row[0]],.021,0xc9c0ab,0)
      previous=row
    }
    area(-2.39,8.758,4.99,1.331,0,0x685344,5,.011)
    area(3.736,8.765,3.168,1.343,0,0x685344,5,.011)
    area(3.893,-8.13,6.283,1.121,0,0xbbb19e,0,.017)
  },
  collide(solid,post){
    solid(.33,1.63,10,12.92)
    for(const x of columns)post(x,-7.03,.091)
    for(const [x,z,r,h] of shrubs)if(h>1)post(x,z,r*.66)
  }
}
