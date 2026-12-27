import {turn,shift,rectangle,white,iron,metal,concrete,rail,shedRoof} from '../kit.js'
import {finish} from '../village/finishes.js'
import {surface} from '../../pavement.js'
import {home,door,sash,stoop,hall,bay,serviceDoor} from './architecture.js'
import {parcel} from './survey.js'

// Two Stout Street houses have separate rear garage survey anchors.
// The roof axes share a bearing with the driveway on each parcel.
const pale=[-1.19,.11,7.28,7.29],lean=[4.34,-.93,3.77,3.73]
const metalGarage=parcel(207,{
  turns:(1.915-1.76084)/turn,type:'garage',height:4.15,roofColor:0xd5d3cc,
  outline:pale,footprints:[pale,lean],open:true,
  collide(solid){solid(...pale);solid(...lean)},
  plan({patch}){
    // The short pull-off is beside the entrance to the blacktop drive.
    patch([[-3.81,3.65],[2.19,3.65],[-.12,11.71],[-3.81,11.71]],.009,0x565556,surface.road)
    patch([[-3.81,11.71],[-.12,11.71],[.06,30.18],[-3.81,30.32]],.009,0x565556,surface.road)
    patch([[.004,24.4],[6.19,24.4],[6.89,29.96],[.06,30.18]],.009,0x5a5958,surface.road)
  },
  draw(m,b,near){
    m.place(b)
    if(near){
      m.box(-1.53,2.65,3.95,.32,.11,.22,iron)
      m.box(-1.53,2.61,3.96,.31,.064,.23,white,0,0,true)
      return
    }
    hall(m,b,...pale,2.93,1.22,{wall:0xdddacf,roof:0xd5d3cc})
    bay(m,-1.53,3.755,4.88,2.41,0xe3e1da,0,white)
    serviceDoor(m,1.66,3.755,0x544f47)
    m.place(shift(b,lean[0],lean[1],turn))
    m.box(0,-.03,0,3.73,2.065,3.77,0xe0dbcf,metal)
    for(const s of [-1,1]){
      const x=s*1.865
      m.face([x,2.035,1.885*s],[x,2.035,-1.885*s],
        [x,2.30+.24*s,-1.885*s],[x,2.30-.24*s,1.885*s],metal,0xd7d5cd)
    }
    shedRoof(m,-2,2,2,-1.902,2.14,2.63,metal,0xe6e5df,white)
  }
})

const brown=[-.92,-.2,8.22,7.65]
const shingleGarage=parcel(208,{
  turns:(1.917-1.89583)/turn,type:'garage',height:3.64,roofColor:0x8e7b6e,
  outline:brown,footprints:[brown],
  plan({patch}){
    for(let i=0;i<6;i++){
      const z=3.57+3.37*i
      patch([[-4.76,z],[-.29,z],[-.29,z+3.37],[-4.76,z+3.37]],.009,
        i%2?0xc1bbae:0xc6bfb3,surface.stone)
    }
    patch([[-4.76,23.79],[-.29,23.79],[.92,26.77],[-6.7,26.85]],.009,0xc6bfb3,surface.stone)
  },
  draw(m,b,near){
    if(near)return
    hall(m,b,...brown,2.39,1.25,{wall:0x925a46,roof:0x8e7b6e,
      skin:finish.brick,end:0xe1d6c5,endSkin:finish.siding,cover:finish.shingle})
    bay(m,-3.19,3.625,2.81,2.12,0xe1dfd6,0,white)
    serviceDoor(m,.81,3.625,0x533b2f)
  }
})

