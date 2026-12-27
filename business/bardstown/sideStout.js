import {turn,shift,rectangle,white,iron,metal,concrete,shedRoof,awning} from '../kit.js'
import {surface} from '../../pavement.js'
import {grounds} from '../village/paths.js'
import {finish} from '../village/finishes.js'
import {home,door,sash,stoop,hall,bay,serviceDoor,windowBay} from './architecture.js'
import {parcel} from './survey.js'

// The two drives meet Stout Street on opposite sides of the adjoining
// houses. Keep each garage and its paving in the same surveyed frame.
const green=[-1.11,.12,7.63,9.82],wing=[4.96,-3.03,4.51,3.41]
const greenGarage=parcel(220,{
  turns:(1.907-1.84744)/turn,type:'garage',height:4.15,roofColor:0x86a093,
  outline:green,footprints:[green,wing],open:true,
  collide(solid){solid(...green);solid(...wing)},
  plan(layout){
    grounds(layout,{paving:'asphalt',drive:[[-1.29,5,6.73],[-1.39,9.08,6.65],
      [-2.31,15,4.56],[-2.38,24.58,4.56],[-2.29,26.42,5.27]]})
  },
  draw(m,b,near){
    m.place(b)
    if(near){
      m.box(-1.14,2.69,5.16,.28,.127,.19,iron)
      m.box(-1.14,2.642,5.16,.25,.052,.195,white,0,0,true)
      return
    }
    hall(m,b,...green,2.81,1.34,{wall:0xe1dfd3,roof:0x86a093,trim:0xdcded1})
    bay(m,-1.16,5.03,5.04,2.38,0x3e4545,0,iron)
    m.box(wing[0],-.034,wing[1],wing[2],2.156,wing[3],0xd3d2c9,metal)
    for(const s of [-1,1]){
      const x=wing[0]+s*wing[2]/2
      m.face([x,2.122,wing[1]+s*1.705],[x,2.122,wing[1]-s*1.705],
        [x,2.358+.196*s,wing[1]-s*1.705],[x,2.358-.196*s,wing[1]+s*1.705],metal,0xd3d2c9)
    }
    shedRoof(m,2.69,7.36,-1.15,-4.88,2.23,2.65,metal,0x8da79a,white)
  }
})

const silver=[-1.18,.07,6.84,9.93]
const whiteGarage=parcel(221,{
  turns:(1.88-1.787)/turn,type:'garage',height:5.07,roofColor:0xe3e4e1,
  outline:silver,footprints:[silver],
  plan(layout){
    grounds(layout,{drive:[[-.94,4.98,7.19],[-.77,11.48,7.05],[-.23,16,5.65],
      [-.38,24.7,5.06],[-.71,29.04,5.65]]})
    layout.area(-1.16,-5.93,2.74,2.09,0,0xb1aaa2,surface.stone,.008)
  },
  draw(m,b,near){
    m.place(b)
    if(near){
      m.box(-1.21,3.69,5.01,.28,.16,.14,iron)
      m.box(-1.21,3.675,5.065,.265,.133,.1,white,0,0,true)
      return
    }
    hall(m,b,...silver,3.02,2.05,{wall:0xf0eee8,roof:0xe3e4e1,trim:0xe4e5e2})
    bay(m,-1.16,5.035,4.83,2.49,0xe0e0dc,0,0xb9b8b0)
    for(const x of [-4.144,1.784])m.box(x,.012,5.072,.76,.66,.14,0x80513e,finish.brick)
    m.place(shift(b,0,0,Math.PI))
    serviceDoor(m,1.13,4.895,0x776457)
    m.box(1.12,.012,5.43,1.35,.16,1.03,0x93816c)
  }
})

