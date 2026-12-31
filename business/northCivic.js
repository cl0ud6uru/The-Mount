// Three independent sites along N Bardstown Road. Every model faces its
// local +Z. The Post Office sits on the opposite side from Station 1.
import {shift,turn,white,black,iron,steel,brick,concrete,stone,metal,shingle,glass,
  flat,flagpole,bollard,vent,board,pylon,panes,entrance,courses,panel,shrub} from './kit.js'
import {partsFrame,partsWalls,partsService,partsShell,partsContact,partsApron} from './bardstown/partsWash.js'
import {type} from './lettering.js'
import {finish} from './village/finishes.js'
import {sculpture} from '../sissyPatio.js'
import {surface} from '../pavement.js'

const cream=0xece5d8,aluminum=0xc5c5bf,ash=0xb7b0a4,dark=0x232325,asphalt=0x7a7774,
  concretePad=0xb9b4a9,stoneGray=0x817d76,amber=0xe7b339

function utilityDoor(m,x,z,tint=steel){
  m.box(x,.012,z,1.23,2.367,.091,iron)
  m.box(x,.072,z+.043,1.109,2.26,.069,tint)
  m.box(x+.413,1.016,z+.1,.139,.05,.087,aluminum)
  m.box(x,2.626,z+.084,.292,.141,.178,black)
  m.box(x,2.599,z+.126,.211,.033,.135,cream)
}
function wheelStop(m,x,z,w=1.932,color=ash){
  m.box(x,.007,z,w,.115,.166,color,concrete)
}

// 645 N Bardstown. The survey key stays at the original routing point. The
// building sits west of the parking row with a cutout at the service end.
const brickRed=0x9e5f4b,bronze=0x392a25,roofBrown=0x74574c,mailBlue=0x1d4172
const postalKey={x:-310.37,z:-391.75,angle:1.92539}
const inset={x:-3.354,z:1.012,angle:-.015}
const mailFrame=b=>shift(b,inset.x,inset.z,inset.angle)
const postalWalls=[[-9.19,-11.432],[0,-11.432],[0,-17.694],[9.19,-17.694],[9.19,14.906],[-9.19,14.906]]
function footprint(b,walls){
  return walls.map(([u,v])=>{
    const {x,z}=shift(b,u,v)
    return [x,z]
  })
}

