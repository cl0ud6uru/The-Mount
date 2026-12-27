import {courses,shift,turn,metal,concrete,shedRoof} from '../kit.js'
import {finish} from '../village/finishes.js'
import {surface} from '../../pavement.js'
import {home,sash,door,stoop} from './architecture.js'

// Fence runs stop at the driveway openings. Use the same ends for the posts
// and the wall collider, keeping both yards accessible.
function yard(m,b,runs){
  for(const [x,z,w,a=0] of runs){
    m.place(shift(b,x,z,a))
    m.box(0,.055,0,w,1.667,.095,0x7d6b5a,72)
    const count=Math.ceil(w/2.54)
    for(let i=0;i<=count;i++)m.box(w*(i/count-.5),.015,0,.121,1.785,.139,0x625443)
  }
  m.place(b)
}
const toddFence=[[-10.91,-10.947,19.782,turn],[10.397,-11.497,20.808,turn],[-.257,-21.377,21.363,.05]]
const toddDrive=home(210,{
  skin:'brick',wall:'#a47057',roof:'#777679',trim:'#f5f2eb',door:'#4d4640',infill:false,
  blocks:[[-2.984,.244,8.868,9.052,5.483,1.487,'side','brick','#a47057','siding','#f4f1e9'],
    [4.491,.473,6.238,10.526,2.716,1.438,'side','brick','#996954','brick','#97664e']],
  chimneys:[[7.754,-2.407,.628,1.697,5.278]],
  garages:[[5.067,5.739,4.428,2.201,'plain']],
  doors:[door(-.219,4.77,.155,'storm')],
  windows:[sash(-5.406,4.77,2.027,1.249,.831,2,'plain'),
    sash(-5.855,4.77,1.284,1.167,3.653,2,'plain'),sash(-3.981,4.77,.893,1.166,3.653,1,'plain'),
    sash(-.607,4.77,1.224,1.17,3.649,2,'plain'),
    ...[-1.722,2.057].map(z=>sash(-7.418,z,1.11,.894,3.919,1,'plain',-1)),
    sash(1.45,-1.173,.741,.927,4.157,1,'plain',1),
    ...[.413,3.715].map(z=>sash(7.613,z,.935,1.184,.939,1,'plain',1)),
    ...[-5.937,-3.682,-1.514].map(x=>sash(x,-4.282,1.048,1.178,3.679,1,'plain',2))],
  porches:[stoop(.232,4.77,4.641,1.32,.155,2.615,.572,'shed',2)],
  drive:[[5.131,5.721,4.731],[5.158,18.509,4.875],[5.212,21.974,6.123]],
  walk:[[-.219,6.031,1.188],[-.209,7.075,1.308],[1.212,7.51,1.434],[3.267,7.371,1.664]],
  shrubs:[[-6.498,5.86,.532,.631],[-5.044,5.774,.47,.517],[-3.324,5.631,.535,.567],[-1.297,6.784,.402,.421]],
  downspouts:[[-7.31,4.784,5.414],[-7.302,-4.291,5.397,2],[7.504,5.742,2.69]],
  extra:{
    collide(solid){for(const [x,z,w,a] of toddFence)solid(x,z,w,.129,a)},
    draw(m,b,near){
      if(near)return
      // White upper siding over the brick ground floor on the taller block.
      for(const side of [0,1,2,3]){
        m.place(shift(b,-2.984,.244,turn*side))
        courses(m,0,2.734,side%2?4.449:4.541,side%2?9.055:8.873,2.754,0xf6f3ea,finish.siding)
      }
      yard(m,b,toddFence)
    }
  }
})

const meadowFence=[[9.41,-7.79,19.821,turn+.037],[-8.562,-12.572,10.031,turn]]
const shelter=[[-6.714,-9.824],[-3.543,-9.824],[-6.714,-14.049],[-3.543,-14.049]]
const meadowviewDrive=home(211,{
  wall:'#e4e0d7',trim:'#f3f0e8',roof:'#888076',door:'#423b34',infill:false,
  blocks:[[-.166,-1.925,8.795,10.959,2.641,2.141,'side']],
  porches:[stoop(-1.327,3.554,6.331,2.411,.129,2.491,1.184,'hip',4)],
  doors:[door(-1.136,3.554,.129,'storm'),door(-2.946,-7.405,.154,'plain',1.015,2.051,2)],
  windows:[sash(-3.196,3.554,1.083,1.508,.718,1,'plain'),sash(.769,3.554,1.214,1.507,.722,1,'plain'),
    sash(3.147,3.554,1.504,1.337,.866,2,'plain'),
    sash(-4.564,-2.166,.761,.829,1.107,1,'plain',-1)],
  vents:[[-4.564,-1.951,3.368,.671,'rect',.611,-1],[4.232,-1.951,3.368,.671,'rect',.611,1]],
  drive:[[6.817,-18.327,4.351],[6.695,-7.774,4.189],[6.508,4.844,4.204],[6.221,19.447,4.266]],
  drive2:[[2.23,8.931,4.408],[2.036,19.475,4.748]],
  walk:[[-.694,5.919,1.273],[-.687,8.374,1.316],[.917,9.442,1.413]],
  extra:{
    plan({area}){
      area(2.46,-13.067,4.462,10.627,0,0xbdb6ab,surface.stone,.009)
      area(-3.228,-8.594,7.235,2.375,0,0xc2baa9,surface.stone,.014)
      area(-5.117,-12.052,4.174,5.074,0,0xb7ac9c,surface.stone,.01)
    },
    collide(solid,post){
      for(const [x,z,w,a] of meadowFence)solid(x,z,w,.129,a)
      for(const [x,z] of shelter)post(x,z,.086)
    },
    draw(m,b,near){
      if(near)return
      yard(m,b,meadowFence)
      // The small brown metal cover stands on the concrete behind the house.
      for(const [x,z] of shelter)m.box(x,.014,z,.11,z< -12?2.316:2.415,.11,0x695344)
      shedRoof(m,-6.974,-3.288,-9.571,-14.28,2.493,2.369,metal,0x865b49,0x62493b)
      m.box(-2.963,.015,-7.717,1.345,.143,.589,0xafa595,concrete)
    }
  }
})

export const sideSouth=[toddDrive,meadowviewDrive]
