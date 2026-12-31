import {turn,shift,white,metal,iron,shingle,concrete,fence,panel} from '../kit.js'
import {finish} from '../village/finishes.js'
import {sash,door,stoop,home,garage,hall,bay} from './architecture.js'
import {yard} from './yards.js'

// East Lakeview rises behind the long storefronts. Both drives and the
// front porch on the south side are aligned to Lakeview's own centerline.
const north=home(48,{
  skin:'brick',wall:'#b47e5b',roof:'#837f74',trim:'#f1e8d9',
  blocks:[[0,-.52,18.79,9.52,2.936,1.682,'hip'],[2.08,4.36,5.38,2.88,2.891,.793,'hip']],
  doors:[door(.33,5.8,.22),door(5.29,-5.28,.18,'glass',1.03,2.07,2)],
  windows:[sash(-6.59,4.24,1.827,1.39,.873,2),sash(-2.63,4.24,1.73,1.39,.873,2),sash(2.986,5.8,1.91,1.37,.88,2),
    sash(-5.87,-5.28,.982,1.25,1,1,'plain',2),sash(1.34,-5.28,1.68,1.34,.94,2,'blind',2)],
  porches:[stoop(.35,5.8,2.14,.94,.23,2.6,0,'none',0)],
  drive:[[6.89,4.19,4.15],[6.95,13.5,3.88],[6.84,27.31,4.25]],
  walk:[[.35,6.66],[.35,7.49],[6.9,7.49]],
  shrubs:[[-7.43,5.23,.842,.815],[-3.28,5.42,1.063,.929],[4.16,6.617,.68,.74]],
  extra:{
    collide(){},
    draw(m,b,near){
      m.place(b)
      if(!near)bay(m,6.997,4.24,3.273,2.32,white)
    }
  }
})
// The white canopy continues from the little hip to the driveway
// running back to the detached garage at 355.
const canopy=yard({
  carports:[[6.329,-6.138,10.953,3.344,2.362,2*turn,0xf3f2eb]],
  pads:[[6.326,-6.163,11.047,3.482]]
})
const south=home(52,{
  skin:'brick',wall:'#bf8963',shutter:'#494f57',roof:'#8c7767',
  blocks:[[0,-.078,23.43,8.816,3.076,1.614,'hip'],[-3.72,4.868,15.99,1.563,3.06,.251,'flat'],
    [-1.988,-5.98,5.48,3.56,2.75,.91,'hip']],
  windows:[sash(-9.18,5.65,1.973,1.305,1.19,2,'shutters'),sash(-4.49,5.65,1.953,1.305,1.19,2,'shutters'),
    sash(1.57,5.65,3.114,1.576,.914,3),sash(-8.56,-4.416,1.711,1.39,.927,2,'plain',2),sash(-1.38,-7.76,1.46,1.16,1.1,2,'blind',2)],
  doors:[door(-1.193,5.65,.456)],
  porches:[stoop(.99,5.65,6.92,2.117,.455,2.952,.601,'hip',2)],
  chimneys:[[4.752,1.448,.84,.711,4.58]],
  drive:[[7.963,4.32,5.959],[8.031,16.287,5.52],[8.063,32.25,5.75]],
  walk:[[-1.19,7.753],[-1.19,9.21],[7.92,9.21]],
  trees:[[-13.89,9.664,6.818,0],[14.149,11.123,7.614,0],[17.393,14.426,6.24,0]],
  shrubs:[[-11.13,6.86,1.138,1.391],[-8.891,7.002,1.11,.761],[-6.986,7.083,1.167,.711],[-5.06,7.091,1.125,.861],
    [-3.148,7.52,.887,.991],[.819,8.291,.702,.66],[2.19,8.291,.698,.711],[3.53,8.291,.72,.719],[4.574,7.91,.779,.947]],
  extra:{
    ...canopy,
    collide(solid,post){
      canopy.collide(solid,post)
      for(const x of [3.74,6.414,9.127])post(x,-7.611,.083)
    },
    draw(m,b,near){
      canopy.draw(m,b,near)
      m.place(b)
      if(!near){
        for(const x of [3.74,6.414,9.127])m.box(x,.015,-7.611,.101,2.31,.111,white)
        bay(m,8.047,4.353,4.942,2.165,white,0,0xede4d1)
        m.face([-11.866,3.16,5.932],[4.287,3.16,5.932],[4.287,3.827,2.689],[-10.41,3.827,2.689],1,0x8c7767)
      }
      else for(const x of [.24,1.413,2.613]){
        for(const i of [-1,1])for(const j of [-1,1])m.box(x+i*.232,.45,6.816+j*.219,.044,.597,.039,iron)
        m.box(x,.879,6.821,.583,.089,.59,0xac2429)
        m.box(x,.944,6.558,.576,.542,.089,0x9b1925)
      }
    }
  }
})