function postalRoof(m){
  // The building has long shallow pitches on each side of a white flat
  // centre. Shorter hips over the lobby and dock face opposite directions.
  const w=9.545,l=4.279,y=4.031,Y=6.624,f=15.287,F=17.481,r=-11.761,R=-18.041,k=-15.142
  const a=[-w,y,F],b=[0,y,F],c=[w,y,f],d=[w,y,R],e=[0,y,R],g=[-w,y,r]
  const A=[-l,Y,f],B=[0,Y,f],C=[l,Y,f],D=[l,Y,k],E=[0,Y,k],G=[-l,Y,r]
  for(const s of [-1,1]){
    const front=s<0?F:f,back=s<0?r:R
    m.box(s*w/2,3.274,(front+back)/2,w,y-3.274,front-back,cream,16,3,true)
    m.box(s*w/2,y-.095,s<0?front:back,w+.024,.106,.082,bronze)
    m.box(s*w,y-.095,(front+back)/2,.089,.106,front-back+.036,bronze)
    const z=s<0?r-.022:f+.022
    m.face([s*l,Y-.054,z],[s*w,y-.058,z],[s*w,y+.036,z],[s*l,Y+.036,z],0,0x9a8a79)
  }
  m.face(a,b,B,A,finish.shingle,roofBrown)
  m.face(g,a,A,G,finish.hip,roofBrown)
  m.face(c,d,D,C,finish.hip,0x654c47)
  m.face(d,e,E,D,finish.shingle,roofBrown)
  m.face(A,B,[0,Y,r],G,3,white)
  m.face(B,C,D,E,3,white)
  // Vertical cream infill under the roofline at the ends of the two hips.
  m.face([0,y,f],c,C,B,16,cream)
  m.face([0,y,r],g,G,[0,Y,r],16,cream)
  m.face(b,[0,y,f],B,null,16,cream)
  m.face(e,[0,y,r],[0,Y,r],E,16,cream)
  for(const [x,v] of [[-l,r],[l,k]]){
    m.box(x,Y-.031,(f+v)/2,.106,.076,f-v+.094,ash)
  }
  m.box(0,Y-.026,f,2*l+.079,.074,.107,0xc7b89f)
  m.box(l/2,Y-.025,k,l+.051,.068,.106,ash)
  for(let i=1;i<23;i++){
    const t=i/23,width=w+(l-w)*t
    m.box(width/2,y+(Y-y)*t,f+.016,width,.022,.035,0xcabca3)
  }
}
function postName(c,w,h){
  type(c,'UNITED  STATES  POST  OFFICE',w*.5,h*.277,w*.983,h*.434,'#281e1b')
  type(c,'MOUNT  WASHINGTON,  KENTUCKY    40047',w*.495,h*.792,w*.949,h*.232,'#281e1b')
}
function postalEagle(c,w,h){
  c.fillStyle='#eef5fa';c.fillRect(0,0,w,h)
  c.save();c.scale(w/100,h/90)
  c.fillStyle='#18447e';c.beginPath()
  c.moveTo(21,5);c.lineTo(95,5);c.lineTo(78,85);c.lineTo(5,85);c.fill()
  c.fillStyle='#fcfcf5';c.beginPath()
  c.moveTo(15,24);c.lineTo(70,25);c.quadraticCurveTo(88,25,86,41)
  c.lineTo(62,43);c.lineTo(13,72);c.lineTo(45,43)
  c.lineTo(73,36);c.lineTo(59,35);c.lineTo(50,30);c.fill()
  c.restore()
}
const mailBox=[-6.921,35.161],flag=[-14.117,22.865]
function collectionBox(m,b){
  const [x,z]=mailBox
  m.box(x,.009,z,.642,1.133,.652,mailBlue)
  const p=(a,d)=>[x+.321*Math.cos(a),1.128+.321*Math.sin(a),z+d]
  for(let j=0;j<12;j++){
    const u=Math.PI*j/12,v=Math.PI*(j+1)/12
    m.face(p(u,.326),p(v,.326),[x,1.127,z+.326],null,0,mailBlue)
    m.face(p(v,-.326),p(u,-.326),[x,1.127,z-.326],null,0,mailBlue)
    m.face(p(u,.326),p(u,-.326),p(v,-.326),p(v,.326),0,mailBlue)
  }
  m.sign(x,.578,z+.332,.271,.242,postalEagle)
  m.box(x-.425,1.24,z,.465,.065,.593,mailBlue)
  for(const side of [-1,1]){
    const t=z+.285*side
    const face=[[x-.651,1.269,t],[x-.304,.882,t],[x-.236,1.269,t]]
    m.face(...(side>0?face:face.reverse()),null,0,mailBlue)
  }
  m.place(shift(b,x-.326,z,-turn))
  m.box(0,1.007,.031,.492,.181,.056,dark)
  m.sign(0,.663,.013,.384,.218,{text:'COLLECTION',sub:'MAIL',paper:'#f4f3eb',ink:'#163352'})
  m.place(b)
}
const cooling=[-7.416,-5.902,-4.383]
const dockColumns=[5.383,9.062]
const accessible=[-4.698,2.676]
function postalDock(m,f){
  // The side of the loading bay steps out past the shorter brick wall.
  // Its low canopy is independent of the hip above the back of the office.
  m.place(shift(f,0,-11.432,Math.PI))
  courses(m,4.595,.011,.015,9.174,3.277,brickRed)
  for(const x of cooling){
    vent(m,-x,.027,.892,.971,.944,.868)
    m.box(-x,.826,.118,.091,1.788,.099,aluminum)
    m.box(-x,1.557,.194,.284,.475,.177,steel)
  }
  m.place(shift(f,0,-14.563,-turn))
  courses(m,0,.025,.014,6.254,3.271,brickRed)
  m.place(shift(f,0,-17.694,Math.PI))
  courses(m,-4.595,.011,.015,9.177,3.275,brickRed)
  utilityDoor(m,-2.368,.089,bronze)
  m.box(-7.204,.634,.07,3.394,2.643,.097,iron)
  m.box(-7.204,.714,.144,3.161,2.471,.074,ash,5)
  m.box(-7.215,-.022,1.727,4.344,.709,3.621,ash,concrete,concrete)
  m.box(-7.218,3.282,1.741,4.597,.132,3.815,0x76645b,3,shingle)
  for(const x of dockColumns){
    m.box(-x,.654,3.293,.117,2.719,.116,bronze)
    m.box(-x,.624,3.448,.178,.261,.198,amber)
  }
  for(let i=0;i<4;i++)m.box(-4.63,-.03,1.661+i*.314,1.102,.571-i*.132,.327,concretePad,concrete,concrete)
  m.box(-4.63,-.033,.719,1.131,.718,1.517,concretePad,concrete)
  const {rod}=sculpture(m,-4.139,0)
  for(const [z,h] of [[.157,1.657],[1.47,1.657],[2.783,1.032]])
    m.box(-4.139,h-1.021,z,.058,1.021,.054,amber)
  rod([0,1.653,.157],[0,1.653,1.47],.035,.035,amber)
  rod([0,1.653,1.47],[0,1.032,2.783],.035,.035,amber)
}
function postOffice(m,b,near){
  const f=mailFrame(b)
  m.place(f)
  if(!near){
    m.box(-4.595,-.044,1.737,9.19,3.318,26.338,brickRed,brick)
    m.box(4.595,-.044,-1.394,9.19,3.318,32.6,brickRed,brick)
    courses(m,0,.012,14.928,18.369,3.278,brickRed)
    postalRoof(m)
    // The glazing sits entirely under the projecting brown half of the hip.
    for(const x of [-7.933,-3.877,7.831])panes(m,x,.382,15.006,1.026,2.893,1,bronze,1,glass)
    panes(m,-1.575,.147,15.015,3.042,3.141,3,bronze)
    entrance(m,-1.665,.055,15.095,1.148,2.854,bronze,false)
    m.box(-1.575,2.768,15.094,3.029,.064,.107,bronze)
    m.box(-3.221,.043,14.991,.192,3.235,.376,brickRed,brick)
    m.sign(2.789,2.132,14.986,3.968,.477,postName)
    m.sign(-1.665,1.763,15.187,.367,.252,postalEagle)
    m.box(-8.614,3.515,17.516,.161,.141,.142,aluminum)
    for(const s of [-1,1]){
      const d=s<0?26.338:32.6
      m.place(shift(f,s*9.19,0,s*turn))
      courses(m,-s*(14.906-d/2),.017,.019,d-.011,3.266,brickRed)
      for(const z of [14.536,14.906-d/2,15.308-d])
        m.box(-s*z,.037,.058,.093,3.29,.092,bronze)
    }
    postalDock(m,f)
    m.place(b)
    flagpole(m,b,...flag,8.553,-.347)
    collectionBox(m,b)
    return
  }
  const {rod}=sculpture(m,-3.046,15.552)
  rod([0,.023,0],[0,.953,0],.207,.207,0xb44733,9)
  rod([0,.951,0],[0,1.119,0],.182,.077,0xb44733,9)
  m.box(6.04,1.48,14.973,.592,.622,.057,cream)
  for(const x of accessible){
    m.box(x,.035,16.431,.051,2.04,.047,steel)
    board(m,x,1.817,16.462,.305,.495,{text:'P',sub:'ACCESSIBLE',paper:'#275187'},white,.046)
  }
  for(const [x,w]of [[-6.956,4.494],[4.64,8.942]]){
    m.box(x,.017,15.672,w,.054,1.316,0x503932)
    const n=Math.floor(w/.972)
    for(let i=0;i<n;i++)shrub(m,x+w*((i+.5)/n-.5),15.774,.23,.271+i%2*.072,.069)
  }
  for(const x of [4.989,7.956])wheelStop(m,x,18.834)
  for(const z of [-12.155,-5.153,1.864,9.923])m.box(5.188,6.092,z,.171,.362,.166,steel)
  m.box(-8.682,4.321,-8.29,.182,.453,.192,aluminum)
  m.place(b)
  m.box(-6.274,.017,35.419,.051,1.171,.051,steel)
  m.box(-6.274,.77,35.428,.28,.402,.038,aluminum)
}
const postal={
  ...postalKey,draw:postOffice,open:true,
  revision:{p:footprint(mailFrame(postalKey),postalWalls),height:6.624,roofColor:roofBrown},
  collide(solid,post){
    const box=(x,z,w,d)=>{
      const p=shift(inset,x,z)
      solid(p.x,p.z,w,d,p.angle)
    }
    const pole=(x,z,r)=>{
      const p=shift(inset,x,z)
      post(p.x,p.z,r)
    }
    box(-4.595,1.737,9.19,26.338)
    box(4.595,-1.394,9.19,32.6)
    box(7.215,-19.421,4.344,3.621)
    box(4.139,-19.177,.058,2.688)
    for(const x of cooling)box(x,-12.324,1.101,1.074)
    solid(mailBox[0]-.092,mailBox[1],.843,.656)
    post(...flag,.089);post(-6.274,35.419,.046)
    pole(-3.046,15.552,.214)
    for(const x of accessible)pole(x,16.431,.054)
  },
  plan({area,row,walk,tree,patch}){
    area(3.487,23.727,36.686,14.871,.014,concretePad,surface.stone)
    area(-9.691,35.979,4.855,18.717,-.066,concretePad,surface.stone)
    // The light concrete loop continues behind the collection box.
    patch([[-7.65,30.89],[17.87,30.89],[16.811,35.398],[-7.583,35.398]],-.017,concretePad,surface.stone)
    area(25.107,35.208,7.398,19.246,.019,concretePad,surface.stone)
    area(20.589,23.667,9.729,7.833,.149,concretePad,surface.stone)
    area(14.206,-.627,17.116,44.94,.016,concretePad,surface.stone)
    area(3.684,-22.314,36.759,14.94,0,concretePad,surface.stone)
    area(-7.747,-13.647,10.461,6.793,-.015,concretePad,surface.stone)
    walk(-4.115,17.688,21.715,3.263,-.015)
    walk(6.608,-.972,1.641,34.69,-.015)
    walk(-14.177,20.321,1.807,6.694)
    patch([[-7.711,34.711],[-5.981,34.711],[-5.947,35.463],[-7.712,37.018]],.017,0xc8bfae,surface.stone)
    row(-1.664,22.273,5,-.015,[4],3.022,1)
    row(10.341,.336,8,turn-.015,[0,3,6],2.854)
    row(-1.483,-26.863,6,Math.PI,[0,4],2.87)
    for(const z of [-8.357,-1.852,4.555,10.996,17.254])tree(-15.168,z,4.125+Math.sin(z)*.241)
  }
}


