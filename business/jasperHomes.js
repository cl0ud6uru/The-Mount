import {shift,turn,gable,panel,glass,concrete,metal} from './kit.js'
import {finish} from './village/finishes.js'
import {surface} from '../pavement.js'

// Surveyed Jasper Court footprints and the KyFromAbove Phase 3 rooflines.
// The wall finishes, window pattern and doors are estimates.
const linen=0xeee8da,green=0x3d544d,clay=0xac7254,ash=0xc8c8ba
const ranch=[0,0,17.12,12.67]
const front=[0,7.82,15.9,10.12],wing=[4.11,-3.81,7.68,13.14]
const shed=[9.49,-15.96,18.94,11.16]
const eastEntry=[6.17,6.335],westEntry=[.33,12.88]

function walls(m,[x,z,w,d],top,color,skin){
  m.box(x,-.052,z,w,.416,d,0xa49d8f,concrete)
  for(const s of [-1,1])for(const side of [true,false]){
    const span=side?d:w,count=Math.ceil(span/4.4)
    const at=(i,y)=>side?[x+s*w/2,y,z-s*span*(i/count-.5)]:[x+s*span*(i/count-.5),y,z+s*d/2]
    for(let i=0;i<count;i++)m.face(at(i,.364),at(i+1,.364),at(i+1,top),at(i,top),skin,color)
  }
}

function ridge(m,b,[x,z,w,d],height,rise,roof,face,cover=finish.shingle){
  m.place(shift(b,x,z,turn))
  gable(m,0,0,d+.52,w+.59,height,rise,roof,face,linen,finish.gable,cover)
  m.place(b)
}

// Individual rails and panes share each house's existing atlas and batch.
function windowBay(m,x,z,w,h=1.36,pair=false){
  const y=2.54-h
  m.box(x,y,z+.041,w,h,.102,linen)
  const count=pair?2:1,span=(w-.052)/count
  for(let i=0;i<count;i++)
    panel(m,x+(i-(count-1)/2)*span,y+.063,z+.098,span-.069,h-.128,glass,0xadafb0)
  panel(m,x,y+h*.49,z+.104,w-.092,.052,0,linen)
  m.box(x,y-.041,z+.057,w+.11,.078,.193,0xcec6b3)
}

function entrance(m,[x,z],color,near){
  if(!near){
    m.box(x,.34,z+.026,1.185,2.294,.117,linen)
    panel(m,x,.37,z+.092,1.035,2.184,finish.door,color)
    for(let i=0;i<2;i++)m.box(x,-.033,z+.319+i*.53,1.99,.383-i*.171,i?.42:.638,0xbbb3a5,concrete,concrete)
    return
  }
  m.box(x+.393,1.36,z+.123,.071,.157,.061,0xb69658)
  m.box(x-.798,2.01,z+.062,.157,.271,.147,0x383833)
  panel(m,x-.798,2.063,z+.141,.112,.151,0,0xffe4ad)
  m.box(x,.352,z+.095,1.113,.027,.182,0x786959)
  if(!m.winterFace)return
  // The wreath expires with the game-wide Christmas switch.
  const leaf=(i,r)=>[x+r*Math.cos(i*Math.PI/6),1.94+r*Math.sin(i*Math.PI/6),z+.104]
  for(let i=0;i<12;i++)m.winterFace(leaf(i,.137),leaf(i,.226),leaf(i+1,.226),leaf(i+1,.137),0,i%2?0x235635:0x396947)
  for(const s of [-1,1])m.winterFace([x,1.765,z+.114],[x+.107*s,1.765-.082*s,z+.114],
    [x+.107*s,1.765+.082*s,z+.114],null,0,0xa92629)
}

function spout(m,x,z,h){
  m.box(x,.16,z,.087,h-.16,.11,linen)
  m.box(x,.106,z+.083,.09,.097,.247,linen)
}

function ranchDraw(m,b,near){
  m.place(b)
  if(!near){
    walls(m,ranch,3.215,clay,finish.brick)
    ridge(m,b,ranch,3.1,2.43,0x6d6058,ash)
    m.box(6.17,2.821,6.701,2.54,.129,1.043,linen,0,metal,true)
  }else{
    windowBay(m,-6.72,6.335,1.46)
    windowBay(m,-3.09,6.335,1.55)
    windowBay(m,1.66,6.335,3.05,1.59,true)
    for(const x of [-8.3,8.3])spout(m,x,6.394,3.08)
    for(const x of [5.27,7.07]){
      m.box(x,.35,7.029,.092,2.471,.092,linen)
      m.box(x,.352,7.029,.16,.178,.16,0xd8d2c5)
    }
    for(const x of [-6.96,-3.02,-1.84,3.69,5.71]){
      m.box(x,5.074,-.89,.147,.456,.17,0x5e5752)
      m.box(x,5.53,-.89,.212,.051,.215,0x878078)
    }
    for(const side of [-1,1]){
      m.place(shift(b,side*8.56,0,side*turn))
      for(const x of [-2.9,2.55])windowBay(m,x,0,1.14,1.18)
      panel(m,0,3.71,.151,.653,.521,finish.blinds,linen)
    }
    m.place(shift(b,0,-6.335,Math.PI))
    for(const x of [-5.93,-.77,4.66])windowBay(m,x,0,1.44)
    m.place(b)
  }
  entrance(m,eastEntry,green,near)
}