// Dark gable roof, inset entry steps and the deck on the north wall.
// The porch and walk fix the entrance. The front sash spacing is estimated.
const shed=[-.19,-14.31,2.34,2.57]
const appollo=home(209,{
  turns:(.209-.09841)/turn,skin:'brick',wall:'#905843',roof:'#515355',trim:'#f1ece3',
  door:'#5b4537',railColor:'#855d41',infill:false,
  outline:[0,.91,13.2,8.1],
  blocks:[[0,.91,13.2,8.1,2.99,1.68,'side']],
  windows:[sash(-4.85,4.96,1.28,1.34,1.05,1,'plain'),sash(-1.91,4.96,1.16,1.34,1.05,1,'plain'),
    sash(5.13,4.96,1.16,1.34,1.05,1,'plain'),sash(-4.79,-3.14,1.33,1.24,1.13,1,'plain',2),
    sash(-1.73,-3.14,1.2,1.24,1.13,1,'plain',2)],
  doors:[door(1.67,4.96,.36,'storm'),door(3.22,-3.14,.67,'glass',1.03,2.07,2)],
  porches:[stoop(1.71,4.96,3.76,2.27,.36,2.89,1.11,'gable',2,'rail')],
  downspouts:[[-6.47,4.96,2.99,0],[6.45,4.96,2.99,0]],
  paving:'asphalt',
  drive:[[10.66,-3.72,3.54],[9.99,4.03,4.38],[9.84,15.59,4.21],[9.62,17.39,5.08]],
  walk:[[1.67,7.43,1.12],[1.67,8.6,1.1],[8.13,8.48,1.1]],
  extra:{
    collide(solid){
      solid(...shed)
      solid(3.15,-6.17,4.81,.075)
      solid(.76,-4.65,.075,3.03)
      solid(5.54,-5.38,.075,1.58)
    },
    draw(m,b,near){
      m.place(b)
      if(near){
        rail(m,3.15,.67,-6.17,4.82,.86,0x76513b,.22)
        m.place(shift(b,.76,-4.65,turn))
        rail(m,0,.67,0,3.04,.86,0x76513b,.22)
        m.place(shift(b,5.54,-5.38,turn))
        rail(m,0,.67,0,1.59,.86,0x76513b,.22)
        return
      }
      m.box(3.15,.49,-4.67,4.91,.18,3.06,0xa47653)
      for(const u of [.82,3.15,5.48])m.box(u,0,-6.12,.127,.51,.12,0x80573a)
      for(let i=1;i<=3;i++)m.box(5.6+(i-.5)*.3,0,-3.87,.3,(4-i)*.167,1.27,0x97664a)
      hall(m,b,...shed,1.93,.43,{wall:0xd4d4cc,skin:finish.siding,roof:0x777a78})
      serviceDoor(m,shed[0],-13.025,0xd7d4ca,false,.03,1.74)
    }
  }
})
appollo.revision.outlines.push(rectangle(shift(appollo,0,0,appollo.rotation),...shed))

function treads(m,x,z,y){
  for(let i=0;i<2;i++)m.box(x,.003,z+.15+i*.30,1.57,y*(2-i)/3,.3,0xc4bbac,concrete,concrete)
}

// The hip steps down beside the drive. A white flat-roofed room wraps
// behind the side bay, with its own door toward the detached garage.
const hipHouse=home(212,{
  turns:(1.915-1.90488)/turn,skin:'brick',wall:'#c19a75',roof:'#51565a',
  trim:'#ede8dc',door:'#4d4137',infill:false,
  outline:[-.97,.255,15.58,11.17],
  blocks:[[.83,1.66,11.98,8.36,2.83,1.31,'hip'],
    [-6.96,.98,3.6,6.94,2.76,1.06,'hip'],
    [-5.65,-3.91,6.22,2.84,2.74,.12,'flat','siding','#ebe6dc']],
  doors:[door(-1.39,5.84,.42,'storm sidelights',1.51),
    door(-5.68,-5.33,.21,'storm',.96,2.07,2)],
  windows:[sash(-3.71,5.84,2.15,1.47,.86,3,'plain'),sash(1.37,5.84,1.8,1.33,.98,2,'plain'),
    sash(4.65,5.84,1.53,1.33,.98,2,'plain'),sash(-6.93,4.45,1.57,1.19,1.12,2,'plain'),
    sash(-8.76,1.67,2.62,1.33,.91,3,'bay',-1),
    sash(.26,-2.52,1.34,1.12,1.19,2,'plain',2),sash(4.11,-2.52,2.04,1.22,1.1,2,'plain',2)],
  downspouts:[[6.68,5.84,2.83,0],[-8.63,4.45,2.76,0]],
  porches:[stoop(-1.39,5.84,2.05,1.02,.42,2.7,0,'none',0,'continuous')],
  walk:[[-10.95,8.61,1.04],[-1.39,8.61,1.04],[-1.39,7.29,1.1]],
  trees:[[4.78,9.61,5.86,0,.85]],
  shrubs:[[-9.51,6.62,.59,.82],[-8.02,6.62,.58,.77],[-3.81,6.67,.47,.52],
    [1.63,6.67,.6,.75],[3.03,6.69,.55,.51]],
  extra:{
    plan({walk}){walk(-10.01,-1.16,2.63,1.11)},
    collide(solid){solid(-9.01,1.67,.51,2.61)},
    draw(m,b,near){
      m.place(b)
      if(near)return treads(m,-1.39,6.86,.42)
      m.box(-5.68,.013,-5.69,1.36,.19,.77,0xb3ab9d)
      for(const u of [-7.57,-6.41]){
        m.box(u,2.82,-4.21,.14,.37,.14,0x9e9f99)
        m.box(u,3.17,-4.21,.21,.074,.21,iron)
      }
    }
  }
})

