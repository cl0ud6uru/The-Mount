import {shift,turn,panel,panes,gable,concrete,steel,iron} from './kit.js'
import {finish} from './village/finishes.js'
import {sculpture} from '../sissyPatio.js'
import {surface} from '../pavement.js'

// The narrow gable faces East Street. The unmarked lot runs along the
// opposite side from the condenser. Keep the short stoop inside the apron.
const siding=0xc6cbd1,trim=0xeeeae2,navy=0x273958,foundation=0xb9b0a0
const center=-.18,half=2.74,end=6.28,entry=.92
const step=[entry,6.479,2.19,.37],pad=[3.28,1.43,1.04,1.05]

function doubleDoors(m,near){
  if(!near){
    m.box(entry,.218,6.315,1.96,2.322,.106,trim)
    m.box(entry,.249,6.37,1.895,2.255,.049,0x39414c)
    for(const side of [-1,1]){
      const x=entry+side*.457
      m.box(x,.281,6.401,.889,2.128,.04,navy)
      m.box(x,1.28,6.429,.615,1.018,.033,trim)
      panel(m,x,1.321,6.45,.537,.936,finish.blinds,0xb3bdc1)
    }
    m.box(entry,.266,6.416,.031,2.17,.035,trim)
    m.box(entry,.246,6.424,1.89,.04,.11,0xc5bfb3)
    m.box(step[0],-.024,step[1],step[2],.244,step[3],0x796657,72,72)
  }else{
    for(const side of [-1,1]){
      const x=entry+side*.457
      for(const y of [.444,.831]){
        panel(m,x,y,6.426,.66,.316,0,0x1b2c46)
        panel(m,x,y+.027,6.432,.606,.267,finish.panel,0x314465)
      }
    }
    m.box(entry-.09,1.146,6.447,.049,.101,.06,steel)
    m.box(entry-.146,1.188,6.486,.153,.024,.037,0xcdcbc2)
    for(let i=-1;i<=1;i++)
      m.box(entry,.218,step[1]+i*.124,2.206,.036,.119,i?0x9f907f:0x978877,0,72)
    m.box(-.703,.957,6.322,.105,.155,.066,0x8d8b78)
    m.box(-.703,1.04,6.355,.129,.012,.087,0xb5b397)
  }
}

function serviceSide(m,b,near){
  const [x,z,w,d]=pad
  if(!near){
    m.box(x,-.045,z,w,.097,d,0xc3bba8,concrete)
    m.box(x,.05,z,.793,.692,.8,iron,5,6)
    m.box(x,.735,z,.831,.055,.839,steel,0,6)
    m.place(shift(b,center+half,-2.24,turn))
    m.box(0,.387,.027,1.038,2.078,.083,trim)
    panel(m,0,.406,.078,.886,1.96,0,0xd5d6ce)
    m.box(-.346,1.319,.113,.052,.079,.084,iron)
    m.place(b)
    return
  }
  // Utility lead bends out to the compressor, clear of the side door.
  const {rod}=sculpture(m,0,0)
  m.box(2.621,1.024,1.383,.109,.364,.264,0x989189,5)
  m.box(2.609,1.38,1.358,.039,1.207,.049,iron)
  rod([2.64,1.071,1.44],[2.741,.278,1.656],.029,.029,iron,5)
  rod([2.741,.278,1.656],[2.93,.269,1.633],.029,.029,iron,5)
  for(const s of [-1,1])for(const offset of [-.25,0,.25])
    m.box(x+offset,.101,z+s*.402,.021,.625,.022,0x565755)
}

function trimWork(m){
  const {rod}=sculpture(m,0,0)
  for(const side of [-1,1]){
    const corner=center+side*half,pipe=corner-side*.158,gutter=center+side*3.01
    for(const z of [-end,end])m.box(corner,.674,z,.082,1.893,.083,trim)
    m.box(gutter,2.454,0,.121,.129,12.85,0xd8d8ce)
    m.box(pipe,.21,6.366,.091,2.013,.094,trim)
    rod([pipe,2.193,6.361],[gutter,2.41,6.354],.069,.069,trim,4)
    m.box(gutter,2.38,6.351,.094,.128,.098,trim)
    m.box(pipe,.156,6.401,.097,.094,.126,0xe4decf)
  }
  m.box(2.402,.001,6.641,.293,.038,.633,0x40594c)
  for(const x of [2.264,2.54])m.box(x,.034,6.641,.022,.043,.63,0x536958)
  for(const z of [-1.88,1.28]){
    m.box(.347,3.819,z,.286,.249,.393,0x4d4b4a)
    m.box(.347,4.066,z,.34,.047,.424,0x656665)
  }
}

export const bend08={
  x:378.88,z:302.31,angle:-2.08407,open:true,
  draw(m,b,near){
    m.place(b)
    if(!near){
      m.box(center,-.059,0,5.445,.752,12.502,foundation,concrete)
      m.box(center,.683,0,2*half,1.986,2*end,siding,finish.siding)
      panel(m,center,.057,end+.011,4.828,2.475,finish.siding,siding)
      gable(m,center,0,6.03,12.96,2.498,1.596,0x555760,siding,trim,finish.siding,finish.shingle)
      m.place(shift(b,center-half,0,-turn))
      panes(m,-4.656,.031,.032,1.069,2.192,1,trim,1,81)
      panes(m,-1.041,.738,.037,3.956,1.559,4,trim,2,71)
      m.place(b)
    }else trimWork(m)
    doubleDoors(m,near)
    serviceSide(m,b,near)
  },
  collide(solid){
    solid(center,0,2*half,2*end)
    solid(...step)
    solid(...pad)
  },
  plan({patch}){
    // East Street runs obliquely past both corners. Terminate the flush
    // apron at that edge and leave the open side unstriped.
    const edge=x=>[x,7.6666+.08689*x]
    patch([[-16.87,-6.16],[-2.894,-6.16],edge(-2.894),edge(-17.33)],-.01,0x817d78,surface.old)
    patch([[-2.894,6.242],[2.505,6.242],edge(2.505),edge(-2.894)],-.008,0x585659,surface.old)
    patch([[2.505,5.96],[11.71,6.811],edge(11.71),edge(2.505)],-.009,0x79864e,surface.grass)
  }
}
