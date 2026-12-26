// Meadowview north curb. The pale paved terrace is separated from the
// asphalt by a low return wall. The garage doors face the lane, not the house.
import {turn,shift,white,brick,concrete,shrub,rail,gable} from './kit.js'
import {shell,windowBay,stoop,door,gutter,chimney,grille,bay} from './lloydKit.js'
import {surface} from '../pavement.js'

const warm=0xb87455,slate=0x505359,drive=0x69696a,slab=0xbeb5a4
const wall=[
  [6.829,-5.333,3.6,-.155],
  // Leave one open span between the posts for the garage side door.
  [5.425,-10.222,2.84,-.432],
  [4.721,-12.05,1.144,-.165]
]
function terrace(m,b,near){
  m.place(b)
  if(!near){
    shell(m,b,.52,.037,12.451,9.566,3.076,5.64,warm,brick,0x898076)
    chimney(m,-3.102,-1.563,4.15,5.371,0x915343)
    stoop(m,5.331,4.82,1.976,1.232,.493)
    m.box(5.335,-.038,6.665,2.271,.178,.452,slab,concrete)
    m.box(5.335,-.039,6.334,2.269,.305,.391,slab,concrete)
  }else{
    for(const x of [-5.57,6.603])gutter(m,x,4.82,3.061)
    for(const x of [4.469,6.213]){
      m.place(shift(b,x,5.494,turn))
      rail(m,0,.494,0,1.168,.852,white,.158)
    }
    m.place(b)
    for(const x of [-4.722,-3.76,-2.664,-1.671,-.594,.51,1.645,2.706,3.579])
      shrub(m,x,5.601,.524,.772+.189*Math.sin(x*1.871))
    for(const x of [-2.219,-.481,1.49,3.214,4.526])
      m.box(x,5.125,.653,.228,.261,.281,0x555454)
  }
  door(m,near,5.336,4.82,0xf0e6d6,.492,false)
  windowBay(m,near,2.07,4.82,3.093,0,1.05,1.238,3)
  windowBay(m,near,-3.848,4.82,1.571,0,1.202,1.052)
  m.place(shift(b,6.7455,.037,turn))
  windowBay(m,near,-2.312,0,1.598,0,1.338,1.186)
  windowBay(m,near,2.341,0,1.008,0,1.548,.873)
  if(near){
    m.box(.06,.182,.085,.109,3.01,.123,0x5e5149)
    grille(m,0,3.823,.108,.837)
  }
  m.place(shift(b,-5.7055,.037,-turn))
  windowBay(m,near,1.018,0,1.72)
  m.place(shift(b,0,-4.746,Math.PI))
  door(m,near,-3.007,0,0xd6c5ad,.237,false)
  if(!near)stoop(m,-3.007,0)
  for(const x of [.404,3.59])windowBay(m,near,x,0,1.7)
  for(const [x,z,d,a] of wall){
    m.place(shift(b,x,z,a))
    if(!near)m.box(0,-.047,0,.229,.46,d,warm,brick)
    else{
      m.box(0,.404,0,.267,.066,d+.035,slab)
      m.box(0,-.044,d*.448,.357,.873,.348,warm,brick)
      m.box(0,.824,d*.448,.396,.094,.387,0xbab4a9)
    }
  }
}
function backGarage(m,b,near){
  if(!near)shell(m,b,.059,.003,8.231,7.562,2.274,3.611,0xe6e2d7,16,0x918777)
  m.place(shift(b,4.1745,0,turn))
  for(const x of [-1.746,1.764])bay(m,near,x,0,3.131,2.056,0xeeeae2)
  if(near){
    grille(m,0,2.716,.11,1.278)
    m.box(.003,1.073,.081,.144,.415,.13,0x5e544c)
  }
  m.place(shift(b,0,3.784))
  windowBay(m,near,-1.629,0,1.784,0,1.106,.903)
  door(m,near,2.56,0,white,.014,false)
}
function charcoal(m,b,near){
  m.place(b)
  if(!near){
    shell(m,b,-.182,-.209,10.611,9.306,2.921,5.02,0xefece0,16,slate)
    stoop(m,1.352,4.444,4.343,1.484,.302)
    gable(m,1.352,4.603,4.955,3.639,2.733,1.187,slate,white,white,16)
    for(const x of [-.636,3.34])m.box(x,.294,5.789,.151,2.478,.143,white)
    // Timber landing and one open stair at the back.
    m.box(.563,-.035,-6.307,6.415,.486,2.902,0x947c64,4,4)
    for(let i=0;i<2;i++)m.box(1.643,-.037,-7.928-i*.343,1.822,.343-i*.149,.351,0xa09175,4,4)
  }else{
    gutter(m,-5.323,4.444,2.934);gutter(m,5.008,4.444,2.934)
    for(const x of [-4.878,-3.794,-2.84,-1.779,4.339])
      shrub(m,x,5.084,.483,.791)
    for(const x of [-.636,3.34]){
      m.box(x,.289,5.789,.236,.571,.232,white)
      m.box(x,2.588,5.789,.236,.153,.228,white)
    }
    rail(m,-.96,.452,-7.704,3.238,.913,white)
    rail(m,3.161,.452,-7.704,1.181,.913,white)
    for(const x of [-2.581,3.722]){
      m.place(shift(b,x,-6.305,turn))
      rail(m,0,.451,0,2.812,.903,white)
    }
    m.place(b)
  }
  door(m,near,.56,4.444,0x476070,.3)
  windowBay(m,near,2.499,4.444,.973,0,1.06,1.241)
  windowBay(m,near,-3.169,4.444,2.673,0x414347,.984,1.384)
  m.place(shift(b,5.1235,0,turn))
  windowBay(m,near,-1.746,0,1.101)
  windowBay(m,near,1.682,0,1.101)
  m.place(shift(b,-5.4875,0,-turn))
  windowBay(m,near,-1.344,0,1.856)
  if(near)grille(m,0,3.433,.089,.945)
  m.place(shift(b,0,-4.862,Math.PI))
  door(m,near,-1.48,0,0x9b8266,.452,false)
  windowBay(m,near,2.467,0,2.308)
}
export const meadowTerrace=[
 {x:233.34,z:-418.11,angle:-.69861,open:true,outline:[.52,.037,12.451,9.566],draw:terrace,
   collide(solid){
     solid(.52,.037,12.451,9.566)
     for(const [x,z,d,a] of wall)solid(x,z,.314,d,a)
     for(const x of [4.469,6.213])solid(x,5.494,.082,1.164)
   },
   plan({area,patch}){
     area(10.061,-.028,3.784,39.148,0,drive,surface.old,-.012)
     patch([[8.169,19.546],[11.953,19.546],[14.381,23.501],[6.922,23.519]],-.012,drive,surface.old)
     area(8.774,-17.642,8.959,9.327,-.023,0x747474,surface.old,-.014)
     area(8.84,-23.925,9.788,5.089,0,0xab9d8a,surface.gravel,-.016)
     area(7.011,-8.05,3.051,1.382,0,slab,surface.stone,-.007)
     area(.423,-8.719,9.911,8.921,0,slab,surface.stone,-.011)
     patch([[4.827,-10.265],[5.325,-10.265],[7.114,-5.021],[4.682,-4.854]],-.014,slab,surface.stone)
     area(7.459,.855,1.544,11.601,0,0xb2a38e,surface.gravel,-.006)
     area(.55,7.089,13.912,1.036,0,0xbeb4a4,surface.stone,-.006)
     area(7.147,5.848,1.948,3.491,0,0xbdb19c,surface.stone,-.009)
     area(-6.162,.584,.969,13.838,0,0xc3b7a5,surface.stone,-.008)
     for(const x of [-2.021,1.871])area(x,-9.116,.043,7.932,0,0x948c82,surface.paint,-.004)
   }},
 {x:244.46,z:-431.02,angle:-.74478,open:true,draw:backGarage,collide(solid){solid(.059,.003,8.231,7.562)}},
 {x:251.08,z:-402.04,angle:-.75831,open:true,draw:charcoal,outline:[-.182,-.209,10.611,9.306],
   collide(solid,post){
     solid(-.182,-.209,10.611,9.306)
     for(const x of [-.636,3.34])post(x,5.789,.103)
     for(const x of [-2.581,3.722])solid(x,-6.305,.083,2.778)
     solid(-.96,-7.704,3.239,.079);solid(3.161,-7.704,1.18,.079)
   },
   plan({area,patch}){
     patch([[5.16,-8.193],[10.328,-8.261],[10.501,19.975],[6.441,19.922]],-.011,0x90908b,surface.old)
     patch([[6.441,19.922],[10.501,19.975],[12.262,22.207],[4.726,22.53]],-.011,0x92928d,surface.old)
     area(3.912,6.811,6.58,1.131,0,slab,surface.stone,-.006)
     area(4.252,-8.825,5.807,1.315,0,0xb9b099,surface.gravel,-.008)
   }}
]
