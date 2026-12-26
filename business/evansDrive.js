// Evans Lane. Two long side ridges, a garage behind the narrower drive
// and three separate rooflines at the edge of the woods.
import {shift,turn,brick,metal,glass,white,concrete,shingle,gable,shedRoof,panel,courses,shrub} from './kit.js'
import {shell,windowBay,stoop,door,gutter,chimney,grille,bay} from './lloydKit.js'
import {surface} from '../pavement.js'

const graphite=0x414347,ash=0x82858a,drive=0xc1bbaf
const columns=[-5.822,-1.542,2.74]
function porch(m,near,x,z,w,front,y,rise,tint){
  const d=front-z
  if(!near){
    gable(m,x,front-(d+2.25)/2,w,d+2.25,y,rise,tint,white,white,16)
    stoop(m,x,z,w-.467,d-.21,.204)
    m.box(x,y-.12,front-.323,w-.429,.125,.169,white)
  }else grille(m,x,y+.155,front-.14,w*.224)
  for(const s of [-1,1]){
    const u=x+s*(w/2-.383)
    if(!near){
      m.box(u,.194,front-.345,.161,y-.291,.161,white)
      m.box(u,.196,front-.345,.318,.546,.318,0xa97152,brick)
    }else m.box(u,.737,front-.345,.364,.065,.364,white)
  }
}
function roofCaps(m,xs,z,y){
  for(const x of xs){
    m.box(x,y-.162,z,.319,.173,.333,graphite)
    m.box(x,y,z,.407,.056,.424,0x50535a)
  }
}
function carport(m,b,near){
  const clay=0xb77960
  m.place(b)
  if(!near){
    // Continue the same roof and soffit past the brickwork. Both ends
    // of the parking bay are open. The outside beam lands on three posts.
    m.box(-1.622,-.041,-1.54,15.147,.362,8.869,0xb1aa9c,concrete)
    for(const s of [-1,1]){
      m.place(shift(b,-1.622,-1.54+4.42*s,s>0?0:Math.PI))
      courses(m,0,.315,0,15.106,2.27,clay)
      m.place(shift(b,-1.622+7.553*s,-1.54,s*turn))
      courses(m,0,.315,0,8.84,2.27,clay)
    }
    m.place(b)
    m.box(.36,2.515,-1.54,19.424,.144,9.212,white,0,0,true)
    m.place(shift(b,.36,-1.54,turn))
    gable(m,0,0,9.42,19.51,2.658,1.446,ash,white,white,16)
    m.place(b)
    m.box(9.759,2.325,-1.54,.202,.198,8.944,white)
    for(const z of columns)m.box(9.759,-.032,z,.174,2.388,.174,white)
    m.box(4.084,-.042,-6.949,3.597,.166,2.032,0xa67b60,concrete,72)
  }else{
    roofCaps(m,[-7.97,-4.76,-1.61,1.58,4.78,7.91],-2.206,4.129)
    for(const x of [3.55,3.928])m.box(x,3.874,-2.479,.127,.482,.127,0xb6b6ae)
    for(const x of [-9.019,5.782])gutter(m,x,2.88,2.581)
    for(const z of columns)m.box(9.759,.01,z,.243,.213,.243,0xbdb8ad,concrete)
    for(const x of [-7.937,-6.169,-4.52,2.304,3.66,5.105])
      shrub(m,x,3.614,.496,.745+.177*Math.cos(2*x))
  }
  porch(m,near,-.346,2.88,4.63,4.99,2.575,.798,ash)
  door(m,near,-.346,2.88,0x463a35,.204)
  for(const x of [-7.292,-4.668])windowBay(m,near,x,2.88,1.159,graphite,.879,1.39)
  windowBay(m,near,3.647,2.88,2.366,graphite,.818,1.449,3)
  m.place(shift(b,-9.175,-1.54,-turn))
  for(const x of [-2.031,2.039])windowBay(m,near,x,0,1.159)
  if(near)grille(m,0,3.058,.098,1.125)
  m.place(shift(b,5.931,-1.54,turn))
  door(m,near,2.714,0,0xe5e1d5,.122,false)
  windowBay(m,near,-2.781,0,1.152,0,1.171,1.027)
  m.place(shift(b,0,-5.96,Math.PI))
  door(m,near,-3.716,0,0xe7e1d7,.124)
  windowBay(m,near,.351,0,2.097,0,1.036,1.201)
  windowBay(m,near,5.72,0,1.147)
  m.place(b)
}

