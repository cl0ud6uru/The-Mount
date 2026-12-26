// Jasper's west end. Two sliding doors open onto the smaller garden walks.
// The newer metal shelter stands beyond the short covered bay beside the house.
import {concrete,gable,iron,metal,panel,shift,steel,turn,white} from './kit.js'
import {finish} from './village/finishes.js'
import {plantBeds} from './village/landscape.js'
import {sculpture} from '../sissyPatio.js'
import {surface} from '../pavement.js'
import {masonry,ridge} from './jasperMasonry.js'

const clay=0xe6dac5,roof=0x625f63,base=0xc7bdac,dark=0x29272c
const front=7.04,back=-7.09,left=-11.61,right=7.52
const canopy=[15.17,17.98,-1.168],pole=[4.77,27.76],circle=[-8.83,28.27,8.78]
export const courtSupport=b=>shift(b,...pole)
const beds=[
  [-11.974,6.61,.32,.71],[-10.94,8.901,.36,.31],[-8.159,7.638,.36,.29],
  [-6.834,7.599,.253,.297],[-5.28,7.62,.289,.31],[-3.91,7.61,.28,.32],
  [-2.66,7.641,.53,.785],[-1.44,7.685,.376,.432],[-.31,7.62,.283,.403],
  [.61,7.588,.286,.334],[1.457,7.61,.3,.44],[2.32,7.696,.391,.332],
  [6.931,7.62,.33,.427]
]
const uprights=[[-3.39,-2.89],[-3.39,0],[-3.39,2.89],[3.39,-2.89],[3.39,0],[3.39,2.89]]
const supports=[[11.59,-4.25],[11.59,1.265],[11.59,6.851]]
// The timber screens are visible behind the parking court and the shelter.
// Model the visible runs and leave the rest of the lot boundary open.
const screens=[[-15.82,-12.38,13.85,.129,0],[22.34,20.33,18.36,.129,-turn]]

