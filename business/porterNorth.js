// North end of Dooley Drive. Roof plan and drives follow KyFromAbove
// Phase 3 and survey footprints. Wall and opening details are estimates.
import {shift,turn,panel,gable,panes,shrub,metal,concrete} from './kit.js'
import {surface} from '../pavement.js'
import {porterGables} from './porterGables.js'

const chalk=0xf1eee5,pearl=0xd7d7cb,slate=0x586674,ink=0x344453
const shrubs=[[-5.81,4.63,.61,.93],[-4.27,4.5,.74,.71],[-2.82,4.54,.64,.75],
  [-1.14,4.55,.71,.69],[4.42,4.55,.64,.8],[5.86,4.45,.67,1.01]]
function sash(m,x,z,w,detail,shutters=false){
  if(!detail){
    m.box(x,.93,z+.022,w,1.52,.092,chalk)
    panel(m,x,1.007,z+.073,w-.147,1.37,87)
    return
  }
  m.box(x,.877,z+.059,w+.094,.09,.202,chalk)
  if(w>1.57)m.box(x,.952,z+.082,.064,1.44,.04,chalk)
  if(shutters)for(const s of [-1,1])m.box(x+s*(w/2+.176),.926,z+.041,.303,1.532,.058,ink,5)
}
function entry(m,x,z,detail){
  if(!detail){
    m.box(x,.33,z+.041,1.176,2.268,.124,chalk)
    panel(m,x,.381,z+.11,.985,2.11,0,ink)
    panel(m,x,1.35,z+.118,.711,.94,81)
    return
  }
  for(const s of [-1,1])m.box(x+.191*s,.552,z+.116,.317,.603,.031,0x53616b)
  m.box(x+.412,1.206,z+.173,.07,.144,.102,0xc69e63)
  m.box(x,1.798,z+.128,.723,.04,.039,chalk)
  m.box(x-.906,1.801,z+.09,.179,.356,.162,ink)
  m.box(x-.906,1.86,z+.187,.134,.212,.059,0xffdfa1)
}
function shell(m,b){
  m.box(0,-.048,-.15,12.83,.402,7.84,0xa79e90,concrete)
  m.box(0,.349,-.15,12.78,2.831,7.79,pearl,16)
  m.place(shift(b,0,-.15,turn))
  gable(m,0,0,8.54,13.54,3.16,2.44,slate,pearl,chalk,16,metal)
  m.place(b)
  // Two small front dormers break the long run of folded metal.
  for(const x of [-3.68,3.46]){
    m.box(x,3.579,2.347,1.588,1.244,1.747,pearl,16)
    gable(m,x,1.997,1.948,2.904,4.82,.514,slate,pearl,chalk,16,metal)
    panes(m,x,3.967,3.234,.871,.8,1,chalk,2)
  }
  m.box(0,5.664,-.15,13.61,.114,.179,0x4d5965)
  m.box(4.66,4.135,-2.526,.197,.8,.197,0x8f979c)
  m.box(4.66,4.92,-2.526,.289,.092,.289,0x606567)
  // The back landing lies in the angle between the two roofs.
  m.box(-3.64,-.026,-6.031,5.67,.39,4.012,0xded8c8,concrete,concrete)
  m.box(-2.34,.005,-8.242,1.651,.168,.44,0xc8bcaa,concrete,concrete)
  for(const [z,w,h,d] of [[4.352,2.769,.354,1.23],[5.157,1.926,.187,.405]])
    m.box(1.87,.004,z,w,h,d,0xc4baac,concrete,concrete)
}
const dormers={
  x:499.27,z:147.31,angle:-.43356,rotation:-2.144+.43356,outline:[0,-.15,12.78,7.79],open:true,
  draw(m,b,near){
    m.place(b)
    if(!near)shell(m,b)
    for(const [x,w] of [[-4.679,1.465],[-1.486,1.791],[4.58,1.605]])sash(m,x,3.745,w,near,true)
    entry(m,1.87,3.745,near)
    for(const s of [-1,1]){
      m.place(shift(b,6.39*s,-.15,s*turn))
      for(const x of [-1.791,1.88])sash(m,x,0,1.149,near)
      if(!near)panel(m,0,3.775,.202,.782,.642,7,chalk)
    }
    m.place(shift(b,0,-4.045,Math.PI))
    entry(m,2.34,0,near)
    for(const x of [-4.32,-1.25,4.721])sash(m,x,0,1.314,near)
    m.place(b)
    if(!near)return
    for(const x of [-6.352,6.352])for(const z of [-4.025,3.727])m.box(x,.245,z,.145,2.931,.136,chalk)
    for(const x of [-6.17,6.17])m.box(x,.075,3.846,.104,3.003,.092,chalk)
    m.box(0,3.041,4.094,13.546,.146,.127,chalk)
    for(const p of shrubs)shrub(m,...p)
    for(const [x,w] of [[-4.809,3.318],[-1.163,.689]]){
      const n=Math.ceil(w/.216)
      for(let i=0;i<=n;i++)m.box(x+w*(i/n-.5),.35,-7.959,.058,.847,.059,chalk)
      m.box(x,1.175,-7.96,w+.126,.099,.127,chalk)
    }
    m.box(-.893,.35,-6.01,.108,.907,.108,chalk)
    m.box(-.89,1.174,-6.03,.115,.102,3.962,chalk)
    for(let i=0;i<17;i++)m.box(-.89,.353,-4.287-.21*i,.058,.833,.057,chalk)
    m.box(1.87,.355,4.1,1.143,.022,.546,0x5f4d41)
  },
  plan({patch}){
    // A second entrance curves around the retained shade tree to the garage drive.
    const pairs=[[[6.89,20.71],[10.9,20.85]],[[5.55,18.9],[8.54,17.21]],
      [[3.15,16.47],[5.96,13.84]],[[.39,14.71],[1.706,11.399]],
      [[-3.49,13.29],[-2.744,9.863]],[[-8.991,13.121],[-8.943,9.377]]]
    for(let i=1;i<pairs.length;i++){
      const [a,b]=pairs[i-1],[c,d]=pairs[i]
      patch([a,b,d,c],.002,i%2?0xb7af9f:0xbab3a5,surface.old)
    }
    patch([[1.257,5.234],[2.51,5.234],[2.92,12.67],[1.566,12.56]],.013,0xcac2b4,surface.stone)
  },
  collide(solid,post){
    solid(0,-.15,12.78,7.79)
    for(const [x,z,r,h] of shrubs)if(h>.9)post(x,z,r*.71)
    for(const [x,w] of [[-4.809,3.318],[-1.163,.689]])solid(x,-7.959,w,.112)
    solid(-.89,-6.03,.113,3.962)
  }
}

