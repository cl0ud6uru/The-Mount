// The Jasper Court turnaround. The porch is open beneath its own gable.
import {shift,turn,concrete,panel,shrub} from './kit.js'
import {finish} from './village/finishes.js'
import {structure,gable} from './village/roofs.js'
import {surface} from '../pavement.js'
import {sculpture} from '../sissyPatio.js'

const trim=0xeeeae1,roof=0x585659,shutter=0x444751,blue=0x567079,iron=0x3f3834
const block=[0,-.91,18.84,8.38,2.557,1.31,'side']
const porch=-2.19,entry=-2.43,posts=[-4.13,-.25],sideDoor=.15
const flowering=[9.79,13.58,.653]
const house={
  blocks:[block],skin:'brick',blend:true,wall:'#a3644b',edge:trim,cover:roof,
  porches:[[porch,3.28,4.24,1.76,.352,2.54,.77,'gable']]
}
const frontWindows=[-7.37,-5.52,-.62,2.02,4.61,7.66]

function windows(m,b,near){
  function sash(x,z,y=.746,h=1.581,w=.943){
    if(!near){
      m.box(x,y,z+.021,w,h,.102,trim)
      panel(m,x,y+.058,z+.076,w-.117,h-.121,87)
    }else{
      panel(m,x,y+h*.5,z+.083,w-.069,.05,0,trim)
      m.box(x,y-.038,z+.053,w+.084,.067,.157,trim)
    }
  }
  for(const x of frontWindows)sash(x,3.28)
  // Two smaller high windows face the entrance to Jasper Court.
  m.place(shift(b,-9.42,0,-turn))
  for(const x of [-1.99,.67])sash(x,0,1.31,.985,1.139)
  m.place(shift(b,0,-5.1,Math.PI))
  for(const x of [-6.93,-2.1,2.53,6.84])sash(x,0,.973,1.264,1.053)
  m.place(b)
}

function stormDoor(m,x,z,y,color){
  m.box(x,y,z+.041,1.044,2.116,.139,trim)
  panel(m,x,y+.076,z+.116,.857,1.949,finish.door,color)
  m.box(x,y+.096,z+.132,.901,.418,.036,trim)
  m.box(x,y+1.116,z+.134,.912,.039,.033,trim)
  m.box(x+.394,y+.897,z+.163,.036,.164,.067,iron)
  m.box(x,y-.02,z+.093,1.088,.047,.216,0xb7b4a9)
}

function shell(m,b){
  structure(m,b,house)
  // Foundation, chimney and the painted returns beneath the eaves.
  m.box(0,-.058,-.91,18.863,.309,8.401,0xaea08b,concrete)
  m.box(2.52,3.194,.39,.772,1.034,.598,0x8e523e,finish.brick)
  m.box(2.52,4.224,.39,.858,.098,.691,0xb49986,concrete,concrete,true)
  m.box(2.52,4.317,.39,.488,.091,.358,0x594641)
  for(const z of [-5.314,3.494])m.box(0,2.525,z,19.35,.132,.128,trim)

  // Extend the ridge into the main roof so there is no exposed rear pediment.
  m.place(shift(b,porch,2.643))
  gable(m,4.238,4.87,2.534,.77,roof,'siding',trim,trim,.171)
  m.place(b)
  m.box(porch,2.483,4.192,4.254,.063,1.811,trim,0,0,true)
  m.box(porch,-.033,4.151,4.222,.334,1.766,0x536166,concrete)
  m.box(porch,.297,4.158,4.273,.055,1.805,blue,0,concrete)
  m.box(entry,-.01,5.237,1.91,.194,.378,0x9f9889,concrete,concrete)
  for(const x of posts)m.box(x,.35,4.819,.184,2.14,.186,trim)
  stormDoor(m,entry,3.28,.352,0x6f3b31)
  m.place(shift(b,9.42,sideDoor,turn))
  stormDoor(m,0,0,.078,0x854236)
  m.place(b)
}