// Station 1. The apparatus are parked inside the bays, so their leading
// bumpers, mirrors and tires remain visible from the concrete apron.
const cherry=0xb52f2d,engineRed=0x9e2423,chrome=0xcdcec9,light=0xf8f8ef,
  windscreen=0x26363f,block=0x715f59,facing=0xe6e4db
const piers=[1.219,5.961,10.703,15.445,20.187]
const apparatus=piers.slice(1).map((p,i)=>[(p+piers[i])/2,[9.987,9.628,8.247,7.287][i]])
function wheel(m,s,z){
  const {rod}=sculpture(m,0,z)
  rod([s*.912,.444,0],[s*1.202,.444,0],.409,.409,0x161517,12)
  rod([s*1.203,.444,0],[s*1.227,.444,0],.234,.22,chrome,10)
  rod([s*1.227,.444,0],[s*1.272,.444,0],.085,.084,steel,8)
}
function fireTruck(m,b,x,z,i,near){
  const truck=shift(b,x,z),rescue=i>1,front=rescue?-1.068:-.037
  m.place(truck)
  if(!near){
    const color=rescue?light:engineRed
    m.box(0,.036,-4.017,2.702,.007,8.531,0x423f39)
    m.box(0,.297,-4.058,2.026,.328,7.993,black)
    m.box(0,.513,-5.499,2.427,rescue?2.509:2.238,5.102,color)
    m.box(0,.983,-5.49,2.439,.211,5.083,rescue?cherry:white)
    m.box(0,.498,-1.51+front*.5,2.359,1.086,2.972+front,color)
    m.box(0,1.485,-1.511+front*.5,2.381,rescue?.977:1.308,2.964+front,light)
    m.box(0,1.578,front,2.269,rescue?.717:1.009,.064,windscreen)
    m.box(0,1.571,front+.036,.064,rescue?.731:1.027,.031,chrome)
    if(rescue){
      m.box(0,.489,-.534,2.186,.891,1.119,white)
      m.box(0,1.34,-.626,2.117,.106,.987,aluminum)
      m.box(0,2.606,-2.91,2.228,.166,.125,cherry)
      m.sign(0,2.864,-2.87,1.732,.191,{text:'RESCUE',ink:'#882326'})
    }else{
      m.box(0,1.313,-1.551,2.402,.132,3.082,cream)
      m.box(0,2.781,-.682,1.982,.23,.294,cherry)
      m.box(0,2.786,-.671,.553,.219,.33,light)
      if(i===1)m.box(0,2.762,-4.391,.957,.451,6.733,aluminum,6)
    }
    m.box(0,.349,.073,2.411,.266,.293,chrome,0,6)
    m.box(0,.614,.036,1.107,.817,.087,steel,6)
    for(const s of [-1,1]){
      m.box(s*.874,.806,.049,.481,.33,.116,chrome)
      m.box(s*.874,.858,.121,.389,.179,.039,light)
      m.box(s*1.003,1.197,.09,.224,.127,.061,amber)
    }
    m.place(b)
    return
  }
  for(const s of [-1,1]){
    for(const t of [-1.362,-6.356])wheel(m,s,t)
    m.box(s*1.294,1.839,front-.093,.144,.334,.149,chrome)
    m.box(s*1.216,1.86,front-.093,.184,.057,.063,steel)
    m.box(s*1.194,1.609,-.858+front, .04,rescue?.653:.912,1.317,windscreen)
    m.box(s*1.224,1.319,-5.587,.03,1.168,4.567,steel,5)
    for(const q of [-3.445,-4.737,-6.151,-7.71])m.box(s*1.245,1.272,q,.063,1.316,.061,chrome)
    const {rod}=sculpture(m,0,0)
    rod([s*.106,1.641,front+.067],[s*.98,1.742,front+.072],.018,.018,black,4)
  }
  for(let j=0;j<8;j++)m.box(0,.661+j*.097,.089,.978,.036,.027,0x343335)
  m.box(0,.402,.242,.294,.144,.051,white)
  for(let i=-2;i<=2;i++)m.box(i*.456,rescue?2.303:2.603,front+.047,.089,.048,.05,amber)
  if(!rescue)m.sign(.876,1.433,.119,.453,.127,{text:'MWFD',ink:'#ffe9a4'})
  m.place(b)
}
function fascia(m,x,y,z,w,h,r){
  const L=x-w*.5,R=x+w*.5
  m.box(x,y,z-r*.5,w-r*2,h,r,facing,0,0,true)
  for(const s of [-1,1]){
    const u=s<0?L+r:R-r
    const p=(i,Y)=>[u+s*r*Math.sin(turn*i/8),Y,z-r+r*Math.cos(turn*i/8)]
    for(let i=0;i<8;i++){
      const ring=[p(i,y),p(i+1,y),p(i+1,y+h),p(i,y+h)]
      m.face(...(s>0?ring:ring.reverse()),0,facing)
      const underside=[[u,y,z-r],p(i+1,y),p(i,y)]
      m.face(...(s>0?underside:underside.reverse()),null,0,facing)
    }
  }
}
function fireStation(m,b,near){
  m.place(b)
  for(const [i,[x,z]]of apparatus.entries())fireTruck(m,b,x,z,i,near)
  if(!near){
    // The offices have a lower roof. The glazed block returns under the
    // two rounded metal fascias and the red round columns.
    flat(m,-13.575,-1.374,23.791,23.237,4.831,block,brick,light)
    // The pale fascia returns along the side of each wing.
    m.box(-25.433,2.527,-1.196,.146,2.248,23.542,facing)
    courses(m,-13.636,.042,10.269,23.494,2.662,block,brick)
    m.box(-13.879,2.527,10.736,22.842,2.25,2.054,facing,0,3,true)
    fascia(m,-13.864,2.527,12.44,22.831,2.248,.792)
    fascia(m,-6.866,2.604,13.211,6.723,1.343,.704)
    m.box(-6.83,2.608,11.888,6.307,1.333,1.273,facing)
    for(const x of [-24.48,-9.706,-3.131,25.42])
      sculpture(m,x,11.945).rod([0,.032,0],[0,x<-4?2.712:3.694,0],.207,.207,cherry,10)
    for(const x of [-22.891,-9.354])m.box(x,.085,10.343,1.874,2.544,.144,0x92a29d,6)
    for(const x of [-16.739,-12.99])panes(m,x,.084,10.392,.681,2.499,1,iron,3)
    entrance(m,-6.151,.054,10.408,1.125,2.267,iron,false)
    board(m,-4.656,1.443,10.361,.97,.804,{text:'STATION 1',sub:'MT. WASHINGTON',paper:'#82332d'},iron,.108)
    // Real open bays. The roof, back walls and the trucks are separate
    // from the clear floor so the entrances have depth from every angle.
    m.box(10.698,-.029,-.104,19.538,.065,25.909,0x8c8982,0,concrete)
    m.box(11.906,4.194,-.274,28.078,2.327,25.385,facing,0,3,true)
    m.box(11.872,6.469,-.236,28.244,.128,25.594,0xe6e4db,0,3)
    // Three round exhaust caps on the white roof above the apparatus.
    for(const [x,z] of [[1.57,3.53],[10.68,3.48],[18.44,3.37]]){
      const {rod}=sculpture(m,x,z)
      rod([0,6.59,0],[0,6.99,0],.427,.364,steel,10)
      rod([0,6.97,0],[0,7.15,0],.538,.491,aluminum,10)
      rod([0,7.15,0],[0,7.27,0],.49,.156,white,10)
    }
    m.box(10.726,.024,-12.806,19.535,4.321,.531,0x443e3d,5)
    m.box(-.832,.026,-.846,4.133,4.237,24.258,block,brick)
    m.box(22.878,.026,-.846,5.591,4.237,24.258,block,brick)
    m.box(11.441,4.191,11.964,29.307,2.396,.927,facing)
    fascia(m,11.441,4.191,13.23,29.307,2.395,.842)
    for(const [j,x] of piers.entries()){
      m.box(x,.009,11.581,.924,4.286,2.217,block,brick)
      m.box(x,3.656,12.367,1.118,.561,1.077,facing,0,0,true)
      sculpture(m,x,12.818).rod([0,.018,0],[0,3.708,0],.211,.211,cherry,12)
      if(!j)continue
      const u=x-2.371
      m.sign(u,5.347,13.255,1.967,1.777,{text:'MWFD'[j-1],ink:'#b7292f'})
      m.box(u,4.122,6.731,3.674,.073,8.425,0x675f55,0,5,true)
    }
    m.box(-.781,3.634,11.901,3.484,.626,1.969,facing,0,0,true)
    m.box(23.278,3.635,11.854,5.262,.668,1.975,facing,0,0,true)
    m.place(shift(b,0,-13.039,Math.PI))
    utilityDoor(m,15.208,.076)
    utilityDoor(m,3.074,.076)
    m.place(b)
    flagpole(m,b,-.984,15.753,9.737,-.233)
    return
  }
  for(const x of [-22.891,-9.354]){
    for(let j=-4;j<=4;j++)m.box(x+j*.199,.117,10.427,.019,2.368,.021,0xc4cacc)
    for(let j=0;j<12;j++)m.box(x,.156+j*.21,10.427,1.86,.019,.019,0xbdbeb6)
  }
  for(const x of [-18.222,-8.776,-5.674,-.729,23.335])m.box(x,2.494,11.29,.269,.079,.287,white,0,0,true)
  m.sign(-6.164,1.772,10.511,.614,.465,{text:'772',ink:'#faf0d2'})
  for(const [u] of apparatus){
    for(const s of [-1,1])m.box(u+s*1.78,3.931,5.421,.081,.088,11.241,aluminum)
    for(const z of [-6.053,.826,7.464])m.box(u,4.034,z,1.386,.089,.234,white,0,0,true)
  }
  for(const x of [-17.471,-7.431])vent(m,x,4.982,-5.477,2.687,2.192,.758)
  const {rod}=sculpture(m,-7.443,-7.669)
  rod([0,4.91,0],[0,9.133,0],.126,.079,steel,7)
  rod([0,9.127,0],[0,14.23,0],.039,.022,steel,6)
  for(let j=0;j<6;j++)wheelStop(m,-22.346+j*2.939,29.362,1.901,amber)
}
const stationOne={
  x:-295.58,z:-601.36,angle:-1.24674,open:true,draw:fireStation,
  collide(solid,post){
    solid(-13.575,-1.374,23.791,23.237)
    solid(-.832,-.846,4.133,24.258)
    solid(22.878,-.846,5.591,24.258)
    solid(10.726,-12.806,19.535,.531)
    for(const x of [-24.48,-9.706,-3.131,25.42])post(x,11.945,.217)
    for(const x of piers)solid(x,11.733,.936,2.628)
    for(const [x,z]of apparatus)solid(x,z-3.912,2.609,8.309)
    post(-.984,15.753,.09)
  },
  plan({area,row,walk,lawn,patch}){
    area(-17.51,20.213,36.26,19.154,0,asphalt)
    area(-34.738,-1.281,10.676,44.886,.137,asphalt)
    area(-16.673,-21.089,44.523,15.866,-.071,asphalt)
    // A continuous concrete apron covers the cross aisle in front of the
    // four bays and flares into the road. Keep it above the service asphalt.
    patch([[.477,12.71],[23.19,12.71],[23.62,28.57],[.938,28.57]],-.004,concretePad,surface.stone)
    patch([[.938,28.57],[23.62,28.57],[25.83,32.97],[-2.378,32.97]],-.004,concretePad,surface.stone)
    for(const x of [5.948,10.69,15.435,20.179])
      area(x,22.699,.033,19.882,0,0x9e9a91,surface.stone,-.002)
    walk(-13.943,11.754,23.616,3.115)
    walk(-3.574,13.899,6.782,5.214)
    row(-15.064,26.724,6,0,[1,4],2.943)
    row(-15.414,15.919,6,Math.PI,[0,3,5],2.92,1)
    row(-14.883,-16.218,6,0,[1,4])
    lawn(-.909,15.614,1.274,1.361)
  }
}


