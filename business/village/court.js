// Office court off Village Lane. Use the central building's frontage for the
// common paving, with the outer two rows following their respective wings.
import {shift,turn,white,iron,steel} from '../kit.js'
import {surface} from '../../pavement.js'
import {sculpture} from '../../sissyPatio.js'
import {reservedBay} from '../sanctuary.js'

const west=.034456,east=.03748
const lights=[[-34.38,20.58,1],[23.12,16.32,-1],[-5.44,29.48,-1]]
const markers=[-4.06,4.37]
const globe=[1.24,32.32],directory=[.76,31.23]
// Keep the west curb and the flared concrete apron on the same edge.
// The final points follow the oblique gutter of Village Lane.
const apron=[
  [[-25.42,28.86],[-17.86,28.86]],
  [[-25.18,29.66],[-18.14,29.66]],
  [[-24.84,36.47],[-17.8,36.47]],
  [[-24.91,37.45],[-17.66,37.45]],
  [[-25.05,38.15],[-17.36,38.04]],
  [[-25.37,39.02],[-16.81,38.64]],
  [[-26.08,40.29],[-16.09,39.33]]
]

// The slatted directory faces both approaches to the court. Reproduce the
// stepped white crown and inset dividers without identifying the occupants.
function sign(m,b,near){
  m.place(shift(b,...directory,turn))
  if(!near){
    m.box(0,.55,0,1.97,2.74,.14,0xaca695)
    m.box(0,3.29,0,1.82,.084,.144,white)
    m.box(0,3.374,0,1.41,.076,.146,white)
    for(const s of [-1,1]){
      m.box(s*1.019,-.04,0,.121,3.438,.172,white)
      m.box(s*1.019,3.398,0,.153,.05,.19,0xd1c5ad)
      m.box(0,.63,s*.077,1.9,2.56,.026,white)
    }
  }else{
    const {round}=sculpture(m,0,0)
    for(const s of [-1,1]){
      round(s*1.019,3.505,0,.076,.082,.076,0xcdaf82,7,4)
      for(let i=1;i<7;i++)
        m.box(0,.632+i*.365,s*.093,1.9,.022,.017,0x8e887d)
      for(const [i,w] of [1.07,1.48,.91,1.32,1.5,1.14,1.36].entries()){
        const y=.632+i*.365
        m.box(0,y+.196,s*.093,w,.058,.014,0x5e5b55)
        m.box(0,y+.112,s*.093,w*.59,.026,.014,0x91867c)
      }
    }
  }
}

function draw(m,b,near){
  sign(m,b,near)
  m.place(b)
  if(near){
    for(const x of markers){
      m.box(x,.01,29.44,.04,1.31,.049,steel)
      m.box(x,1.12,29.41,.245,.32,.041,white)
      m.box(x,1.14,29.382,.21,.028,.018,iron)
    }
    // Low returns flank both drives. The walk to the portico crosses
    // the end of the apron at grade, just beyond the last yellow bay.
    for(const edge of [
      [[-32.43,27.96],[-26.88,27.8],[-26.16,27.97],[-25.71,28.3],...apron.map(pair=>pair[0])],
      [[-5.36,29.08],[-16.31,29.08],[-17.12,29.13],[-17.63,29.34],...apron.slice(1).map(pair=>pair[1])],
      [[-5.36,29.08],[9.94,29.08],[10.5,29.23],[10.91,29.65],
        [11.09,30.22],[11.47,34.74],[11.34,35.49],[10.91,36.15],[9.97,37.04]],
      [[20.68,25.03],[19.73,25.26],[19.11,25.83],[18.79,26.79],
        [18.79,29.03],[18.56,30.12],[18.93,34.51],[19.26,35.35],[20.36,36.35]]
    ]){
      for(let i=1;i<edge.length;i++){
        const [x,z]=edge[i-1],[u,v]=edge[i]
        m.place(shift(b,(x+u)/2,(z+v)/2,Math.atan2(u-x,v-z)))
        m.box(0,-.035,0,.144,.126,Math.hypot(u-x,v-z)+.018,0xc5bba7)
      }
    }
    m.place(b)
    return
  }
  for(const [x,z,s] of lights){
    m.box(x,-.03,z,.16,6.58,.16,0x665d50)
    m.box(x+.51*s,6.43,z,1.026,.087,.11,0x665d50)
    m.box(x+1.18*s,6.36,z,.67,.178,.456,iron)
    m.box(x+1.18*s,6.324,z,.604,.04,.394,0xfff3cc,0,0,true)
  }
  const {rod,round}=sculpture(m,...globe)
  rod([0,0,0],[0,.53,0],.146,.098,iron,8)
  rod([0,.51,0],[0,2.93,0],.08,.061,iron,8)
  rod([0,2.89,0],[0,3.09,0],.083,.186,iron,8)
  round(0,3.28,0,.201,.254,.201,0xffedc6,9,6)
  round(0,3.55,0,.063,.058,.063,white,7,3)
}