function trimWork(m,b){
  for(const x of frontWindows)for(const s of [-1,1])
    m.box(x+s*.662,.728,3.311,.348,1.623,.084,shutter,finish.shutter)
  for(const x of posts){
    m.box(x,.352,4.819,.295,.084,.292,trim)
    m.box(x,2.382,4.819,.269,.104,.27,trim)
  }
  // One short seat is tucked against the wall behind the right porch post.
  for(const x of [-1.029,-.531]){
    m.box(x,.35,3.499,.043,.889,.048,iron)
    m.box(x,.35,3.914,.041,.416,.043,iron)
  }
  for(const y of [1.047,1.147])m.box(-.78,y,3.523,.537,.081,.043,0x664f3c)
  m.box(-.78,.759,3.71,.567,.052,.484,0x795c42,0,0,true)
  m.box(entry,.351,3.749,.779,.012,.443,0x5b4c41)
  for(const s of [-1,1]){
    const x=s*9.37
    m.box(x,.112,3.399,.076,2.452,.086,trim)
    m.box(x,.067,3.479,.088,.101,.242,trim)
  }
  // Conduit and meter between the high windows on the east end.
  m.place(shift(b,-9.42,-.418,-turn))
  m.box(0,.153,.045,.055,3.469,.056,iron)
  m.box(0,1.004,.089,.22,.316,.133,0x737776)
  m.box(0,1.097,.172,.143,.136,.054,0xb6bfbf)
  m.place(shift(b,9.42,sideDoor,turn))
  for(const u of [1.22,1.48,1.74,2])m.box(u,.039,.106,.026,.638,.029,iron)
  for(const y of [.182,.441,.624])m.box(1.61,y,.111,.821,.026,.035,iron)
  m.box(-.738,.028,.292,.305,.313,.311,0xa36d42)
  m.box(-.738,.318,.292,.348,.066,.353,0xc48551)
  m.place(b)
}

function beds(m){
  for(const [x,z,r,h] of [
    [-8.87,3.971,.629,.752],[-7.238,4.1,.877,1.591],[-4.942,4.024,.568,.945],
    [3.232,3.968,.477,.605],[5.24,3.901,.491,.469],[6.171,4.031,.622,.586],
    [-10.017,-2.07,.55,.546],[-9.967,-.588,.42,.852]
  ])shrub(m,x,z,r,h)
  sculpture(m,-10.072,-3.875).round(0,.676,0,.689,.737,.642,0x624341,7,4)
  for(const [x,z,r,h] of [[2.128,4.004,1.077,1.49],[8.318,4.031,1.016,1.568]]){
    m.box(x,.008,z,.131,1.359,.135,0x63503c)
    shrub(m,x,z,r,h,.85)
  }
  // The low flowering shrub stands beside the drive, back from the mailbox.
  const [x,z]=flowering
  shrub(m,x,z,.924,1.793)
  const {round}=sculpture(m,x,z)
  for(let i=0;i<14;i++){
    const a=i*2.4,r=i<8?.88-i*.012:.749-.066*(i-8)
    const y=1.128+i*.052
    round(r*Math.sin(a),y,r*Math.cos(a),.125,.094,.117,
      (u,v)=>v===0?0x90555b:(u+i)%3?0xd48288:0xf1a9aa,5,3)
  }
}

export const jasperGable={
  x:203.26,z:-32.92,angle:2.84989,open:true,
  draw(m,b,near){
    m.place(b)
    windows(m,b,near)
    if(!near)return shell(m,b)
    trimWork(m,b)
    beds(m)
  },
  plan({area}){
    // The entry walk turns across the lawn and meets the detached garage
    // drive. A separate pad links the drive to the side door.
    const path=(x,z,w,d)=>area(x,z,w,d,0,0xc7bcaa,surface.stone,.018)
    path(4.053,7.18,14.494,1.084)
    path(entry,5.977,1.528,1.322)
    path(10.35,sideDoor,1.9,1.29)
    area(4.771,3.96,9.188,1.376,0,0x66503e,surface.grass,.006)
    area(-6.924,4.023,4.996,1.503,0,0x68513b,surface.grass,.006)
    area(-9.948,-2.216,1.072,4.987,0,0x64513a,surface.grass,.006)
  },
  collide(solid,post){
    solid(...block.slice(0,4))
    solid(-.78,3.71,.567,.484)
    for(const x of posts)solid(x,4.819,.202,.209)
    for(const [x,z,r] of [[2.128,4.004,.177],[8.318,4.031,.173],[-7.238,4.1,.636],flowering])
      post(x,z,r)
  }
}