// The pale low-pitched roof behind the chimney covers a glazed enclosure.
function sunroom(m,b,near){
  if(!near){
    m.box(3.942,-.042,-8.906,5.757,.261,4.596,0xb6af9e,concrete)
    leanWalls(m,3.942,-8.906,5.706,4.548,.204,2.798,2.475,16,white)
    shedRoof(m,.949,6.937,-6.284,-11.47,2.891,2.514,metal,0xf3f1ea,white)
  }
  for(const [x,z,a,w,n,h] of [[3.942,-11.18,Math.PI,5.562,5,1.55],[1.089,-8.906,-turn,4.431,4,1.53],[6.795,-8.906,turn,4.431,4,1.802]]){
    m.place(shift(b,x,z,a))
    if(!near)panel(m,0,2.255-h,.022,w,h,glass,0xb5c8c8)
    else{
      for(let i=0;i<=n;i++)m.box(w*(i/n-.5),2.198-h,.058,.089,h+.143,.092,white)
      panel(m,0,1.122,.067,w,.052,0,white)
      m.box(0,2.19-h,.074,w,.083,.127,white)
    }
  }
  m.place(b)
}
function chimneyHouse(m,b,near){
  const clay=0xb77b62,roof=0x858389
  m.place(b)
  if(!near){
    shell(m,b,.312,-1.5,17.96,10.26,2.576,4.375,clay,brick,roof)
    chimney(m,.282,-6.294,.231,4.691,0xa36852)
    m.box(9.898,-.028,-3.457,1.264,.314,1.806,0xc4bdaf,concrete,concrete)
    m.box(10.687,-.031,-3.457,.364,.156,1.716,drive,concrete,concrete)
  }else{
    roofCaps(m,[-7.841,-4.439,-1.526,1.883,5.021,8.328],-2.292,4.232)
    for(const x of [-8.516,9.134])gutter(m,x,3.63,2.538)
    for(const x of [-6.787,-4.989,2.051,4.216,7.991])shrub(m,x,4.214,.466,.689+.128*Math.cos(x))
    for(const z of [-4.295,-2.621]){
      m.box(9.898,1.165,z,1.211,.063,.066,white)
      for(const x of [9.39,9.946,10.474])m.box(x,.257,z,.063,.937,.066,white)
    }
  }
  porch(m,near,-1.073,3.63,5.044,5.462,2.477,.841,roof)
  door(m,near,-1.073,3.63,0x52392f,.204)
  windowBay(m,near,-5.999,3.63,2.162,0x4f4946,.894,1.296)
  windowBay(m,near,3.135,3.63,2.445,graphite,.822,1.363,3)
  windowBay(m,near,7.436,3.63,1.221,graphite,.893,1.294)
  m.place(shift(b,-8.668,-1.5,-turn))
  for(const x of [-2.139,2.112])windowBay(m,near,x,0,1.151,0,.944,1.258)
  if(near)grille(m,0,3.114,.111,1.136)
  m.place(shift(b,9.292,-1.5,turn))
  door(m,near,1.957,0,0xf1ede3,.286,false)
  windowBay(m,near,-.132,0,.959,0,1.36,.851)
  m.place(shift(b,0,-6.63,Math.PI))
  for(const x of [3.146,6.893,-8.09])windowBay(m,near,x,0,1.136,0,1.035,1.107)
  m.place(b)
  sunroom(m,b,near)
}

function garage(m,b,near){
  m.place(b)
  if(!near)shell(m,b,.12,-1.34,8.19,8.18,2.345,3.804,0xe7e5dc,16,0x77797c,'front')
  else{
    roofCaps(m,[-.69],-.182,3.627)
    roofCaps(m,[-.69],-3.189,3.627)
    for(const x of [-3.837,4.029])gutter(m,x,2.75,2.288)
    grille(m,.12,2.827,2.841,1.072)
  }
  bay(m,near,.866,2.75,5.573,2.069,0xe2e1dc,true)
  door(m,near,-2.853,2.75,0xeceae1,.038,false)
  m.place(shift(b,.12,-5.43,Math.PI))
  windowBay(m,near,.181,0,1.328,0,1.082,1.031)
  m.place(b)
}