function plan({area,walk,row,patch}){
  // Pale old concrete in the west and in front of the center office meets
  // the dark resurfaced east apron. Preserve both arms of the service loop.
  const slab=(x,z,w,d,a,h)=>area(x,z,w,d,a,0xb4ab9e,surface.stone,h)
  const blacktop=(x,z,w,d,a,h)=>area(x,z,w,d,a,0x635f5d,surface.old,h)
  blacktop(4.58,19.06,28.4,19.96,0,-.005)
  blacktop(17.45,11.94,8.14,26.17,east,-.004)
  blacktop(14.81,31.22,7.31,12.3,.085,-.002)
  slab(-15.72,19.05,20.14,19.91,0,-.004)
  slab(-26.71,15.24,12.31,25.64,west,-.003)
  for(let i=1;i<apron.length;i++){
    const [a,b]=apron[i-1],[c,d]=apron[i]
    patch([a,b,d,c],-.002,0xb4ab9e,surface.stone)
  }
  slab(-.94,13.12,29.15,8.03,0,-.001)

  // Complete the short walks beyond the porticoes. The path at the east
  // corner turns again to follow the bend toward Shawnee Circle.
  walk(-7.4825,9.27,14.965,1.15)
  walk(-15.54,4.635,1.15,10.42)
  walk(-14.73,0,.47,1.15)
  walk(-33.61,8.98,1.16,13.23,west)
  walk(21.79,5.36,1.18,13.16,east)

  const yellow=0xe2bf6b
  function bays(x,z,n,a,cars,pitch){
    row(x,z,n,a,cars,pitch)
    for(let i=0;i<=n;i++){
      const t=(i-n*.5)*pitch
      area(x+t*Math.cos(a),z-t*Math.sin(a),.114,5.28,a,yellow,surface.paint,.011)
    }
  }
  // The seven surveyed stalls to the left of the green door already have
  // vehicle positions. Only refresh their paint over the new concrete.
  row(-1.48,12.22,10,0,[7,8,9],2.95)
  row(-30.08,14.7,7,west-turn,[0,2,4,5],2.92)
  bays(-.92,26.36,7,0,[1,2,3,5],2.91)
  bays(19.16,20.37,3,east-turn,[1,2],2.95)
  // Keep the first bay and its striped aisle beside the east walk open.
  reservedBay(area,19.05,17.42,1)
  for(let i=0;i<5;i++)area(17.86+i*.85,15.12-i*.032,1.62,.1,east-turn+.43,yellow,surface.paint,.011)
  area(19.02,14.27,5.32,.11,east,yellow,surface.paint,.011)
}

function collide(solid,post){
  solid(...directory,2.17,.2,turn)
  post(...globe,.146)
  for(const [x,z] of lights)post(x,z,.114)
  for(const x of markers)post(x,29.44,.05)
}

export const court={draw,collide,plan}