// Broad hip, shallow front portico, and a covered room behind the house.
// Two branches of the same drive serve the front and the south end wall.
const workshop=[-10.53,-9.86,6.55,5.19],store=[-5.66,-9.18,3.19,5.77]
const longHouse=home(222,{
  skin:'brick',wall:'#965943',roof:'#958271',door:'#433b34',trim:'#efe7dc',infill:false,
  outline:[-.93,1.45,20.4,8.02],
  blocks:[[-.93,1.45,20.4,8.02,2.63,1.48,'hip']],
  doors:[door(.36,5.46,.29,'glass'),door(-11.13,1.57,.135,'storm',1.04,2.09,-1),
    door(-5.37,-2.56,.2,'panel',1.07,2.09,2)],
  windows:[sash(-8.94,5.46,1.68,1.19,1.07,2,'plain'),sash(-5.87,5.46,1.52,1.19,1.07,2,'plain'),
    sash(-2.53,5.46,2.45,1.34,.91,3,'plain'),sash(4.01,5.46,1.47,1.28,1.03,2,'plain'),
    sash(7.49,5.46,1.51,1.28,1.03,2,'plain'),sash(4.29,-2.56,1.18,1.07,1.13,1,'plain',2),
    sash(7.32,-2.56,1.49,1.14,1.12,2,'plain',2)],
  porches:[stoop(.43,5.46,2.48,1.31,.29,2.52,.81,'gable',2)],
  paving:'asphalt',
  drive:[[-12.96,-5.97,3.43],[-13.17,4.6,3.45],[-13.06,8.44,3.72],
    [-11.72,12.06,4.1],[-10.94,18.12,5.04]],
  drive2:[[-7.46,5.43,5.83],[-7.61,11.36,5.58],[-8.07,18.04,6.24]],
  walk:[[.36,6.9,1.15],[.36,7.93,1.19],[-4.91,7.93,1.19]],
  downspouts:[[-10.99,5.46,2.64,0],[9.13,5.46,2.64,0]],
  extra:{
    plan({area}){
      area(-8.04,-4.86,6.9,4.55,0,0x62615e,surface.old,.008)
      area(-10.95,13.89,3.19,7.41,0,0x65625f,surface.old,.008)
    },
    collide(solid){
      solid(...workshop);solid(...store)
      solid(-.98,-3.93,5.28,2.74)
    },
    draw(m,b,near){
      m.place(b)
      if(near){
        for(let i=0;i<5;i++)m.box(-6.73+i*2.68,3.91,1.38,.205,.23,.18,0x726a60)
        return
      }
      m.box(-.98,-.03,-3.93,5.28,2.24,2.74,0xe4dfd4,finish.siding)
      for(const side of [-1,1]){
        const x=-.98+side*2.64
        m.face([x,2.21,-3.93+side*1.37],[x,2.21,-3.93-side*1.37],
          [x,2.4-side*.177,-3.93-side*1.37],[x,2.4+side*.177,-3.93+side*1.37],finish.siding,0xe4dfd4)
      }
      shedRoof(m,-3.76,1.79,-2.47,-5.39,2.65,2.25,metal,0xe5dfd4,white)
      m.place(shift(b,0,0,Math.PI))
      windowBay(m,.98,5.3,4.54,1.09,.81,5)
      m.place(shift(b,-11.13,1.57,-turn))
      awning(m,0,2.32,0,1.56,.73,.23,0xded6cb)
      hall(m,b,...workshop,2.46,1.36,{wall:0xdbd9ce,roof:0x73695e,skin:finish.siding,cover:finish.shingle})
      serviceDoor(m,-11.79,-7.265,0x564c41)
      hall(m,b,...store,2.06,.74,{wall:0xedeae4,roof:0xdfddd2})
    }
  }
})
for(const r of [workshop,store,[-.98,-3.93,5.28,2.74]])
  longHouse.revision.outlines.push(rectangle(longHouse,...r))

