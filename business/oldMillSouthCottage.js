import {shift,turn,metal,glass,concrete,panel,gable} from './kit.js'
import {finish} from './village/finishes.js'
import {sculpture} from '../sissyPatio.js'

// The photographed gable end faces the shared driveway. The last two
// metres of the house sit under a lower, shallower continuation of the roof.
const trim=0xeeeae0,paint=0xf7f5f1,silver=0xc1c2bf,dark=0x292d30
const section=[[4.41,4.32],[-.48,7.31],[-4.78,4.51],[-7.02,3.53]]

function roof(m){
  for(let i=1;i<section.length;i++){
    const [z,y]=section[i-1],[v,h]=section[i]
    const a=[-5.42,y,z],b=[5.42,y,z],c=[5.42,h,v],d=[-5.42,h,v]
    const [A,B,C,D]=[a,b,c,d].map(([x,y,z])=>[x,y+.13,z])
    m.face(A,B,C,D,metal,silver)
    m.face(d,c,b,a,0,trim)
    m.face(b,c,C,B,0,trim)
    m.face(d,a,A,D,0,trim)
    if(i===1)m.face(a,b,B,A,0,trim)
    if(i===3)m.face(c,d,D,C,0,trim)
  }
  m.box(0,7.374,-.48,10.85,.083,.18,0xb2b4b1)
  // The little front gable runs back into the main silver roof.
  gable(m,0,3.54,4.84,4.26,4.29,1.58,silver,paint,trim,finish.siding,metal)
  m.box(0,4.146,4.84,4.44,.157,1.50,trim,0,0,true)
  m.box(3.22,6.81,.38,.618,1.388,.612,0xc9957b,finish.pier)
  m.box(3.22,8.176,.38,.738,.145,.713,0xa47057,finish.pier)
  m.box(3.22,8.32,.38,.543,.027,.508,0x423730)
}

function shell(m){
  m.box(0,-.028,-1.30,10.19,1.318,10.78,0xe1e1de,concrete)
  m.box(0,1.29,-.34,10.22,3.22,8.88,paint,finish.siding)
  m.box(0,1.29,-5.74,10.22,2.38,1.92,paint,finish.siding)
  for(const s of [-1,1]){
    const x=5.11*s
    const end=(a,b,c)=>m.face(...(s>0?[a,b,c]:[b,a,c]),null,finish.siding,paint)
    end([x,4.51,4.10],[x,4.51,-4.78],[x,7.31,-.48])
    end([x,3.67,-4.78],[x,3.67,-6.70],[x,4.51,-4.78])
    m.box(s*2,1.34,5.32,.216,2.82,.216,trim)
  }
  roof(m)
  m.box(0,-.02,4.77,4.28,1.246,1.38,0xd3d0c8,concrete)
  m.box(0,1.225,4.81,4.43,.115,1.48,0xb6aea0,0,concrete,true)
  // Six concrete treads and the porch make seven risers.
  for(let i=0;i<6;i++)
    m.box(0,-.02,5.55+(i+.5)*.274,1.86,1.36-(i+1)*.189,.274,0xaca597,concrete,concrete)
}

function windowBay(m,x,z,y=1.84,h=1.91,w=.91,shutters=[-1,1]){
  m.box(x,y,z+.018,w,h,.094,trim)
  panel(m,x,y+.075,z+.069,w-.15,h-.15,glass,0xb3bdc2)
  m.box(x,y+h*.48,z+.081,w-.105,.047,.033,trim)
  m.box(x,y-.048,z+.051,w+.105,.074,.165,trim)
  for(const s of shutters)
    m.box(x+s*(w*.5+.183),y,z+.016,.312,h,.067,dark,finish.shutter)
}

function details(m,b){
  for(const s of [-1,1]){
    m.box(s*5.062,1.28,4.062,.133,3.22,.126,trim)
    m.box(s*5.062,1.28,-6.661,.133,2.384,.118,trim)
    for(const y of [1.34,4.013])m.box(s*2,y,5.32,.255,.146,.255,trim)
    m.box(s*3.82,4.283,4.427,3.02,.102,.105,0xc5c3ba,0,0,true)
    windowBay(m,s<0?-1.66:2.72,4.1)
  }
  // The storm door is offset to the right of the porch's central stair.
  m.box(1,1.34,4.118,1.108,2.23,.125,trim)
  panel(m,1,1.397,4.187,.916,.81,finish.panel,0xdedbd1)
  panel(m,1,2.248,4.187,.916,1.232,glass,0x9fa7a7)
  m.box(1.398,2.279,4.216,.047,.184,.056,dark)
  m.box(1,1.341,4.202,1.161,.049,.211,0xa8a598)
  m.place(shift(b,5.11,0,turn))
  // Looking squarely at the gable, local X now runs towards the back.
  windowBay(m,-3.29,0,1.88,1.90,.806,[])
  for(const s of [-1,1])windowBay(m,2.324+s*.49,0,1.81,1.96,.91,[s])
  windowBay(m,5.688,0,2.18,.79,.80)
  for(const x of [2.324,5.688]){
    m.box(x,.51,.012,1.03,.581,.07,0xb6b1a4)
    panel(m,x,.562,.052,.909,.466,glass,0xc1c5c1)
    for(const u of [-.23,0,.23])m.box(x+u,.552,.059,.031,.48,.034,0x97958c)
    m.box(x,.779,.06,.94,.032,.035,0x97958c)
  }
  // Meter, disconnect and exposed conduit beside the condenser.
  m.box(-2.67,1.077,.061,.052,3.493,.063,0x868886)
  m.box(-2.67,1.361,.082,.235,.32,.151,0x8c8c86)
  sculpture(m,-2.67,.165).round(0,1.532,0,.086,.086,.057,0xc5c9c5,7,4)
  m.box(-2.309,1.417,.08,.195,.286,.135,0x9e9e96)
  m.box(-2.309,1.076,.05,.035,.376,.046,0x868886)
  m.box(-1.13,1.075,.071,3.14,.035,.053,0x6d706d)
  m.box(-1,-.015,.556,.984,.133,.965,0xaaa394,concrete)
  m.box(-1,.118,.556,.822,.896,.821,0x34383d,5,6)
  m.box(-1,1.011,.556,.855,.045,.853,0x555758,0,6)
  m.place(shift(b,-5.11,0,-turn))
  for(const x of [-2.43,2.65])windowBay(m,x,0)
  m.place(shift(b,0,-6.70,Math.PI))
  for(const x of [-2.44,2.44])windowBay(m,x,0,1.83,1.48)
  m.place(b)
}

export const cottage={
  draw(m,b,near){
    m.place(b)
    if(near)details(m,b)
    else shell(m)
  },
  collide(solid){
    solid(0,-1.30,10.22,10.80)
    solid(5.666,1,.965,.984)
    solid(0,4.825,4.43,1.45)
    solid(0,6.372,1.86,1.644)
  }
}