// The pale roof at the end of the drive abuts the rear wing. Only the
// closed bay faces that clear the wing are exposed toward the court.
function outbuilding(m,b,near){
  const z=-10.38
  if(!near){
    walls(m,shed,3.61,0xd8d7cb,metal)
    ridge(m,b,shed,3.53,1.42,0xe0e2e1,0xd0d1cc,metal)
  }
  for(const x of [11.03,15.95]){
    if(!near){
      m.box(x,.018,z+.012,4.14,2.91,.102,0x736e65)
      panel(m,x,.068,z+.071,3.94,2.765,0,0xedece1)
    }else{
      for(let i=1;i<6;i++)panel(m,x,.04+i*.468,z+.08,3.94,.031,0,0xbab6a8)
      m.box(x,.491,z+.105,.244,.046,.071,0x545350)
      m.box(x,3.125,z+.09,.293,.116,.188,0x646361)
    }
  }
}

function ellDraw(m,b,near){
  m.place(b)
  if(!near){
    walls(m,front,3.145,ash,finish.siding)
    walls(m,wing,3.145,ash,finish.siding)
    ridge(m,b,front,3.02,2.095,0x908d88,ash)
    // The lower ridge ends in the back slope of the street-facing roof.
    gable(m,4.11,-1.885,8.12,17.34,3.035,1.624,0x908d88,ash,linen,finish.gable,finish.shingle)
  }else{
    for(const x of [-5.61,-2.44,5.96])windowBay(m,x,12.88,1.28,1.45)
    windowBay(m,3.27,12.88,1.87,1.44,true)
    for(const x of [-7.69,7.69])spout(m,x,12.942,3.03)
    m.place(shift(b,-7.95,7.82,-turn))
    for(const x of [-2.38,2.31])windowBay(m,x,0,1.34)
    m.place(shift(b,7.95,0,turn))
    for(const x of [-10.1,-4.73,.21,5.99])windowBay(m,x,0,1.27)
    m.place(shift(b,.27,-3.81,-turn))
    for(const x of [-3.15,2.62])windowBay(m,x,0,1.31)
    m.place(shift(b,-3.84,2.76,Math.PI))
    windowBay(m,0,0,2.35,1.36,true)
    m.place(b)
    for(const x of [-4.12,5.57])m.box(x,4.47,6.3,.174,.48,.174,0x55504c)
  }
  entrance(m,westEntry,0x6e3931,near)
  outbuilding(m,b,near)
}

function doorColliders(solid,[x,z]){
  solid(x,z+.529,1.99,1.059)
}

export const jasperHomes=[
  {x:224.02,z:-70.87,angle:-.35172,open:true,draw:ranchDraw,
    collide(solid){
      solid(...ranch)
      doorColliders(solid,eastEntry)
    },
    plan({patch,area}){
      // Keep the taper inside the western edge of the next driveway.
      patch([[8.59,-5.78],[10.02,-5.78],[11.09,5.88],[8.59,5.88]],.004,0xbbb4a7,surface.stone)
      patch([[8.59,5.88],[11.09,5.88],[11.7,17.81],[8.77,17.82]],.004,0xbbb4a7,surface.stone)
      patch([[8.77,17.82],[11.7,17.81],[12.09,20.34],[8.09,20.48]],.004,0xbbb4a7,surface.stone)
      area(7.22,7.95,3.53,1.16,0,0xc3b9a7,surface.stone,.013)
      for(const z of [6.43,10.24,14.1,17.76])
        area(9.84+(z-6.4)*.035,z,2.49+(z-6.4)*.026,.021,0,0x898173,surface.stone,.008)
    }},
  {x:195.59,z:-90.92,angle:-.28737,open:true,draw:ellDraw,
    collide(solid){
      for(const part of [front,wing,shed])solid(...part)
      doorColliders(solid,westEntry)
    },
    plan({patch,area}){
      const car=(a,b,c,d)=>patch([a,b,c,d],.002,0xa39c8f,surface.old)
      car([7.97,-10.42],[18.88,-10.42],[17.16,1.05],[9.76,1.05])
      car([9.76,1.05],[17.16,1.05],[15.53,7.04],[11.55,7.04])
      car([11.55,7.04],[15.53,7.04],[13.97,25.69],[10.13,25.69])
      car([10.13,25.69],[13.97,25.69],[14.8,30.65],[8.65,30.35])
      area(.33,14.886,1.26,1.926,0,0xbfb4a0,surface.stone,.013)
      patch([[.96,15.849],[.96,14.589],[11.69,14.589],[11.57,15.849]],.013,0xbfb4a0,surface.stone)
    }}
]