function shutter(m,x,h,near){
  // Three narrow, open-backed black boards with two horizontal braces.
  if(!near){
    for(const u of [-.151,0,.151])m.box(x+u,2.418-h,front+.064,.074,h,.048,dark)
    return
  }
  for(const y of [2.207,2.645-h])m.box(x,y,front+.101,.49,.088,.048,dark)
}
function slider(m,x,mirror,near){
  for(const side of [-1,1])shutter(m,x+side*1.229,2.26,near)
  if(!near){
    m.box(x,.079,front+.045,1.998,2.336,.11,white)
    for(const s of [-1,1])panel(m,x+s*.46,.161,front+.106,.873,2.163,81,0xb9cace)
    m.box(x,.153,front+.123,.051,2.193,.08,white)
    return
  }
  const a=mirror?1:-1
  panel(m,x+a*.462,.167,front+.116,.86,2.134,finish.blinds,0xceccc0)
  for(let i=-3;i<=3;i++)panel(m,x+a*.462+i*.117,.166,front+.121,.013,2.14,0,0xafa99e)
  m.box(x-a*.121,1.007,front+.134,.036,.235,.04,0x726e63)
  m.box(x,.019,front+.171,2.09,.115,.381,base,concrete)
  m.box(x,.021,front+.616,.834,.016,.449,0x795745)
}
function windowBox(m,x,near){
  for(const side of [-1,1])shutter(m,x+side*.728,1.206,near)
  if(!near){
    m.box(x,1.252,front+.034,1.021,1.149,.113,white)
    panel(m,x,1.331,front+.094,.889,1.019,81,0xbec8c3)
    m.box(x,1.859,front+.121,.926,.044,.04,white)
    m.box(x,1.073,front+.181,.936,.19,.308,dark)
    return
  }
  panel(m,x,1.916,front+.11,.885,.416,finish.blinds,0xbbb9a8)
  m.box(x,1.219,front+.187,.986,.062,.367,iron)
  const {round}=sculpture(m,x,front)
  for(let i=-2;i<=2;i++){
    round(i*.176,1.307,.246,.146,.087,.158,i%2?0x597735:0x466339,5,3)
    round(i*.176,1.36+.043*(i%2),.346,.076,.071,.083,i%2?0xf4c879:0xfcf2df,4,3)
  }
}
function shelter(m,b,near){
  // Open bays under the shared eave and at the end of the second drive.
  if(!near){
    ridge(m,9.648,1.257,4.116,11.744,2.614,1.757,roof,clay)
    m.box(11.59,2.446,1.265,.171,.191,11.59,white,0,0,true)
    for(const [x,z] of supports)m.box(x,.002,z,.155,2.51,.155,white)
  }
  m.place(shift(b,...canopy))
  if(!near){
    gable(m,0,0,7.36,6.38,2.373,.705,0xc2c7c9,0xe6e7e4,white,finish.siding,metal)
    for(const s of [-1,1])m.box(3.398*s,2.246,0,.152,.151,6.081,white,0,0,true)
    for(const [x,z] of uprights)m.box(x,-.016,z,.141,2.31,.148,0xe3e3de)
  }else{
    const {rod}=sculpture(m,0,0)
    for(const [x,z] of uprights){
      const s=Math.sign(x)
      m.box(x,.003,z,.231,.080,.226,steel)
      rod([x,1.917,z],[x-.534*s,2.389,z],.044,.044,white,4)
    }
    for(const z of [-2.88,0,2.88])m.box(0,2.279,z,6.741,.083,.104,0xd2d1cc,0,0,true)
    for(let i=0;i<4;i++)m.box(0,2.466+i*.131,3.042,5.98-i*1.253,.012,.024,0xb7bcb9)
  }
  m.place(b)
}
function terminal(m,near){
  const [x,z]=pole,{rod,round}=sculpture(m,x,z)
  if(!near){
    rod([0,-.048,0],[0,13.48,0],.17,.113,0x8c755e,8)
    rod([0,9.491,0],[-.793,10.023,1.354],.049,.038,steel)
    round(-.81,10.019,1.385,.248,.115,.198,0xa5a49e,7,4)
    return
  }
  for(const y of [1.253,7.531,9.522,11.143]){
    const r=.187-y*.0041
    rod([0,y,0],[0,y+.047,0],r,r,0x514735,8)
  }
  rod([.266,10.914,.027],[.266,11.721,.027],.202,.212,0xa2a9a9,8)
  rod([.266,11.688,.027],[.266,11.792,.027],.237,.236,0x80898c,8)
  rod([-.33,12.331,0],[.33,12.331,0],.038,.038,steel)
  m.box(x-.134,1.102,z+.074,.021,8.462,.025,0x534637)
  round(-.81,9.954,1.385,.18,.083,.136,0xeee7cb,6,3)
}
function screensAtBack(m,b,near){
  for(const [x,z,w,,a] of screens){
    m.place(shift(b,x,z,a))
    if(!near){
      m.box(0,-.035,0,w,1.785,.076,a?0x8b7865:0xbc9368,72)
      continue
    }
    const bays=Math.ceil(w/2.53)
    for(let i=0;i<=bays;i++)
      m.box((i/bays-.5)*w,-.026,.064,.105,1.852,.099,a?0x705d4b:0x97744f)
    for(const y of [.33,1.396])
      m.box(0,y,.05,w,.108,.042,a?0x796553:0xa57d53)
    // Narrow seams break up the broad fence without individual planks.
    for(let i=1;i<bays*12;i++){
      if(i%12)panel(m,(i/(bays*12)-.5)*w,.004,.041,.017,1.737,0,a?0x655645:0x825e3e)
    }
  }
  m.place(b)
}
function grounds(m,b){
  for(const x of [-11.489,7.361]){
    m.box(x,.099,front+.083,.092,2.54,.102,white)
    m.box(x,.061,front+.207,.111,.111,.328,0xb7b8b0)
  }
  const {round,rod}=sculpture(m,0,0)
  for(const [x,z] of [[-10.899,8.18],[6.251,7.863]]){
    rod([x,.032,z],[x,.391,z],.132,.231,0x914e3e,7)
    round(x,.501,z,.27,.225,.272,0x7b924b,6,4)
  }
  // Small ornamental by the sliding door and the side utility equipment.
  rod([-11.399,.02,8.343],[-11.329,1.143,8.362],.055,.042,0x73533c)
  for(let i=-1;i<=1;i++)
    round(-11.328+i*.314,1.189-.125*Math.abs(i),8.338+i*.129,.419,.216,.36,i?0x615635:0x726142,6,4)
  m.place(shift(b,left,0,-turn))
  for(const x of [-4.36,-1.238]){
    m.box(x,.186,.081,.289,1.129,.123,0x97918a)
    m.box(x,1.319,.078,.043,1.401,.067,steel)
    m.box(x,1.242,.141,.301,.311,.175,0x9da4a1)
  }
  m.place(b)
  plantBeds(m,b,{x:b.x,shrubs:beds})
}
function yard({area,patch,walk}){
  const tar=0x474549,asphalt=p=>patch(p,-.009,tar,surface.road)
  // Split the shallow fan into convex patches for the shared street mesh.
  const [x,z,r]=circle
  const at=i=>[x+r*Math.cos(i*Math.PI/16),z+r*Math.sin(i*Math.PI/16)]
  for(let i=0;i<32;i+=2)patch([[x,z],at(i),at(i+1),at(i+2)],-.004,0x89857c,surface.old)
  // Keep the grass strip alongside the separate concrete garage drive.
  const sides=[[-20.97,-11.687,-4.52],[-18.751,-11.687,7.19],
    [-17.934,-11.351,11.82],[-17.041,-10.797,16.29],[-15.683,-9.93,23.46]]
  for(let i=1;i<sides.length;i++){
    const [a,b,v]=sides[i-1],[c,d,V]=sides[i]
    asphalt([[a,v],[b,v],[d,V],[c,V]])
  }
  for(const v of [1.522,4.629]){
    const x=-19.54+.191*v
    area(x,v,1.196,.107,.182,0xbcb9ae,surface.paint,.002)
  }
  // Side bay, independent metal shelter and their flared access.
  area(9.724,3.579,4.402,16.363,0,tar,surface.road,-.009)
  asphalt([[7.523,11.761],[11.925,11.761],[10.93,15.95],[5.852,18.117]])
  asphalt([[16.64,13.52],[19.41,20.01],[13.7,22.44],[10.93,15.95]])
  asphalt([[10.93,15.95],[13.7,22.44],[7.821,23.846],[5.852,18.117]])
  asphalt([[5.852,18.117],[7.821,23.846],[-2.609,28.093],[-4.786,21.595]])
  walk(-10.667,7.769,2.792,1.374)
  walk(5.544,8.412,4.168,2.773)
  area(-10.667,7.769,2.771,1.35,0,0xaf8b6e,surface.brick,.021)
  area(5.544,8.412,4.149,2.751,0,0xaf8b6e,surface.brick,.021)
  area(-3.04,7.681,10.72,1.218,0,0x664c3c,surface.old,.017)
}