// Recessed rails, glazed top sections, individual leaf jambs and a low curb.
function bay(m,near,x,z,w,h,tint,glazed){
  if(!near){
    m.box(x,.018,z+.024,w+.211,h+.132,.117,chalk)
    panel(m,x,.025,z+.091,w,h,0,tint)
    return
  }
  for(let i=1;i<5;i++)m.box(x,h*i/5,z+.096,w,.027,.02,0x868682)
  for(const s of [-1,1])m.box(x+s*(w/2+.058),0,z+.106,.09,h+.13,.087,chalk)
  if(glazed)for(let k=0;k<4;k++){
    const u=x+w*(k-1.5)/4
    m.box(u,.837*h,z+.108,w*.213,.366,.04,chalk)
    panel(m,u,.837*h+.039,z+.132,w*.19,.291,81)
  }
  m.box(x,.504,z+.138,.252,.052,.083,ink)
  m.box(x,.014,z+.126,w,.086,.083,0x504d48)
}
function outbuilding(m,b,near,large){
  const w=large?9.704:6.979,d=large?10.04:12.49,h=large?3.365:3.069
  const x=large?.08:.479,roof=large?0x81958b:slate,wall=large?0xbfc7bb:pearl
  const z=d/2
  m.place(b)
  if(!near){
    m.box(x,-.042,0,w+.049,.238,d+.059,0xa29b8c,concrete)
    m.box(x,.189,0,w,h-.187,d,wall,large?63:16)
    gable(m,x,0,w+.651,d+.711,h,large?1.569:1.453,roof,wall,chalk,large?63:16,metal)
    panel(m,x,h+.213,z+.203,.695,.417,5,chalk)
  }else{
    for(const dx of [-1,1])for(const dz of [-1,1])
      m.box(x+dx*w/2,.098,dz*z,.136,h-.112,.148,chalk)
    for(const s of [-1,1]){
      m.box(x+s*(w/2+.305),h-.072,0,.185,.106,d+.713,chalk)
      m.box(x+s*(w/2+.094),.039,z-.301,.073,h-.068,.088,chalk)
    }
  }
  if(large){
    for(const side of [-1,1])bay(m,near,x+side*2.31,z,3.792,2.837,0xd0d2c8,false)
    if(near)for(const dx of [-4.467,.02,4.443])m.box(x+dx,2.483,z+.184,.158,.259,.263,ink)
  }else{
    bay(m,near,x,z,5.129,2.438,0xd7d6cc,true)
    if(near)for(const s of [-1,1]){
      const u=x+2.987*s
      m.box(u,2.078,z+.122,.196,.383,.183,ink)
      m.box(u,2.146,z+.22,.155,.217,.051,0xffe4aa)
    }
  }
  m.place(shift(b,x+w/2,0,turn))
  if(!near){
    m.box(-3.201,.096,.041,1.16,2.24,.093,chalk)
    panel(m,-3.201,.107,.095,.976,2.133,68)
  }
  for(const u of [.496,3.41])sash(m,u,0,1.051,near)
  m.place(b)
}
const garage={
  x:513.88,z:143.06,angle:.96608,rotation:-Math.PI,outline:[.479,0,6.979,12.49],open:true,
  draw(m,b,near){outbuilding(m,b,near,false)},
  plan({patch}){
    const edges=[[6.21,-2.892,3.94],[9.79,-2.322,3.607],[14.8,-2.195,2.817],
      [20.926,-2.077,2.819],[26.597,-1.956,2.723],[30.056,-3.277,4.294]]
    for(let i=1;i<edges.length;i++){
      const [z,l,r]=edges[i-1],[v,a,b]=edges[i]
      patch([[l,z],[r,z],[b,v],[a,v]],.006,i%2?0xc7beae:0xc1b8a8,surface.old)
    }
    patch([[3.816,1.811],[5.764,1.89],[5.988,5.443],[3.891,5.569]],.007,0xd3cbbb,surface.stone)
  },
  collide(solid){solid(.479,0,6.979,12.49)}
}
const greenRoof={
  x:543.08,z:121.75,angle:-.4443,rotation:-turn,outline:[.08,0,9.704,10.04],open:true,
  draw(m,b,near){outbuilding(m,b,near,true)},
  plan({patch}){
    // The asphalt widens beside the pale green roof pair and meets an older, lighter apron.
    const edges=[[4.501,-18.283,-7.68],[7.908,-18.038,-6.299],[12.149,-17.55,-9.24],
      [16.8,-16.461,-11.878],[22.08,-15.817,-11.541],[32.52,-15.417,-11.347]]
    for(let i=1;i<edges.length;i++){
      const [z,l,r]=edges[i-1],[v,a,b]=edges[i]
      patch([[l,z],[r,z],[b,v],[a,v]],.006,0x777873,surface.old)
    }
    patch([[-15.417,32.52],[-11.347,32.52],[-9.451,39.963],[-16.629,38.67]],.006,0xbeb8a9,surface.stone)
    patch([[-7.68,4.501],[-4.768,4.994],[-4.776,10.141],[-9.24,12.149]],.001,0x9b9585,surface.gravel)
    patch([[-4.768,4.994],[4.891,4.994],[4.737,9.587],[-4.776,10.141]],.001,0x9a998d,surface.gravel)
  },
  collide(solid){solid(.08,0,9.704,10.04)}
}
// The small survey rectangle on the apron is pavement and a vehicle in Phase 3.
const apron={x:540.9,z:107.32,angle:-.43626,open:true,cleared:true,draw(){}}
export const porterNorth=[dormers,garage,porterGables,greenRoof,apron]
