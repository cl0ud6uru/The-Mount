// Two brick ranches north of the Lloyd Court junction. Their garage doors
// open sideways to Evans Lane. One concrete run continues to a metal garage.
import {turn,shift,brick,white,metal,concrete,shrub,gable,shedRoof,rail} from './kit.js'
import {surface} from '../pavement.js'
import {shell,windowBay,stoop,door,chimney,grille,bay,gutter} from './lloydKit.js'

const dark=0x424249,slate=0x77797d,drive=0xbeb7a8
function casement(m,near,x,z,w,paint=dark){
  windowBay(m,near,x,z,w,paint,.946,1.35)
  if(near){
    m.box(x,2.394,z+.05,w+.311,.125,.103,0xb08976,brick)
    m.box(x,.804,z+.09,w+.233,.076,.156,0x936446,brick)
  }
}

// The white metal awning is open under the three outer supports.
const posts=[4.813,7.636,10.397]
function first(m,b,near){
  const clay=0xc18770,ash=0x76787b
  m.place(b)
  if(!near){
    shell(m,b,.319,-.628,20.485,9.197,2.729,4.213,clay,brick,ash)
    shell(m,b,1.573,-5.32,5.479,4.988,2.763,4.042,0xb87a63,brick,0x717474,'front')
    chimney(m,-1.081,-6.476,2.395,4.324,0x9e664c)
    // The entry gable covers a shallow inset stoop on the road side.
    gable(m,-2.361,2.968,5.508,6.223,2.675,1.128,ash,white,white,16)
    stoop(m,-2.361,3.9705,5.048,1.831,.228)
    for(const x of [-4.738,.012]){
      m.box(x,.213,5.614,.184,2.469,.184,white)
      m.box(x,.218,5.614,.392,.833,.392,0xbe8064,brick)
    }
    shedRoof(m,4.451,10.682,-4.987,-8.619,2.965,2.579,metal,0xf2f0e8,white)
    for(const x of posts)m.box(x,-.037,-8.374,.09,2.605,.09,white)
    m.box(7.577,-.044,-6.916,6.132,.137,3.456,0xbcb8ae,concrete,concrete)
  }else{
    for(const x of [-9.779,10.415])gutter(m,x,3.9705,2.716)
    grille(m,-2.361,3.108,5.943,1.526)
    for(const x of [-4.738,.012]){
      m.box(x,1.014,5.614,.449,.068,.449,white)
      m.box(x,2.461,5.614,.247,.168,.247,white)
    }
    for(const x of [-9.188,-7.661,-5.687,.816,2.492,4.17,6.632,9.217])shrub(m,x,4.626,.447+.106*Math.cos(x),.629+.148*Math.sin(x))
    m.box(7.593,2.431,-8.405,5.876,.112,.151,white)
  }
  door(m,near,-2.021,3.9705,0x583a30,.228)
  for(const x of [-3.347,-.724])windowBay(m,near,x,3.9705,.481,0,.954,1.293)
  casement(m,near,-7.337,3.9705,2.061)
  casement(m,near,2.805,3.9705,2.401)
  for(const x of [6.477,8.546])casement(m,near,x,3.9705,.873,0)
  m.place(shift(b,10.5615,-.628,turn))
  bay(m,near,.394,0,5.84,2.268,0xe3ded4,true)
  if(near)grille(m,0,3.289,.097,1.103)
  m.place(shift(b,-9.9235,-.628,-turn))
  for(const x of [-2.393,2.529])casement(m,near,x,0,1.071,0)
  if(near)grille(m,0,3.27,.097,1.103)
  m.place(shift(b,1.573,-7.814,Math.PI))
  casement(m,near,-.534,0,1.526,0)
  m.place(shift(b,0,-5.2265,Math.PI))
  door(m,near,-6.011,0,0xebede7,.095)
  for(const x of [3.128,6.084,8.263])casement(m,near,x,0,1.127,0)
}