export const jasperCourt={
  x:164.72,z:-42.46,angle:2.62823,open:true,
  draw(m,b,near){
    m.place(b)
    if(!near){
      masonry(m,b,(left+right)/2,(front+back)/2,right-left,front-back,.147,2.739,clay,base)
      ridge(m,(left+right)/2,(front+back)/2,right-left,front-back,2.71,2.109,roof,clay)
      m.place(shift(b,0,back,Math.PI))
      for(const x of [-5.45,-1.912,1.078,4.387,7.683,10.144]){
        m.box(x,.951,.027,1.153,1.432,.09,white)
        panel(m,x,1.028,.077,1.016,1.279,81)
      }
      m.place(b)
    }
    slider(m,-9.772,false,near)
    slider(m,4.736,true,near)
    for(const x of [-6.51,-3.855,.132])windowBox(m,x,near)
    shelter(m,b,near)
    terminal(m,near)
    screensAtBack(m,b,near)
    if(near)grounds(m,b)
  },
  collide(solid,post){
    solid((left+right)/2,(front+back)/2,right-left,front-back)
    for(const [x,z] of supports)solid(x,z,.16,.16)
    for(const [x,z] of uprights){
      const p=shift({x:canopy[0],z:canopy[1],angle:canopy[2]},x,z)
      solid(p.x,p.z,.185,.185,p.angle)
    }
    post(...pole,.169)
    for(const run of screens)solid(...run)
    post(-11.39,8.343,.194)
    for(const [x,z,r,h] of beds)if(h>.61)post(x,z,r*.758)
  },
  plan:yard
}