// One long sloping plane under the tree line. Wall heights follow the
// roof on both ends instead of leaving open triangles under the rake.
function leanWalls(m,x,z,w,d,lower,front,back,tile,tint){
  const l=x-w/2,r=x+w/2,a=z-d/2,b=z+d/2
  panel(m,x,lower,b,w,front-lower,tile,tint)
  m.face([r,lower,a],[l,lower,a],[l,back,a],[r,back,a],tile,tint)
  m.face([l,lower,a],[l,lower,b],[l,front,b],[l,back,a],tile,tint)
  m.face([r,lower,b],[r,lower,a],[r,back,a],[r,front,b],tile,tint)
}
const shed=[-10.259,-.196,.42]
function woodlot(m,b,near){
  const bark=0x765944,trim=0xc5b397,cedar=0x906847,roof=0x524b43
  m.place(b)
  if(!near){
    m.box(.124,-.035,-.651,10.477,.314,6.849,0x93857a,concrete)
    leanWalls(m,.124,-.651,10.437,6.807,.258,4.385,5.604,63,bark)
    shedRoof(m,-5.36,5.608,3.031,-4.339,4.419,5.739,shingle,roof,trim)
    m.box(-4.159,4.951,-.876,.217,1.656,.226,0xd4d2ca)
    m.box(-4.159,6.547,-.876,.429,.092,.427,0xe6e2d9)
    m.box(-4.159,5.087,-.876,.701,.097,.681,0xa7a297)
    // Small gambrel shed with a short low porch, clear of the main roof.
    m.box(.103,-.026,5.213,3.946,2.435,3.644,cedar,63)
    gable(m,.103,5.213,2.248,4.054,3.393,.507,0x766d5d,cedar,trim,63)
    for(const s of [-1,1]){
      const lo=.103+s*2.176,hi=.103+s*1.124
      const z=5.213-2.027*s,Z=5.213+2.027*s
      const outside=.103+s*2.156,inside=.103+s*1.112
      m.face([lo,2.383,z],[hi,3.525,z],[hi,3.525,Z],[lo,2.383,Z],shingle,0x796d59)
      const end=5.213+1.861*s
      m.face([outside,2.384,end],[inside,3.49,end],[.206-inside,3.49,end],[.206-outside,2.384,end],63,cedar)
      m.face([lo,2.383,z],[lo,2.383,Z],[lo,2.277,Z],[lo,2.277,z],0,trim)
      m.face([lo,2.277,z],[lo,2.277,Z],[hi,3.419,Z],[hi,3.419,z],0,trim)
    }
    gable(m,.103,7.702,3.237,1.889,2.413,.539,0x675947,cedar,trim,63)
    for(const x of [-1.312,1.518])m.box(x,-.013,8.475,.115,2.459,.115,trim)
    m.box(.103,-.022,7.798,3.04,.159,1.624,0xb09879,72,72)
  }
  windowBay(m,near,-3.29,2.7525,1.373,0,1.002,1.292)
  door(m,near,3.262,2.7525,0x614737,.127,false)
  if(!near){
    panel(m,.103,.112,7.066,1.819,2.194,0,trim)
    panel(m,.103,.126,7.078,1.663,2.108,63,0x634d3c)
  }else{
    panel(m,.103,.121,7.095,.059,2.131,0,trim)
    for(const y of [.476,1.967])panel(m,.103,y,7.103,1.68,.077,0,trim)
  }
  // Silver roof skewed to the other two. The short ramp lands on grass.
  const f=shift(b,...shed)
  m.place(f)
  if(!near){
    shell(m,f,0,0,6.366,2.687,2.878,3.591,0x85654d,63,0xaea9a0,'side',metal,trim)
    m.face([.097,.023,3.674],[1.953,.023,3.674],[1.953,.284,1.318],[.097,.284,1.318],72,0xbfa078)
    m.face([.097,.023,3.674],[.097,.284,1.318],[.097,-.021,1.318],null,72,0xa9895e)
    m.face([1.953,.023,3.674],[1.953,-.021,1.318],[1.953,.284,1.318],null,72,0xa9895e)
  }
  windowBay(m,near,-1.91,1.3435,.751,0,1.066,1.048)
  door(m,near,1.025,1.3435,0x664c37,.284,false)
  m.place(b)
}