function second(m,b,near){
  const clay=0xb97960,wood=0xa9825d
  m.place(b)
  if(!near){
    shell(m,b,.028,.97,21.787,9.386,2.883,4.495,clay,brick,slate)
    shell(m,b,-2.043,-5.334,5.499,5.707,2.804,3.949,clay,brick,0x797d80,'front')
    gable(m,-1.788,5.279,4.507,4.863,2.828,.972,slate,0xe3ddd3,white,16)
    stoop(m,-1.788,5.663,4.021,1.691,.318)
    for(const x of [-3.648,.072]){
      m.box(x,.316,7.175,.163,2.534,.163,white)
      m.box(x,.311,7.175,.323,.784,.323,0xae7054,brick)
    }
    chimney(m,-8.671,-2.038,2.644,4.403,0xac7053)
    m.box(3.571,-.047,-5.778,5.464,.414,4.224,wood,72,72)
    for(let i=0;i<2;i++)m.box(4.929,-.039,-8.045-.317*i,1.677,.276-.106*i,.329,wood,72)
  }else{
    for(const x of [-10.649,10.747])gutter(m,x,5.663,2.867)
    grille(m,-1.788,3.186,7.575,1.232)
    for(const x of [-3.648,.072])m.box(x,2.603,7.175,.261,.205,.261,white)
    for(const x of [-9.929,-8.574,-6.19,-4.487,1.021,2.508,4.231])shrub(m,x,6.357,.486,.76+.104*Math.cos(x))
    rail(m,2.409,.367,-7.787,3.023,.872,wood,.296)
    m.place(shift(b,6.155,-5.791,turn))
    rail(m,0,.367,0,4.039,.87,wood,.304)
    m.place(b)
  }
  door(m,near,-1.788,5.663,0x294347,.318)
  windowBay(m,near,-2.836,5.663,.418,0,.751,1.68)
  for(const x of [-9.091,-5.788])casement(m,near,x,5.663,1.494,0x545853)
  casement(m,near,2.673,5.663,2.301,0x545853)
  for(const x of [6.836,9.191])casement(m,near,x,5.663,1.123,0)
  m.place(shift(b,10.9215,.97,turn))
  bay(m,near,.335,0,5.965,2.363,0xe1ded6)
  door(m,near,-3.617,0,0xc6c4b2,.088,false)
  if(near)grille(m,0,3.427,.102,1.105)
  m.place(shift(b,-10.8655,.97,-turn))
  for(const x of [-2.096,1.837])casement(m,near,x,0,1.187,0)
  m.place(shift(b,0,-3.723,Math.PI))
  door(m,near,-3.672,0,0x583d32,.367)
  for(const x of [-8.456,6.613,9.407])casement(m,near,x,0,1.256,0)
  m.place(shift(b,-2.043,-8.1875,Math.PI))
  casement(m,near,-.175,0,2.671,0)
}

function outbuilding(m,b,near){
  m.place(b)
  if(!near){
    shell(m,b,-.178,-.33,9.862,10.007,3.086,4.812,0xe7e6dd,63,0x36414b,'front',metal,0x50565b)
    m.box(-.178,2.818,4.752,9.922,.184,.135,dark)
  }else{
    for(const x of [-4.959,4.609])gutter(m,x,4.6735,3.058)
    grille(m,-.178,3.783,4.765,.992)
  }
  bay(m,near,.358,4.6735,6.746,2.453,0xa8aeb1,true)
  door(m,near,-4.1,4.6735,0x415260,.06,false)
  m.place(shift(b,-5.109,-.33,-turn))
  for(const x of [-2.495,2.495])windowBay(m,near,x,0,1.318,0,1.258,1.168)
}

export const evansUpper=[
  {x:250.78,z:-221.59,angle:-2.13788,open:true,draw:first,
    collide(solid,post){
      solid(.319,-.628,20.485,9.197)
      solid(1.573,-5.32,5.479,4.988)
      for(const x of [-4.738,.012])post(x,5.614,.209)
      for(const x of posts)post(x,-8.374,.083)
    },
    plan({patch,area}){
      patch([[10.563,-5.316],[19.76,-5.32],[19.515,2.892],[10.56,3.585]],-.014,drive,surface.stone)
      patch([[10.56,3.585],[19.515,2.892],[18.462,7.153],[13.333,8.139]],-.014,0xafa79b,surface.stone)
      patch([[13.333,8.139],[18.462,7.153],[11.778,17.31],[7.462,16.581]],-.014,0x908d88,surface.old)
      patch([[7.462,16.581],[11.778,17.31],[9.532,20.797],[4.975,20.463]],-.014,0x948f87,surface.old)
      area(5.528,6.412,16.712,1.155,0,0xc0b5a4,surface.stone,.011)
      area(-2.082,5.736,1.281,1.124,0,drive,surface.stone,.008)
      for(const x of [13.442,16.874])area(x,-.935,.033,8.264,0,0x9d978b,surface.paint,-.006)
    }},
  {x:279,z:-257.87,angle:-2.14288,open:true,draw:second,
    collide(solid,post){
      solid(.028,.97,21.787,9.386)
      solid(-2.043,-5.334,5.499,5.707)
      solid(2.409,-7.787,3.057,.072)
      solid(6.155,-5.791,.079,4.043)
      for(const x of [-3.648,.072])post(x,7.175,.175)
    },
    plan({area,patch}){
      // The outer apron broadens where it serves both garage entrances.
      patch([[10.918,-4.87],[20.576,-4.881],[19.795,5.708],[10.922,5.769]],-.013,drive,surface.stone)
      patch([[10.922,5.769],[19.795,5.708],[19.343,9.098],[15.506,9.188]],-.013,drive,surface.stone)
      patch([[15.506,9.188],[19.343,9.098],[18.841,20.672],[14.565,20.571]],-.013,drive,surface.stone)
      patch([[14.565,20.571],[18.841,20.672],[20.155,24.482],[13.409,24.282]],-.009,0xb4ae9f,surface.stone)
      area(6.971,8.261,18.915,1.027,0,0xc5baa8,surface.stone,.012)
      area(-1.812,7.644,1.257,1.609,0,drive,surface.stone,.009)
      for(const z of [-1.329,2.974])area(15.61,z,9.068,.041,0,0x989080,surface.paint,-.005)
    }},
  {x:280.26,z:-234.97,angle:-2.16103,open:true,draw:outbuilding,
    collide(solid){solid(-.178,-.33,9.862,10.007)},
    plan({area}){
      area(-.214,6.741,9.753,4.312,0,0xb9b4a8,surface.stone,-.009)
      area(-.217,8.348,9.267,.037,0,0xa39a8c,surface.paint,-.004)
    }}
]
