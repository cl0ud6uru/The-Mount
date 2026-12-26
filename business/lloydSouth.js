// Lloyd Court looking north from the south lots. The long cross-gable and
// dormered house have separate drives. The high detached garage is skewed
// to the second approach, leaving a broad concrete turn at the cul-de-sac.
import {turn,shift,white,shingle,concrete,gable,hip,shrub,rail,shedRoof} from './kit.js'
import {shell,windowBay,door,stoop,gutter,chimney,grille,bay} from './lloydKit.js'
import {surface} from '../pavement.js'

function crossGable(m,b,near){
  const wall=0xeadabe,roof=0x796657,tint=0x704238
  m.place(b)
  if(!near){
    shell(m,b,-4.472,-2.104,17.132,8.588,3.091,5.173,wall,16,roof)
    shell(m,b,6.154,-.483,10.868,11.51,3.032,5.703,0xe9d5b2,16,0x796454,'front')
    chimney(m,4.926,-1.654,4.628,5.983,0x916553)
    stoop(m,-1.61,2.19,3.64,1.826,.282)
    shedRoof(m,-3.6,.416,4.253,2.141,2.681,3.073,shingle,roof,white)
    for(const x of [-3.371,.174])m.box(x,.203,3.828,.143,2.464,.143,white)
  }else{
    for(const x of [.859,11.45])gutter(m,x,5.272,3.02)
    gutter(m,-12.87,2.19,3.075)
    grille(m,6.154,4.501,5.356,1.468)
    for(const x of [-3.371,.174])m.box(x,.267,3.828,.269,.597,.269,0xb6a084)
    for(const x of [1.54,3,4.59,7.54,9.27,10.8])shrub(m,x,6.064,.53+.108*Math.sin(x),.654+.115*Math.sin(x*4))
    for(const x of [-5.67,-4.35])shrub(m,x,2.975,.594,.78)
  }
  door(m,near,-1.61,2.19,tint,.282)
  for(const x of [-10.6,-5.12])windowBay(m,near,x,2.19,1.727,tint,1.014,1.429)
  for(const x of [3.24,8.856])windowBay(m,near,x,5.272,2.389,tint,.967,1.454)
  m.place(shift(b,-13.038,-2.104,-turn))
  windowBay(m,near,-2.084,0,.961)
  door(m,near,1.43,0,0xa69a87,.125)
  if(!near)stoop(m,1.43,0,1.49,.679,.125)
  m.place(shift(b,11.588,-.483,turn))
  for(const x of [-3.41,0,3.41])windowBay(m,near,x,0,1.174,0,.94,1.405)
  m.place(shift(b,0,-6.398,Math.PI))
  for(const x of [1.18,4.66,10.12])windowBay(m,near,x,0,1.367)
  m.place(shift(b,6.154,-6.238,Math.PI))
  for(const x of [-2.88,2.68])windowBay(m,near,x,0,1.418)
}