export const evansDrive=[
  {x:296.61,z:-287.8,angle:-2.15505,rotation:-.01495,open:true,outline:[.36,-1.54,19.07,8.84],draw:carport,
    collide(solid,post){
      solid(-1.622,-1.54,15.106,8.84)
      for(const z of columns)post(9.759,z,.131)
      for(const x of [-2.278,1.586])post(x,4.645,.173)
    },
    plan({patch,area}){
      area(7.906,-1.521,3.968,8.838,0,0xc9c2b5,surface.stone,-.009)
      patch([[9.89,-5.917],[14.333,-5.864],[14.138,2.898],[9.89,2.898]],-.009,drive,surface.stone)
      patch([[5.922,2.898],[14.138,2.898],[14.241,17.286],[5.984,17.286]],-.009,drive,surface.stone)
      patch([[5.984,17.286],[14.241,17.286],[15.735,20.886],[4.742,20.714]],-.009,0xbeb8ad,surface.stone)
      area(2.541,5.854,6.923,1.097,0,0xbdb5a8,surface.stone,.004)
      area(-.336,5.043,1.174,.644,0,drive,surface.stone,.008)
      area(9.957,8.947,.043,23.466,0,0xa7a092,surface.paint,-.004)
      for(const z of [2.921,7.493,12.815])area(10.064,z,8.041,.048,0,0xa7a092,surface.paint,-.003)
    }},
  {x:315.88,z:-314.02,angle:-2.16523,rotation:-.00177,open:true,outline:[.312,-1.5,17.96,10.26],draw:chimneyHouse,
    collide(solid,post){
      solid(.312,-1.5,17.96,10.26)
      solid(3.942,-8.906,5.727,4.596)
      for(const x of [-3.212,1.066])post(x,5.117,.173)
      for(const z of [-4.295,-2.621])solid(9.907,z,1.239,.076)
    },
    plan({patch,area}){
      // These rear corners meet the rotated garage sill.
      patch([[6.681,-15.212],[14.916,-15.294],[14.937,-8.254],[6.748,-8.254]],-.011,0xb1a899,surface.old)
      patch([[6.748,-8.254],[14.937,-8.254],[13.642,-4.32],[10.185,-4.32]],-.011,0xb0a898,surface.old)
      patch([[10.185,-4.32],[13.642,-4.32],[13.492,18.491],[10.094,18.491]],-.011,0xaaa493,surface.old)
      patch([[10.094,18.491],[13.492,18.491],[14.337,21.476],[9.301,21.372]],-.011,0xb8b1a3,surface.old)
      area(4.301,6.286,11.952,1.114,0,0xb1a89a,surface.stone,.003)
      area(-1.066,5.513,1.156,.678,0,drive,surface.stone,.007)
      area(8.618,-8.673,3.634,2.124,0,0x9b8471,surface.brick,-.004)
      for(const z of [-1.589,3.424,8.437,13.45,18.463])area(11.844,z,3.282,.038,0,0x938c7e,surface.paint,-.005)
    }},
  {x:324.76,z:-295.12,angle:-2.1326,rotation:-.0244,open:true,outline:[.12,-1.34,8.19,8.18],draw:garage,
    collide(solid){solid(.12,-1.34,8.19,8.18)},
    plan({area}){
      area(.12,2.959,8.113,.436,0,drive,surface.stone,.003)
      area(.12,5.493,7.954,.041,0,0x958f86,surface.paint,-.005)
    }},
  {x:324.92,z:-267.09,angle:-2.09598,rotation:-.04202,open:true,outline:[.124,-.651,10.437,6.807],draw:woodlot,
    collide(solid,post){
      solid(.124,-.651,10.437,6.807)
      solid(.103,5.213,3.946,3.644)
      for(const x of [-1.312,1.518])post(x,8.475,.092)
      solid(shed[0],shed[1],6.366,2.687,shed[2])
    },
    plan({area}){area(.103,8.877,1.758,.541,0,0xbcb19b,surface.stone,.003)}}
]