const yellow=home(51,{
  wall:'#f7e7b0',shutter:'#85b4c0',door:'#96bac5',roof:'#73716a',
  blocks:[[0,0,12.68,11.42,2.616,1.392,'gable']],
  windows:[sash(-4.125,5.71,1.049,1.36,.793,1,'shutters'),sash(4.17,5.71,1.062,1.36,.793,1,'shutters'),
    sash(-6.34,1.627,.947,1.326,.809,1,'blind',-1),sash(-6.34,-3.591,.94,1.316,.81,1,'blind',-1)],
  doors:[door(-.092,5.71,.09,'glass',1.086)],
  trees:[[-16.747,-5.563,10.562,0],[-14.416,-13.071,7.618,0],[2.918,-13.447,12.687,0]],
  porches:[stoop(-.092,5.71,2.505,1.237,.091,2.527,.449,'gable',2,'iron openGable')],
  drive:[[-8.39,-4.053,3.56],[-8.487,5.88,3.24],[-7.663,13.151,3.195],[-5.15,17.811,3.08],[-.65,21.41,3.43],[3.19,23.68,4.17]],paving:'gravel',
  shrubs:[[-5.63,6.34,.522,.447],[-3.89,6.418,.639,.533],[-2.13,6.48,.559,.601],[2.19,6.62,.622,.554],[4.04,6.31,.56,.49],[5.898,6.49,.565,.659]],
  extra:{
    collide(solid){solid(6.934,10.13,.096,17.125)},
    draw(m,b,near){
      m.place(shift(b,6.934,10.13,turn))
      if(!near){
        fence(m,0,0,17.124,1.754,0x837664,2)
        for(let i=0;i<6;i++)m.box((i-2.5)*2.854,.025,0,2.85,1.656,.081,0xc4aa87,72)
      }
    }
  }
})
// The front shop has a steep green cross roof. Behind it the eaves step
// down to a low, charcoal workshop with a narrow back extension.
const green=garage(53,{
  turns:2,type:'garage',shape:'side',skin:finish.siding,wall:0xedeae1,roof:0x497454,trim:0x425747,
  eave:2.798,rise:2.351,section:[0,8.59,14.08,8.09],
  bays:[[-1.588,2.821,2.438,white,0]],windows:[[1.554,1.262,.799,1.416],[4.864,1.249,.799,1.416]],
  entry:[3.216,white,true],
  extra(m,b,near){
    if(!near){
      hall(m,b,0,-.358,13.98,9.856,2.876,1.24,{wall:0xd4ccba,roof:0x6b6b63,trim:white,skin:finish.siding,cover:shingle})
      hall(m,b,.487,-8.924,12.971,7.43,3.047,1.528,{wall:0xe4dfd5,roof:0x80807c,shape:'side',skin:metal,cover:shingle})
      panel(m,3.214,2.344,12.687,.857,.299,0,iron)
    }else m.box(3.216,0,12.925,1.41,.074,.604,0xc3b7a4,concrete,concrete)
  }
})

export const lakeview=[north,yellow,south,green]