// AutoZone, 714 N Bardstown. The orange stripe goes around both corners
// of the white metal roof. A long service wing steps in twice at the back.
const orange=0xe85931,taupe=0x655f58,seam=0x575351
function autoMark(c,w,h){
  c.save();c.scale(w/400,h/54)
  c.fillStyle='#352e2b';c.fillRect(0,1,192,52)
  c.fillStyle='#fffdf4';c.fillRect(2,3,190,48)
  const poly=(a,b)=>{
    c.beginPath();c.moveTo(a,48);c.lineTo(a+26,6);c.lineTo(b+26,6);c.lineTo(b,48);c.fill()
  }
  c.fillStyle='#ee4e27';c.fillRect(5,6,91,42);poly(58,97)
  for(const i of [0,1,2,3,4,5])poly(102+i*11,110+i*10.29)
  c.fillStyle='#fffdf4';poly(169,199)
  c.translate(181,42)
  c.font='italic 900 49px Arial';c.textBaseline='alphabetic';c.textAlign='left'
  c.scale(211/c.measureText('AutoZone').width,1.105)
  c.lineJoin='round'
  for(const [width,tint]of [[6.8,'#352b2e'],[4,'#fefdfb'],[.98,'#db3824']]){
    c.strokeStyle=tint;c.lineWidth=width;c.strokeText('AutoZone',0,0)
  }
  c.fillStyle='#df3524';c.fillText('AutoZone',0,0)
  c.restore()
}
const charcoal=0x373538
function partsFascia(m){
  // One continuous sloped band. Interpolate the two mitres as the white
  // skirt widens, so there are no gaps through the orange corners.
  const y=t=>3.626+t*2.232,l=t=>-16.417+1.954*t,r=t=>17.711-1.881*t,z=t=>31.192-2.02*t
  const panel=(a,b,u,v,skin,color)=>{
    m.face(a(u),b(u),b(v),a(v),skin,color)
  }
  const left=t=>[l(t),y(t),z(t)],right=t=>[r(t),y(t),z(t)]
  const endL=t=>[l(t),y(t),7.576],endR=t=>[r(t),y(t),7.576],blueEnd=t=>[r(t),y(t),-31.443]
  for(const [a,b] of [[endL,left],[left,right],[right,endR]]){
    panel(a,b,0,1,metal,cream)
    const paint=p=>t=>{
      const [x,h,d]=p(t)
      return [x+Math.sign(x)*.022,h,d+(d>28?.024:0)]
    }
    if(a===left){
      panel(paint(a),t=>[-4.498,y(t),z(t)+.024],.239,.748,0,orange)
      panel(t=>[5.984,y(t),z(t)+.024],paint(b),.239,.748,0,orange)
    }else panel(paint(a),paint(b),.239,.748,0,orange)
  }
  panel(endR,blueEnd,0,1,metal,0x22468e)
  // Solid returns and soffits under the blue and orange eaves.
  for(const [s,a,b,back] of [[-1,l(0),l(1),7.576],[1,r(0),r(1),-31.443]]){
    const c=(back+z(0))/2,d=z(0)-back
    m.box((a+b)/2,3.531,c,Math.abs(a-b)+.049,.105,d+.072,cream,0,0,true)
    m.box(a,3.501,c,.109,.124,d+.112,charcoal)
    m.box(b,5.818,(back+z(1))/2,.118,.082,z(1)-back+.045,charcoal)
    m.box(b-s*.036,3.639,(back+z(1))/2,.071,2.184,z(1)-back-.072,white,metal)
    const cap=[[b,y(0),back],[a,y(0),back],[b,y(1),back]]
    m.face(...(s>0?cap.reverse():cap),null,metal,s>0?0x22468e:cream)
  }
  m.box(.684,3.531,30.182,30.299,.105,2.023,cream,0,0,true)
  m.box(.647,3.501,z(0),34.169,.124,.113,charcoal)
  m.box(.684,5.818,z(1),30.427,.083,.116,charcoal)
  m.sign(.747,4.731,30.257,9.392,1.113,autoMark,-2.02/2.232)
}