const timber=0xab815f
function cottage(m,b,near){
  const wall=0xe9ded1,roof=0x76655b,paint=0x58473d
  m.place(b)
  if(!near){
    shell(m,b,-.515,.01,9.364,8.424,3.16,6.128,wall,16,roof)
    stoop(m,-.631,4.222,3.541,1.611,.302)
    gable(m,-.631,4.076,3.844,4.084,2.829,1.036,0x79685f,wall,white,16)
    for(const x of [-2.151,.89])m.box(x,.294,5.644,.144,2.565,.144,white)
    // Lower rear roof, wide dormer and wooden deck.
    m.box(-.515,-.049,-5.155,9.352,2.964,2.09,wall,16)
    shedRoof(m,-5.425,4.389,-3.805,-6.47,3.584,2.96,shingle,roof,white)
    m.box(-.637,3.449,-2.987,3.921,1.526,2.539,wall,16)
    gable(m,-.637,-2.559,4.194,3.734,4.952,1.019,0x756459,wall,white,16)
    m.box(-.17,-.041,-7.907,9.371,.549,3.505,timber,72,72)
    for(let i=0;i<3;i++)m.box(-2.64,-.045,-9.814-i*.333,2.066,.43-.121*i,.342,timber,72)
  }else{
    for(const x of [-5.03,4.01])gutter(m,x,4.222,3.131)
    for(const x of [-4.748,-2.849,1.519,3.532])shrub(m,x,4.91,.445,.605)
    grille(m,-.631,3.168,5.984,.923)
    for(const x of [-2.151,.89]){
      m.box(x,.302,5.644,.315,.791,.315,0xbb9c7e)
      m.box(x,2.588,5.644,.256,.233,.256,white)
    }
    rail(m,1.396,.508,-9.555,6.066,.888,timber,.283)
    rail(m,-4.28,.508,-9.555,.973,.888,timber,.27)
    m.place(shift(b,4.416,-7.888,turn))
    rail(m,0,.508,0,3.324,.88,timber,.289)
    m.place(b)
  }
  door(m,near,-.631,4.222,0x694136,.302)
  for(const x of [-3.598,2.589])windowBay(m,near,x,4.222,1.614,paint,.943,1.566)
  for(const s of [-1,1]){
    m.place(shift(b,-.515+s*4.682,.01,s*turn))
    for(const x of [-2.487,1.963])windowBay(m,near,x,0,1.108,paint)
    windowBay(m,near,0,.089,1.185,0,3.53,1.411)
    if(near)grille(m,0,5.18,.111,.871)
  }
  m.place(shift(b,-.637,-4.2565,Math.PI))
  windowBay(m,near,0,0,2.321,0,3.784,1.014)
  m.place(shift(b,0,-6.2,Math.PI))
  door(m,near,2.478,0,0x918575,.508)
  windowBay(m,near,-1.467,0,2.771,0,1.278,1.298)
  garden(m,b,near)
}

const rails=[[-13.65,-31.391,27.18,-.062],[-30.379,-21.35,22.673,1.288]]
function garden(m,b,near){
  m.place(b)
  // A clipped pool cover sits just proud of the coping.
  const x=-12.992,z=-8.814,edge=0xbfb4a4
  if(!near){
    const corners=[[-5.678,-1.647],[-4.73,-2.649],[4.73,-2.649],[5.678,-1.647],
      [5.678,1.647],[4.73,2.649],[-4.73,2.649],[-5.678,1.647]]
    for(let i=0;i<8;i++){
      const [u,v]=corners[i],[p,q]=corners[(i+1)%8]
      m.face([x,.094,z],[x+p,.094,z+q],[x+u,.094,z+v],null,0,0x254749)
      m.face([x+u,.094,z+v],[x+p,.094,z+q],[x+p*1.061,.073,z+q*1.084],[x+u*1.061,.073,z+v*1.084],null,concrete,edge)
    }
    // Timber pavilion and open yard. The long fence stops at the garage.
    m.box(-21.11,-.044,-15.92,4.071,.237,4.087,timber,72,72)
    hip(m,-21.11,-15.92,4.351,4.338,2.587,1.259,0x887864,shingle,timber)
    for(const dx of [-1.739,1.739])for(const dz of [-1.739,1.739])m.box(-21.11+dx,.18,-15.92+dz,.158,2.268,.158,0x895f47)
  }else{
    for(let i=-4;i<=4;i++)m.box(x+i*1.088,.098,z,.043,.012,5.576,0x667771)
    for(const s of [-1,1])m.box(x,.097,z+s*1.445,11.738,.012,.055,0x72847c)
    rail(m,-21.11,.194,-17.642,3.466,.88,timber,.308)
  }
  for(const [u,v,w,a] of rails){
    m.place(shift(b,u,v,a))
    if(!near)m.box(0,-.038,0,w,1.683,.131,0x544c43,72)
    else{
      for(let i=0;i<=10;i++)m.box((i/10-.5)*w,-.04,0,.151,1.786,.196,0x50493e)
      m.box(0,1.647,0,w,.064,.167,0x716357)
    }
  }
}

