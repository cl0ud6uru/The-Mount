// Meadowview's southwest side. One gray hip continues over a low carport.
// Next door a white sunroom and a timber landing share the rear wall.
import {shift,turn,white,shingle,hip,glass,concrete,rail,shrub,panes,shedRoof} from './kit.js'
import {shell,windowBay,door,stoop,gutter,bay,grille,chimney} from './lloydKit.js'
import {surface} from '../pavement.js'
const grey=0x8a8e90,ink=0x4e4e4d
function shelter(m,b,near){
  m.place(b)
  if(!near){
    // The outer end of the roof is open at the driveway, with narrow piers.
    m.box(-2.512,-.048,-.423,13.273,.367,8.985,0x999387,concrete)
    m.box(-2.512,.299,-.423,13.232,2.367,8.928,0xede7d9,16)
    hip(m,-1.971,-.36,15.259,10.079,2.871,1.93,grey,shingle)
    shedRoof(m,3.811,9.544,4.339,-5.33,2.731,2.982,shingle,0x86898a,white)
    m.box(6.701,2.61,4.234,5.635,.147,.132,white)
    m.box(6.755,-.042,-.388,5.451,.102,9.653,0xaaa798,concrete)
    for(const z of [-4.967,-.382,4.099]){
      m.box(9.287,-.043,z,.161,z<0?2.838:2.666,.161,white)
      m.box(9.287,-.036,z,.348,.734,.344,0x9f8870,80)
    }
    hip(m,-3.339,4.341,4.473,3.698,2.582,.875,0x868a8c,shingle)
    stoop(m,-3.339,4.041,4.008,1.756,.267)
    for(const x of [-5.179,-1.499])m.box(x,.24,5.609,.155,2.272,.156,white)
    chimney(m,-.278,-1.815,3.711,4.97,0x998278)
  }else{
    for(const x of [-9.031,3.977])gutter(m,x,4.041,2.727)
    for(const x of [-8.646,-7.479,-6.399,-.574,.626,1.896,3.095])shrub(m,x,4.721,.433,.697)
    for(const z of [-4.967,-.382,4.099])m.box(9.287,.691,z,.375,.057,.376,white)
    for(const x of [-5.179,-1.499])m.box(x,2.257,5.609,.244,.154,.244,white)
    m.box(5.696,2.562,4.288,.538,.133,.198,ink)
  }
  windowBay(m,near,-7.313,4.041,2.407,0x42484a,.951,1.369)
  windowBay(m,near,1.822,4.041,1.365,0x42484a,1.042,1.289)
  door(m,near,-3.39,4.041,0x604c39,.267)
  m.place(shift(b,4.104,0,turn))
  door(m,near,-.878,0,0xc4c5b8,.158)
  if(!near)stoop(m,-.878,0,1.384,.643,.17)
  m.place(shift(b,-9.128,0,-turn))
  for(const x of [-2.389,1.743])windowBay(m,near,x,0,1.464)
  m.place(shift(b,0,-4.887,Math.PI))
  for(const x of [-1.988,1.793,5.898])windowBay(m,near,x,0,1.694)
}
function porch(m,b,near){
  const roof=0x46464c,tint=0xe9e8df
  if(!near){
    shell(m,b,.327,1.352,17.513,9.433,2.591,4.116,tint,16,roof,'hip')
    shell(m,b,2.886,6.752,4.226,1.689,2.464,3.069,tint,16,0x4b4b50,'hip')
    hip(m,.721,6.604,4.854,3.571,2.549,.769,roof,shingle)
    stoop(m,-.463,6.0685,2.794,1.96,.215)
    m.box(-1.627,.194,7.823,.141,2.241,.145,white)
    // Glazed rear enclosure, shed roof and adjacent deck.
    m.box(-.396,-.045,-5.144,6.53,.534,3.667,0xcfc9bb,16)
    m.box(-.396,.481,-5.144,6.502,2.141,3.641,0xe2e1d9)
    shedRoof(m,-3.839,3.065,-3.235,-7.151,2.864,2.605,0,0xece9e1,white)
    m.box(5.211,-.041,-5.685,4.732,.483,4.449,0xab8b6e,4,4)
    m.box(5.693,-.038,-8.188,1.395,.328,.556,0x957459,4,4)
    m.box(5.693,-.041,-8.634,1.398,.18,.356,0x98785b,4,4)
    // Lightweight shelter with a low pyramidal top.
    hip(m,5.195,-6.013,3.944,3.928,2.789,.709,0xc7a8a0,0,0x9a8277)
    for(const x of [3.377,7.013])for(const z of [-4.229,-7.789])
      m.box(x,.422,z,.088,2.347,.089,0x635950)
  }else{
    m.place(b)
    rail(m,3.862,.431,-7.821,2.168,.916,0x967256)
    rail(m,6.999,.437,-7.821,1.033,.915,0x957558)
    m.place(shift(b,7.528,-5.731,turn))
    rail(m,0,.432,0,4.301,.914,0x947153)
    m.place(b)
    for(const x of [-8.283,8.891])gutter(m,x,6.0685,2.578)
    for(const x of [1.265,2.514,3.986])shrub(m,x,8.123,.404,.517)
  }
  door(m,near,-.432,6.0685,0x343c42,.215,false)
  windowBay(m,near,2.937,7.5965,2.461,0,.83,1.362)
  for(const x of [-6.407,-3.554,6.823])windowBay(m,near,x,6.0685,1.209,0x3c4242,.942,1.22)
  m.place(shift(b,0,-3.3645,Math.PI))
  door(m,near,-4.633,0,0x66534a,.437,false)
  windowBay(m,near,5.659,0,1.297)
  m.place(shift(b,-8.4295,1.371,-turn))
  windowBay(m,near,-1.454,0,1.086)
  door(m,near,1.457,0,0xc9c8bc,.156)
  if(!near)stoop(m,1.457,0,1.419,.712,.156)
  m.place(shift(b,9.0835,1.174,turn))
  windowBay(m,near,-1.736,0,1.638)
  windowBay(m,near,1.902,0,1.491)
  if(!near){
    m.place(shift(b,-.396,-6.968,Math.PI))
    panes(m,0,.767,.061,6.158,1.668,6,white,2,glass)
    m.place(shift(b,-3.65,-5.158,-turn))
    panes(m,0,.767,.067,3.244,1.668,3,white,2,glass)
    m.place(shift(b,2.864,-5.147,turn))
    door(m,false,-.713,.042,0x9fa19c,.439,false)
    windowBay(m,false,.874,.041,1.646,0,.817,1.605)
  }
}
function drivewayGarage(m,b,near){
  if(!near){
    shell(m,b,-.454,-.561,6.497,6.414,2.231,3.29,0xe2ded7,16,0x777b7e,'front')
    m.box(-.453,3.173,-.879,.418,.412,.402,0x74716e)
    m.box(-.453,3.556,-.879,.622,.061,.608,0x424343)
  }else{
    m.place(b)
    grille(m,-.459,2.608,2.729,.839)
    for(const x of [-3.488,2.544])gutter(m,x,2.646,2.273)
  }
  bay(m,near,-.454,2.646,5.178,2.016,0x4a4a4a,true)
  m.place(shift(b,2.7945,-.56,turn))
  door(m,near,-1.587,0,0xc3c5bd,.043,false)
}
export const meadowWest=[
 {x:207.27,z:-377.91,angle:2.39236,open:true,draw:shelter,
  collide(solid,post){
    solid(-2.512,-.423,13.232,8.928)
    for(const z of [-4.967,-.382,4.099])post(9.287,z,.189)
    for(const x of [-5.179,-1.499])post(x,5.609,.122)
  },
  plan({patch,area}){
    patch([[4.112,4.262],[9.336,4.245],[9.012,19.653],[4.601,19.823]],-.013,0xa59780,surface.gravel)
    area(6.791,11.456,2.181,14.593,.016,0xb9b3a0,surface.stone,-.008)
    area(2.008,6.793,8.526,1.048,0,0xc9c0ab,surface.stone,-.007)
    area(-2.804,6.685,2.146,1.267,0,0xc5bcae,surface.stone,-.009)
  }},
 {x:221.57,z:-362.52,angle:2.42495,open:true,draw:porch,
  collide(solid,post){
    solid(.327,1.352,17.513,9.433)
    solid(2.886,6.752,4.226,1.689)
    solid(-.396,-5.144,6.53,3.667)
    post(-1.627,7.823,.09)
    for(const x of [3.377,7.013])for(const z of [-4.229,-7.789])post(x,z,.086)
    solid(3.862,-7.821,2.168,.089);solid(6.999,-7.821,1.033,.089)
    solid(7.528,-5.731,.088,4.301)
  },
  plan({patch,area}){
    area(-6.051,8.447,11.868,1.052,0,0xbfb6a4,surface.stone,.008)
    area(-9.598,5.492,1.177,6.451,0,0xc0b7a7,surface.stone,.004)
    area(-10.421,2.62,3.031,1.339,0,0xb6b2a6,surface.stone,.002)
  }},
 {x:232.37,z:-352.06,angle:2.50727,open:true,draw:drivewayGarage,
  outline:[-.454,-.561,6.497,6.414],
  collide(solid){solid(-.454,-.561,6.497,6.414)},
  plan({patch}){
    patch([[-3.742,2.493],[3.068,2.493],[3.011,6.283],[-2.654,6.656]],-.012,0x74767a,surface.old)
    patch([[-2.654,6.656],[3.011,6.283],[4.614,19.011],[-.23,19.391]],-.012,0x737578,surface.old)
    patch([[-.23,19.391],[4.614,19.011],[6.416,23.591],[-1.459,22.742]],-.012,0x767779,surface.old)
  }}
]
