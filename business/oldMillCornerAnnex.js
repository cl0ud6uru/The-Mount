import {shift,turn,stone,concrete,courses,panel} from './kit.js'
import {sculpture} from '../sissyPatio.js'
import {surface} from '../pavement.js'

// The low, detached building at the edge of the shared lot on Old Mill.
// Its short charcoal end faces northwest. The long return is unpainted.
const half=3.705,front=6.625,ink=0x343a46,cap=0xc2c6c5
const cones=[[-.07,7.17],[.35,7.14]]

// The small board has a gold upper panel and light lower panel. Neither
// the lettering nor an occupant could be established from the road.
function notice(m){
  const x=-.88,z=front+.066
  m.box(x,1.364,front+.022,1.97,1.314,.069,0x1e242e,0,0,true)
  panel(m,x,1.411,z,1.896,1.22,0,0xdac798)
  panel(m,x,2.031,z+.007,1.816,.548,0,0xb7944c)
  panel(m,x,1.487,z+.007,1.813,.455,0,0xe0ded5)
  m.face([x-.87,1.705,z+.016],[x+.035,1.883,z+.016],[x-.11,1.907,z+.016],
    [x-.87,1.763,z+.016],0,0x525f78)
  panel(m,x+.526,1.608,z+.016,.52,.085,0,0xc1a054)
}

export const millAnnex={
  x:246.65,z:355.24,angle:-2.65461,open:true,
  draw(m,b,near){
    m.place(b)
    if(!near){
      m.box(0,-.054,0,2*half,2.728,2*front,0xd3d3ce,concrete)
      courses(m,0,-.019,front+.008,2*half,2.691,0x424c5e,stone,2.44)
      m.place(shift(b,half+.008,0,turn))
      courses(m,0,.002,0,2*front,2.64,0xb4b4a8,stone,2.62)
      m.place(b)
      // The dark reveal is visible below the folded metal roof edge.
      m.box(0,2.606,0,7.539,.108,13.383,ink,0,0,true)
      m.box(0,2.703,0,7.724,.173,13.565,cap,0,3,true)
      m.box(0,2.865,0,7.523,.047,13.357,0x9ea5a9,0,3)
      notice(m)
      return
    }
    for(const x of [.28,2.68]){
      m.box(x,.016,front+.039,.052,2.602,.074,ink)
      for(const y of [.37,1.65,2.41])m.box(x,y,front+.056,.086,.03,.052,0x212832)
    }
    for(const [x,z] of cones){
      m.box(x,.008,z,.289,.048,.289,0x403c39)
      sculpture(m,x,z).rod([0,.05,0],[0,.526,0],.112,.026,0xea682a,7)
    }
    for(let i=-2;i<=2;i++)
      m.box(i*1.441,2.904,0,.032,.031,13.283,0xb5b9bb)
  },
  collide(solid,post){
    solid(0,0,2*half,2*front)
    for(const [x,z] of cones)post(x,z,.142)
  },
  plan({area,patch,tree}){
    area(-.02,7.204,7.539,1.288,0,0x928b81,surface.old,.009)
    // Follow the grass bank along the service drive. Keep both the
    // turn at its fork and the painted parking bays open.
    const bank=(a,b,c,d)=>patch([a,b,c,d],.006,0x7b894d,surface.grass)
    bank([3.66,-6.5],[5.75,-6.5],[7.29,6.76],[3.66,6.76])
    bank([3.66,6.76],[7.29,6.76],[11.52,25.65],[6.98,25.65])
    bank([6.98,25.65],[11.52,25.65],[12.86,31.65],[9.52,31.65])
    tree(7.53,24.08,6.54,1,.97)
  }
}