function doubleGarage(m,b,near){
  const wall=0xe1dbce,roof=0x705b4d
  m.place(b)
  if(!near){
    shell(m,b,-.194,-.69,10.072,12.128,3.238,6.598,wall,16,roof,'front')
    m.box(-.194,2.781,5.49,9.87,.137,.408,white)
  }else{
    for(const x of [-5.028,4.643])gutter(m,x,5.374,3.22)
    grille(m,-.194,5.371,5.451,1.214)
    for(const x of [-1.417,1.015])windowBay(m,false,x,5.451,1.17,0,3.505,1.092)
  }
  for(const x of [-2.559,2.166])bay(m,near,x,5.374,3.942,2.479,0xc7b8a5,true)
  m.place(shift(b,4.842,-.69,turn))
  door(m,near,-3.633,0,0x7f7264,.141)
  if(!near)stoop(m,-3.633,0,1.617,.894,.141)
  for(const x of [.471,3.804])windowBay(m,near,x,0,1.413,0,1.11,1.126)
  m.place(shift(b,-5.23,-.69,-turn))
  for(const x of [-3.858,.01,3.858])windowBay(m,near,x,0,1.306,0,1.322,1.011)
}

export const lloydSouth=[
  {x:194.3,z:-130.11,angle:2.80022,open:true,draw:crossGable,
    collide(solid,post){
      solid(-4.472,-2.104,17.132,8.588)
      solid(6.154,-.483,10.868,11.51)
      for(const x of [-3.371,.174])post(x,3.828,.106)
    },
    plan({area,patch}){
      patch([[-12.387,2.19],[-6.451,2.19],[-6.557,9.923],[-12.12,10.575]],-.014,0x898481,surface.old)
      patch([[-12.12,10.575],[-6.557,9.923],[-5.161,11.835],[-13.268,12.823]],-.008,0xbdb3a5,surface.stone)
      area(-4.417,4.941,5.766,1.265,0,0xb8af9f,surface.stone,.008)
      area(6.238,5.946,10.427,1.36,0,0x81704f,surface.old,-.009)
    }},
  {x:226.54,z:-120.81,angle:2.90316,open:true,draw:cottage,
    collide(solid,post){
      solid(-.515,-.931,9.364,10.422)
      for(const x of [-2.151,.89])post(x,5.644,.134)
      solid(4.416,-7.888,.068,3.346)
      solid(1.396,-9.555,6.088,.072)
      solid(-4.28,-9.555,1.012,.072)
      solid(-21.11,-17.642,3.484,.077)
      solid(-12.992,-8.814,10.432,5.162)
      solid(-12.992,-8.814,11.328,3.234)
      for(const dx of [-1.739,1.739])for(const dz of [-1.739,1.739])post(-21.11+dx,-15.92+dz,.119)
      for(const [u,v,w,a] of rails)solid(u,v,w,.146,a)
    },
    plan({area,patch}){
      const stone=0xc6bfaf
      patch([[-29.711,-5.153],[-7.41,-5.153],[-7.02,2.361],[-32.252,2.361]],-.014,stone,surface.stone)
      patch([[-32.252,2.361],[-7.02,2.361],[-8.11,10.87],[-25.218,10.87]],-.014,stone,surface.stone)
      patch([[-25.218,10.87],[-8.11,10.87],[-7.079,12.236],[-18.117,14.057]],-.014,stone,surface.stone)
      area(-14.346,-8.687,19.68,8.558,0,0xcdc3b0,surface.stone,-.009)
      area(-6.442,-6.27,3.331,7.25,0,stone,surface.stone,-.006)
      area(-4.34,6.56,8.384,1.16,0,stone,surface.stone,.014)
      for(const x of [-18.87,-13.161])area(x,4.127,.035,13.132,0,0xa39a8d,surface.paint,-.005)
      for(const z of [.71,5.523])area(-16.192,z,16.897,.035,0,0xa39a8d,surface.paint,-.004)
    }},
  {x:251.01,z:-110.25,angle:-2.46552,open:true,draw:doubleGarage,
    collide(solid){solid(-.194,-.69,10.072,12.128)},
    plan({area}){
      area(-.194,6.845,10.77,3.161,0,0xc7bdad,surface.stone,-.006)
      area(-6.776,.967,3.34,10.991,0,0xbcb4a5,surface.stone,-.011)
    }}
]
