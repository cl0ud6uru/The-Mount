// West Street. The double return in the road graph still carries traffic.
// The two old house outlines north of the drive are open grass in the survey.
import {turn,shift,metal,white,concrete,shedRoof} from './kit.js'
import {shell,windowBay,door,gutter,bay,grille} from './lloydKit.js'
import {surface} from '../pavement.js'

function whiteRoof(m,b,near){
  m.place(b)
  if(!near){
    shell(m,b,-.236,.415,9.925,9.822,2.871,4.417,0xe6e8e6,63,0xededeb,'front',metal,0xdbdedb)
    m.box(-.236,2.647,5.375,9.858,.14,.123,0xb7bbb9)
    m.box(-.236,-.045,-4.701,9.598,.256,.471,0xb7b1a7,concrete,concrete)
  }else{
    for(const x of [-5.028,4.533])gutter(m,x,5.326,2.847)
    grille(m,-.225,3.408,5.398,1.12)
  }
  bay(m,near,-1.158,5.326,6.687,2.342,0xd8d9d3,true)
  door(m,near,3.291,5.326,0x68767a,.071,false)
  for(const s of [-1,1]){
    m.place(shift(b,-.236+s*4.9625,.415,s*turn))
    windowBay(m,near,.218,0,1.347,0,1.352,.938)
    if(s===1)windowBay(m,near,-2.894,0,1.125,0,1.38,.895)
  }
}

function timberRoof(m,b,near){
  const cedar=0xb6875f
  m.place(b)
  if(!near){
    shell(m,b,-.139,-.13,12.104,11.673,3.105,4.779,cedar,72,0xe3e4e2,'front',metal)
    m.box(-.139,2.81,5.744,12.119,.171,.137,white)
    // A shallow open lean-to projects into the back corner of the yard.
    m.place(shift(b,5.913,2.638,turn))
    shedRoof(m,-2.473,2.473,2.524,-.103,2.263,2.879,metal,0xe1e2e1,white)
    for(const x of [-2.203,2.203])m.box(x,-.043,2.274,.147,2.342,.147,0x7e624a)
    m.place(b)
  }else{
    for(const x of [-6.036,5.779])gutter(m,x,5.7065,3.032)
    grille(m,.095,3.696,5.794,1.261)
    for(const x of [-5.989,-.284,5.722])m.box(x,.259,5.796,.118,2.55,.139,0x815d42)
  }
  for(const x of [-3.128,2.686])bay(m,near,x,5.7065,4.63,2.49,0xbfa58d)
  m.place(shift(b,-6.191,-.13,-turn))
  for(const x of [-3.27,.052,3.399])windowBay(m,near,x,0,1.38,0,1.482,.963)
  m.place(shift(b,5.913,-.13,turn))
  door(m,near,-2.709,0,0x625041,.066,false)
  windowBay(m,near,2.915,0,1.172,0,1.318,.967)
  m.place(shift(b,-.139,-5.9665,Math.PI))
  if(near)grille(m,0,3.58,.092,1.14)
  door(m,near,2.278,0,0x745942,.117,false)
  windowBay(m,near,-2.824,0,1.363,0,1.301,.928)
}

export const westLot=[
  {x:300.94,z:-140.46,angle:-.30728,cleared:true,open:true,draw(){}},
  {x:326.04,z:-130.58,angle:-.16382,cleared:true,open:true,draw(){}},
  {x:307.58,z:-107.79,angle:2.53679,rotation:-turn,open:true,draw:whiteRoof,
    collide(solid){solid(-.236,.415,9.925,9.822)},
    plan({area,patch}){
      const gravel=0xb4aa98
      patch([[-5.749,5.211],[5.212,5.211],[4.984,10.895],[-5.727,10.895]],-.013,gravel,surface.gravel)
      patch([[-5.727,10.895],[4.984,10.895],[2.271,22.167],[-4.72,22.167]],-.013,gravel,surface.gravel)
      patch([[-2.216,22.167],[2.271,22.167],[3.912,34.174],[.464,34.174]],-.013,gravel,surface.gravel)
      patch([[.464,34.174],[3.912,34.174],[5.659,42.271],[.78,43.79]],-.013,gravel,surface.gravel)
      // A pair of shallow wheel marks, aligned with the straighter run.
      for(const x of [1.509,3.217])area(x,34.382,.327,15.16,.143,0xaca08f,surface.gravel,-.006)
    }},
  {x:314.37,z:-90.03,angle:2.567,open:true,draw:timberRoof,
    collide(solid,post){
      solid(-.139,-.13,12.104,11.673)
      for(const t of [-2.203,2.203])post(8.187,2.638+t,.108)
    },
    plan({area}){
      area(-.113,6.133,12.34,1.021,0,0xbbb09e,surface.stone,-.007)
      area(7.263,3.503,2.813,6.355,0,0xafa99f,surface.stone,-.009)
    }}
]
