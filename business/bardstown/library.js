import {turn,shift,metal,hip,iron,panes,panel,entrance,courses} from '../kit.js'
import {finish} from '../village/finishes.js'
import {gable} from '../village/roofs.js'
import {type} from '../lettering.js'
import {parcel} from './survey.js'
import {surface} from '../../pavement.js'

// The four arms carry gables. The lower quadrants between them are flat,
// including the projection above the entry. The survey polygon still
// supplies the jogs around Snapp Street and the two parking elevations.
const clay=0x885347,trim=0xe3d9ca,stone=0xd0b897,roof=0x767274,edge=0x565154,bronze=0x312b28
const wings=[[-10.457,-16.925,12.982],[11.491,-15.01,15.138]]
const cross=[[-21.219,-turn],[21.254,turn]]
const overhang=.164
const libraryTitle=(c,w,h)=>{
  for(const [i,t] of ['MT. WASHINGTON','BRANCH LIBRARY'].entries()){
    const face='bold 1em Arial'
    type(c,t,w*.5,h*(.229+i*.52),w*.965,h*.385,'#69574b',face)
  }
}

function tallWindows(m,z){
  for(const x of [-3.054,0,3.054]){
    m.box(x,.853,z+.065,2.093,4.62,.13,bronze)
    for(const y of [.955,3.233]){
      panel(m,x,y,z+.142,1.926,1.831,81,0x78eeff)
      for(const s of [-1,1]){
        m.box(x+s*.321,y,z+.151,.023,1.765,.016,0x253339)
        m.box(x,y+.882+s*.294,z+.151,1.925,.023,.016,0x253339)
      }
      m.box(x,y+1.763,z+.158,1.936,.067,.045,bronze)
    }
    m.box(x,.76,z+.112,2.163,.126,.252,stone)
  }
}

function arm(m,b,x,z,length,a){
  const f=shift(b,x,z,a)
  m.place(f)
  const w=9.433
  courses(m,0,.016,.012,w,6.428,clay,finish.brick,2.39)
  m.box(0,.004,.02,w,.834,.195,stone,finish.ashlar)
  tallWindows(m,.027)
  m.place(shift(f,0,-length/2))
  gable(m,w,length,6.401,2.137,roof,'brick',clay,edge,overhang,false,metal)
  m.place(f)
  m.box(0,5.813,.114,.162,.191,.179,trim)
}

function back(m,b){
  m.place(shift(b,.631,-13.472,Math.PI))
  m.box(0,.014,1.274,10.994,.085,2.48,0xbbafa1)
  panes(m,0,.084,.082,5.032,2.806,5,bronze)
  entrance(m,0,.089,.146,1.939,2.451,bronze)
  m.box(0,2.882,.8,5.85,.204,1.602,edge,0,3,true)
  for(const x of [-3.66,0,3.66])panes(m,x,4.221,.078,1.181,1.585,1,bronze)
  for(const [x,v,w] of [[-17.45,-14.962,7.546],[18.808,-11.766,4.872]]){
    m.place(shift(b,x,v,Math.PI))
    for(const s of [-1,1])for(const y of [1.102,4.045])panes(m,s*w*.224,y,.084,1.09,1.668,1,bronze)
  }
}

function lantern(m,b){
  m.place(b)
  // Short hip at the crown, with three dark clerestory lights on each face.
  m.box(.363,7.265,-.172,6.725,2.209,6.757,trim,63)
  m.box(.363,8.02,-.172,6.887,.153,6.932,edge)
  m.box(.363,9.351,-.172,6.947,.188,6.994,bronze)
  hip(m,.363,-.172,7.651,7.641,9.582,1.703,roof,metal,edge)
  m.box(.364,11.185,-.17,.062,1.657,.063,iron)
  m.box(.364,12.381,-.17,1.057,.052,.06,iron)
  m.box(.011,12.257,-.17,.263,.269,.071,iron)
  for(const i of [0,1,2,3]){
    m.place(shift(b,.363,-.172,i*turn))
    for(const x of [-1.801,0,1.801])panes(m,x,8.499,3.404,1.043,.722,2,bronze,1,71)
  }
}

