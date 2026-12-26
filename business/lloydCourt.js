// The north side of the circular end of Lloyd Court. The lower westerly
// bay is set back, leaving a narrow aisle alongside the hipped house.
import {turn,shift,metal,white,gable,shrub,panel} from './kit.js'
import {shell,stoop,windowBay,door,gutter,grille,bay} from './lloydKit.js'
import {surface} from '../pavement.js'

function cottage(m,b,near){
  const roof=0x8c7967,side=0xded0b7,paint=0x70524b
  m.place(b)
  if(!near){
    shell(m,b,-.52,-4.35,4.18,4.06,2.41,3.38,side,16,roof,'front')
    shell(m,b,.11,2.13,10.56,8.88,2.47,4.036,side,16,roof,'hip')
    stoop(m,-.39,6.57,3.6,1.67,.194)
    gable(m,-.39,6.437,3.85,4.12,2.451,.763,roof,side,white,16)
    for(const x of [-1.96,1.18])m.box(x,.188,8.197,.146,2.266,.146,white)
  }else{
    for(const x of [-4.98,5.19])gutter(m,x,6.57,2.45)
    for(const x of [-1.96,1.18]){
      m.box(x,.18,8.197,.267,.626,.267,0xc8b9a0)
      m.box(x,2.288,8.197,.221,.151,.221,white)
    }
    grille(m,-.39,2.594,8.367,.91)
    for(const x of [-4.3,-2.91,2.03,3.56,4.71])shrub(m,x,7.296,x===2.03?.56:.474,.623)
    m.box(-.39,2.35,8.192,3.371,.109,.171,white)
  }
  windowBay(m,near,-3.531,6.57,1.618,paint,.805,1.344)
  windowBay(m,near,3.213,6.57,1.846,paint,.805,1.344)
  door(m,near,-.39,6.57,paint,.194)
  for(const s of [-1,1]){
    m.place(shift(b,.11+s*5.28,2.13,s*turn))
    windowBay(m,near,-2.52,0,1.53,0,.874,1.368)
    windowBay(m,near,1.95,0,.921,0,1.019,1.174)
  }
  m.place(shift(b,-.52,-6.38,Math.PI))
  windowBay(m,near,-.81,0,1.494,0,.94,1.27)
  door(m,near,.902,0,0x8d897c,.127,false)
  if(!near)stoop(m,.902,0,1.626,.973,.127)
}

function shop(m,b,near){
  const red=0xb85442,light=0xc16250,wall=0xc8c6ba,rib=0x9e4940
  m.place(b)
  if(!near){
    shell(m,b,-8.79,-1.984,6.92,8.794,2.734,4.186,wall,63,light,'side',metal,rib)
    shell(m,b,3.37,.168,17.81,13.868,3.762,5.923,0xddd8cb,63,red,'side',metal,rib)
    // Dark fascia and the splash course frame all three long openings.
    m.box(3.37,3.523,7.143,17.94,.219,.139,0x8a3e34)
    m.box(3.37,-.04,7.109,17.83,.314,.052,0x8c8271)
    m.box(-8.79,2.558,2.457,6.95,.168,.166,rib)
  }else{
    for(const x of [-5.426,.481,6.19,12.147]){
      m.box(x,.147,7.23,.172,3.408,.185,0xb7b7aa)
      m.box(x,.056,7.362,.183,.164,.496,0x999d97)
    }
    for(const x of [-11.97,-5.838])gutter(m,x,2.413,2.57)
    for(const x of [-4.61,1.102,6.855,11.39])m.box(x,3.028,7.16,.176,.242,.256,0x534e49)
    for(const x of [-1.467,5.71])m.box(x,5.93,.124,.164,.371,.164,0x797c7b)
  }
  for(const x of [-2.484,3.328,9.226])bay(m,near,x,7.206,4.382,3.133,0xd2d2ca)
  bay(m,near,-9.873,2.413,3.41,2.326,0xe2dfd5)
  door(m,near,-6.728,2.413,0x837e71,.043,false)
  for(const s of [-1,1]){
    m.place(shift(b,3.37+s*8.905,.168,s*turn))
    if(near)grille(m,0,4.636,.101,1.61)
    if(s<0)windowBay(m,near,4.587,0,1.486,0,1.796,.684)
    else{
      door(m,near,-4.32,0,0x6a675e,.048)
      for(const x of [.637,4.83])windowBay(m,near,x,0,1.702,0,2.106,.642)
    }
  }
}

export const lloydCourt=[
  {x:242.34,z:-149,angle:-.23731,open:true,draw:cottage,
    collide(solid,post){
      solid(.11,2.13,10.56,8.88)
      solid(-.52,-4.35,4.18,4.06)
      for(const x of [-1.96,1.18])post(x,8.197,.142)
    },
    plan({area,walk}){
      walk(-.39,9.084,1.247,1.838)
      area(3.48,9.75,8.98,1.119,0,0xc2b6a1,surface.stone,.014)
      for(const x of [-3.655,3.427])area(x,7.219,3.025,1.347,0,0x766148,surface.old,-.01)
    }},
  {x:263.61,z:-147.02,angle:-.21608,open:true,draw:shop,
    collide(solid){
      solid(-8.79,-1.984,6.92,8.794)
      solid(3.37,.168,17.81,13.868)
    },
    plan({area,patch}){
      const stone=0xc1bbaa
      area(.86,11.561,32.09,11.052,0,stone,surface.stone,-.014)
      area(-9.99,.431,10.393,11.21,0,0xbfb8a8,surface.stone,-.014)
      area(14.473,.793,4.877,10.486,0,0xbcb7a9,surface.stone,-.014)
      patch([[-15.185,13.1],[-9.53,15.7],[-10.918,19.474],[-17.245,18.807]],-.009,stone,surface.stone)
      for(const x of [-12.153,-5.81,.513,6.847,13.18])area(x,11.86,.034,10.35,0,0x928a79,surface.paint,-.005)
      area(.88,12.24,31.598,.033,0,0x8b867d,surface.paint,-.004)
    }}
]