// One pole at the far end of the south stalls. Both panels face
// traffic along Bardstown. The wash panel uses a generic description.
const roadside=[42.22,50.33]
function partsPylon(m,b){
  const a=turn+.151
  pylon(m,b,...roadside,a,3.754,1.668,3.346,
    {text:'CAR WASH',paper:'#27538b',ink:'#fff0c9',border:'#456ea0'},0x303337,.286)
  m.place(shift(b,...roadside,a))
  m.box(0,5.014,0,4.018,1.077,.455,white,0,0,true)
  for(const dir of [0,Math.PI]){
    m.place(shift(b,...roadside,a+dir))
    m.sign(0,5.553,.242,3.926,.763,autoMark)
  }
  m.place(b)
}
const partsKey={x:-252.72,z:-558.22,angle:-1.28111}
function parts(m,b,near){
  const f=partsFrame(b)
  partsService(m,f,near)
  if(!near){
    partsShell(m,f,taupe)
    for(const [x,a] of [[-14.47,-turn],[15.84,turn]]){
      m.place(shift(f,x,18.374,a))
      courses(m,0,.018,.021,21.588,3.532,0x676359,63,3.4)
      if(a>0)utilityDoor(m,6.933,.085,0x565455)
    }
    m.place(f)
    partsFascia(m)
    partsPylon(m,b)
    // The storefront sits back two metres under the white metal overhang.
    m.place(shift(f,.561,29.172))
    for(let j=0;j<9;j++)m.box(0,j*.389,.019,30.045,.014,.033,seam)
    for(let j=-38;j<=38;j++)m.box(j*.39,.002,.022,.012,3.513,.031,seam)
    for(const u of [-8.388,-4.461,3.629,7.371,11.117])panes(m,u,.681,.127,2.535,1.923,1,black)
    entrance(m,-.679,.082,.127,2.087,2.258,aluminum)
    m.sign(-.679,2.527,.078,.532,.181,{text:'714'})
    return
  }
  m.place(shift(f,.561,29.172))
  for(const [j,x]of [4.085,6.768,7.985,10.497,11.721].entries()){
    const offers=['OIL','FREE','BATTERIES','PARTS','FILTERS']
    const colors=['#333036','#c43b25','#413e39','#353232','#9c2f1b']
    board(m,x,1.706,.234,1.081,1.568,{text:offers[j],sub:['MOTOR OIL','TESTING','AUTOZONE','TOOLS','AIR  &  OIL'][j],paper:'#f5f2db',ink:colors[j]},charcoal,.041)
  }
  for(const x of [-2.375,.853,1.588]){
    m.box(x,.037,.47,.487,.593,.516,iron)
    m.box(x,.581,.472,.518,.133,.536,x===.853?0x42704a:steel)
  }
  for(const s of [-1,1]){
    const x=-.679+s*.521
    m.sign(x,1.453,.315,.708,.404,autoMark)
  }
  m.place(b)
  for(const x of [19.821,21.236])bollard(m,x,53.003,dark)
}
const autoZone={
  ...partsKey,draw:parts,open:true,
  revision:{p:footprint(partsFrame(partsKey),partsWalls),height:5.904,roofColor:white},
  collide(solid,post){
    partsContact(solid,post)
    post(...roadside,.246)
    for(const x of [19.821,21.236])post(x,53.003,.103)
  },
  plan({area,walk,row,patch}){
    partsApron({area,walk,row})
    patch([[30.77,10.19],[41.171,10.19],[42.858,52.01],[30.77,52.47]],-.015,asphalt,surface.old)
    row(39.29,29.957,14,turn-.04,[],2.751)
    area(2.399,42.912,47.096,21.011,0,0x767272,surface.old,-.019)
    area(26.084,53.241,9.413,18.036,.16,asphalt)
    area(49.871,13.103,7.41,95.994,.047,asphalt)
    area(29.346,4.712,16.515,82.654,.012,asphalt)
    area(38.971,2.714,19.928,6.532,-.027,asphalt)
    area(20.336,-33.911,55.992,7.838,.041,asphalt)
    area(-15.714,18.886,13.198,48.975,-.112,asphalt)
    area(-6.779,-14.942,18.492,39.694,0,0x817b73,surface.old,-.019)
    row(1.419,50.612,12,0,[1,3,8],2.971)
    row(23.111,18.228,6,turn,[1,4],2.913)
  }
}
export const northCivic=[postal,stationOne,autoZone]