const brickHouse=home(213,{
  turns:(1.917-1.85595)/turn,skin:'brick',wall:'#8f5343',roof:'#877264',trim:'#f0e8dd',
  door:'#433b31',infill:false,outline:[-.92,-.05,17.92,8.28],
  blocks:[[.82,-.05,14.44,8.28,2.94,1.59,'side'],[-8.14,-.72,3.48,6.94,2.76,1.36,'side']],
  doors:[door(-.53,4.09,.54,'glass panel')],
  windows:[sash(-8.14,2.75,1.14,1.33,1.06,1,'plain'),sash(-4.71,4.09,1.05,1.39,1,1,'plain'),
    sash(-2.89,4.09,1.05,1.39,1,1,'plain'),sash(3.57,4.09,1.15,1.41,.98,1,'plain'),
    sash(6.17,4.09,1.15,1.41,.98,1,'plain'),sash(-4.54,-4.19,1.42,1.16,1.15,2,'plain',2),
    sash(-.76,-4.19,1.89,1.24,1.18,2,'plain',2),sash(3.42,-4.19,.92,.89,1.54,1,'plain',2),
    sash(5.97,-4.19,1.01,1.22,1.13,1,'plain',2)],
  porches:[stoop(-.38,4.09,3.76,1.83,.54,2.74,1.11,'gable',2,'continuous')],
  chimneys:[[-10.085,-.88,.42,1.09,4.01]],
  shrubs:[[-8.3,3.62,.64,.69],[-6.45,4.93,.69,.86],[-4.52,4.91,.55,.71],
    [-2.97,4.93,.48,.51],[2.4,5.03,.61,.93],[3.9,5.04,.56,.68],[6.42,5,.68,.78]],
  walk:[[-10.14,8.17,1.12],[-1.12,8.17,1.12],[-.53,7.75,1.17],[-.53,6.45,1.17]],
  extra:{
    plan({walk}){
      walk(-10.54,-3.06,.91,5.4)
      walk(-7.39,-5.31,6.39,.91)
    },
    collide(solid){solid(.02,-4.81,.92,.88)},
    draw(m,b,near){
      m.place(b)
      if(near){
        treads(m,-.53,5.92,.54)
        for(const s of [-1,1])m.box(-.38+s*1.44,.54,5.77,.117,2.2,.117,white)
        m.box(.02,.81,-4.81,.63,.037,.62,iron)
      }else{
        m.box(.02,.028,-4.81,.92,.777,.88,0x858683,metal)
        for(const u of [-4.02,-.85,1.32,4.87])m.box(u,4.17,-.52,.21,.24,.23,0x564d46)
      }
    }
  }
})

export const sideAppollo=[metalGarage,shingleGarage,appollo,hipHouse,brickHouse]