function front(m,b){
  m.place(shift(b,-1.289,16.956))
  m.box(0,.025,-.067,10.581,6.733,.172,clay,finish.brick)
  panes(m,0,.104,.107,7.306,2.977,6,bronze)
  entrance(m,0,.089,.195,2.458,2.613,bronze)
  for(const s of [-1,1]){
    m.box(4.263*s,.018,.302,.834,3.538,.789,trim)
    m.box(4.263*s,.035,.302,1.028,.728,.966,stone,finish.ashlar)
    m.box(4.387*s,3.449,.086,1.74,3.58,.315,clay,finish.brick)
    m.box(4.387*s,6.981,.086,1.819,.093,.391,edge)
  }
  m.box(0,3.258,.295,8.703,.871,.745,trim,0,0,true)
  m.box(0,4.102,.215,7.308,3.039,.659,stone,62)
  m.box(0,7.117,.215,7.449,.116,.717,0x937864)
  m.sign(0,5.555,.556,5.93,1.52,libraryTitle)
}
function perimeter(m,b){
  // Draw the flat portions up to their parapet with the original survey
  // corners. The gable faces and raised entrance cover their own spans.
  for(let i=0;i<b.p.length;i++){
    const [x,z]=b.p[i],[u,v]=b.p[(i+1)%b.p.length]
    const length=Math.hypot(u-x,v-z)
    m.place({x:(u+x)/2,z:(v+z)/2,angle:Math.atan2(z-v,u-x)})
    courses(m,0,-.045,0,length,6.361,clay,finish.brick,2.639)
    m.box(0,6.29,-.04,length+.059,.136,.143,edge)
    m.box(0,-.047,-.061,length,.591,.148,stone,finish.ashlar)
  }
  m.place(b)
  // Terminate each projection at the main deck, which already spans
  // the entire east side. Coplanar tar panels would compete at a distance.
  const rear=-11.741,front=12.943
  for(const [x,w,z0,z1] of [
    [-.006,42.493,rear,front],[-17.349,7.764,-14.909,rear],
    [-1.218,10.339,front,16.8895],[12.594,17.137,front,15.118],
    [.744,15.041,-13.425,rear]
  ])m.box(x,6.096,(z0+z1)/2,w,.142,z1-z0,edge,0,3)
  for(const [x,v,w] of [[-18.231,12.983,6.01],[18.731,15.153,4.879]]){
    m.box(x,3.01,v+.057,w-.028,2.602,.176,trim,62)
    m.box(x,3.004,v+.103,w,.281,.181,stone,finish.ashlar)
    m.box(x,5.533,v+.107,w,.154,.19,edge)
    panes(m,x,1.017,v+.096,1.935,1.631,1,bronze)
    for(const s of [-1,1])panes(m,x+s*.803,4.566,v+.193,.817,.561,1,bronze)
  }
}

const branch=parcel(169,{
  type:'civic',height:11.329,roofColor:roof,
  plan({tree,patch}){
    // The downtown mask carries the grass islands into the bays. Keep
    // the concrete below the existing stripes and clear of the brick path.
    const slab=points=>patch(points,-.027,0x999892,surface.stone)
    slab([[4.43,15.51],[4.43,21.94],[21.38,21.94],[21.38,15.51]])
    slab([[21.79,-11.1],[21.79,14.72],[26.85,14.72],[25.24,-11.1]])
    slab([[33.06,-1.24],[33.19,8.85],[35.32,8.85],[35.32,-1.24]])
    slab([[-9.06,27.59],[-10.16,40.66],[-5.56,40.66],[-4.43,27.59]])
    slab([[7.07,28.03],[6,42.02],[10.39,42.02],[11.52,28.03]])
    // Retain the tapered end bed and the two narrow planted dividers.
    const bed=points=>patch(points,.004,0x788849,surface.grass)
    bed([[16.76,17.57],[17.01,22.46],[17.57,22.41],[20.94,17.57]])
    bed([[-4.78,32.13],[-5.57,39.95],[-4.04,40.11],[-3.95,32.18]])
    bed([[11.13,30.69],[10.32,40.86],[11.34,40.98],[12.87,30.89]])
    // Continue the west walk to the circular paving over the raised lawn.
    slab([[-18,13.48],[-18,16.3],[-6.68,16.3],[-6.68,13.48]])
    patch([[-25.52,14.53],[-23.81,16.31],[-22.48,16.24],[-22.57,14.38]],.055,0xbeb7a5,surface.stone)

    // Two low ornamental trees inside the hedges flanking the brick walk.
    tree(-8.024,49.634,3.386,0,1.211)
    tree(-2.981,50.137,3.481,0,1.183)
  },
  collide(solid){
    for(const s of [-1,1]){
      solid(-1.289+4.263*s,17.258,.969,.943)
      solid(.631+3.72*s,-14.198,1.775,.618)
    }
  },
  draw(m,b,near){
    if(!near){
      perimeter(m,b)
      for(const [x,start,end] of wings)arm(m,b,x,end,end-start,0)
      // Each gable sheet extends past its end wall. Meet at the midpoint.
      const halfSpan=(cross[1][0]-cross[0][0])/2-overhang
      for(const [u,a] of cross)arm(m,b,u,-.397,halfSpan,a)
      // The north gables have the same three bays, opposite Snapp.
      for(const [x,z] of wings){
        m.place(shift(b,x,z,Math.PI))
        courses(m,0,.015,.026,9.432,6.428,clay,finish.brick,2.39)
        m.box(0,.014,.028,9.435,.828,.201,stone,finish.ashlar)
        tallWindows(m,.029)
      }
      front(m,b)
      back(m,b)
      lantern(m,b)
    }else{
      for(const s of [-1,1]){
        m.place(shift(b,.631+s*3.72,-14.198,Math.PI))
        for(const x of [-.73,.73])m.box(x,.084,0,.077,.871,.116,iron)
        for(let j=0;j<4;j++){
          m.box(0,.536,.241-j*.121,1.766,.067,.109,iron)
          m.box(0,.638+j*.106,-.195,1.766,.076,.057,iron)
        }
      }
    }
  }
})
export const library=[branch]