// White trim on four narrow supports. The walk turns toward the entry
// between the middle posts. A side door also opens toward the driveway.
const fourPosts=home(225,{
  turns:(1.916-1.91056)/turn,skin:'brick',wall:'#93543d',roof:'#5f6466',trim:'#f4f0e6',
  door:'#4a3931',infill:false,outline:[-.93,-.39,14.76,8.25],
  blocks:[[-.93,-.39,14.76,8.25,2.99,1.72,'side']],
  doors:[door(-2.24,3.735,.35,'storm'),door(-8.31,-1.59,.18,'glass panel',1.07,2.14,-1),
    door(-1.78,-4.515,.61,'storm',1.05,2.1,2)],
  windows:[sash(-6.74,3.735,1.14,1.35,1,1,'shutters'),sash(-.38,3.735,1.17,1.35,1,1,'plain'),
    sash(3.55,3.735,1.83,1.34,1.01,2,'shutters'),sash(1.61,-4.515,1,1.07,1.21,1,'plain',2),
    sash(4.54,-4.515,1.35,1.07,1.21,2,'plain',2)],
  porches:[stoop(-2.15,3.735,5.99,2.11,.35,2.88,1.55,'gable',4),
    stoop(-8.31,-1.59,1.61,1.28,.18,2.72,0,'none',0,'open',-1)],
  walk:[[-11.31,8.23,1.08],[-3.21,8.23,1.08],[-2.57,8.01,1.08],
    [-2.25,7.51,1.11],[-2.24,6.04,1.12]],
  downspouts:[[6.34,3.735,3,0],[-8.18,3.735,3,0]],
  shrubs:[[-6.76,4.62,.51,.61],[1.56,4.55,.54,.69],[5.81,4.67,.57,.71]],
  extra:{
    plan({walk,area}){
      walk(-9.94,-1.53,1.64,1.14)
      area(-3.48,-6.45,7.3,3.96,0,0xb7a590,surface.stone,.012)
    },
    collide(solid){solid(.39,-5.05,.81,.79)},
    draw(m,b,near){
      m.place(b)
      if(near){
        m.box(.39,.77,-5.05,.6,.04,.59,iron)
        return
      }
      for(let i=0;i<4;i++)m.box(-1.78,.008,-4.66-i*.29,1.32,(4-i)*.15,.29,
        0xbcac9a,concrete,concrete)
      m.box(.39,.016,-5.05,.81,.755,.79,0x81817b,metal)
    }
  }
})

const redBrick=home(226,{
  turns:(1.9-1.89979)/turn,skin:'brick',wall:'#995a41',roof:'#856f5f',trim:'#efe7d9',
  door:'#634235',infill:false,outline:[-1.06,-.14,12.57,8.67],
  blocks:[[-1.06,-.14,12.57,8.67,2.74,1.77,'side']],
  doors:[door(-2.5,4.195,.167,'storm'),door(5.225,-1.18,.135,'glass panel',1.07,2.15,1)],
  windows:[sash(-6.02,4.195,1.58,1.26,.99,2,'plain'),sash(2.63,4.195,1.2,1.26,.99,1,'shutters'),
    sash(-5.95,-4.475,1.04,1.23,.94,1,'plain',2),sash(-2.45,-4.475,1.52,1.23,.94,2,'plain',2),
    sash(2.58,-4.475,1.1,1.23,.94,1,'plain',2),sash(-7.345,.73,1.19,1.22,.97,1,'plain',-1)],
  porches:[stoop(-2.59,4.195,3.91,1.69,.167,2.6,1.1,'gable',2),
    stoop(5.225,-1.18,1.65,1.48,.135,2.3,.29,'shed',2,'open',1)],
  walk:[[8.26,-1.18,1.23],[6.57,-1.18,1.23]],
  downspouts:[[-7.19,4.195,2.77,0],[5.09,4.195,2.77,0]],
  shrubs:[[-5.43,4.92,.63,.64],[1.42,4.89,.59,.83],[3.81,4.91,.66,.67],
    [-6.58,-5.22,.48,.46],[-3.81,-5.2,.51,.54],[.26,-5.32,.72,.76],[2.48,-5.29,.68,.73]],
  extra:{
    plan({area}){area(-5.18,-5.86,3.93,2.81,0,0xafa596,surface.stone,.012)},
    collide(){},
    draw(m,b,near){
      if(!near)return
      m.place(b)
      for(const x of [-4.52,-1.81,1.61,3.97])m.box(x,4.29,-.43,.19,.24,.19,iron)
    }
  }
})

export const sideStout=[greenGarage,whiteGarage,longHouse,fourPosts,redBrick]
