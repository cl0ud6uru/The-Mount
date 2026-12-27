// Three independent sites along N Bardstown Road. Every model faces its
// local +Z. The Post Office sits on the opposite side from Station 1.
import {shift,turn,white,black,iron,steel,brick,concrete,stone,metal,shingle,glass,
  flat,flagpole,bollard,vent,board,pylon,panes,entrance,courses,panel,shrub,rail,awning} from './kit.js'
import {bay,serviceDoor} from './bardstown/architecture.js'
import {type} from './lettering.js'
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

// 645 N Bardstown. A cream band continues up the front hip. The rest of
// the roof is brown shingle with a shallow flat top and a metal drip edge.
const brickRed=0x9e5f4b,bronze=0x392a25,roofBrown=0x6c493c,mailBlue=0x1d4172
function postalRoof(m){
  const L=10.184,D=15.448,l=5.529,d=10.796,y=3.927,Y=6.437
  const p=[-L,y,D],q=[L,y,D],r=[L,y,-D],s=[-L,y,-D]
  const P=[-l,Y,d],Q=[l,Y,d],R=[l,Y,-d],S=[-l,Y,-d]
  m.box(0,3.289,0,L*2,.638,D*2,cream,16,3,true)
  m.box(0,y-.087,0,L*2+.092,.107,D*2+.092,bronze)
  m.face(p,[-.24,y,D],[-.149,Y,d],P,shingle,roofBrown)
  m.face([-.24,y,D],q,Q,[-.149,Y,d],16,cream)
  m.face(q,r,R,Q,shingle,roofBrown)
  m.face(r,s,S,R,shingle,roofBrown)
  m.face(s,p,P,S,shingle,roofBrown)
  m.box(0,Y-.016,0,2*l+.109,.077,2*d+.122,0xab8666,0,3)
  m.box(0,Y+.055,0,2*l-.322,.026,2*d-.298,ash,0,3)
  for(let i=1;i<22;i++){
    const t=i/22
    m.box((L+(l-L)*t-.241+.091*t)/2,y+(Y-y)*t,D+(d-D)*t,L+(l-L)*t+.241-.091*t,.022,.04,0xcabca3)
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
const mailBox=[-6.921,35.161],flag=[-10.493,22.865]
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
function postOffice(m,b,near){
  m.place(b)
  if(!near){
    m.box(0,-.044,.01,19.57,3.367,29.793,brickRed,brick)
    courses(m,0,.012,14.928,19.559,3.278,brickRed)
    postalRoof(m)
    // A single entrance backed by tall sidelights on the left.
    for(const x of [-8.549,-4.601,8.441])panes(m,x,.489,15.006,1.026,2.786,1,bronze,1,glass)
    panes(m,-2.047,.147,15.015,3.238,3.141,3,bronze)
    entrance(m,-2.044,.055,15.095,1.148,2.854,bronze,false)
    m.box(-2.067,2.768,15.094,3.236,.064,.107,bronze)
    m.box(-4.048,.043,14.991,.202,3.235,.376,brickRed,brick)
    m.sign(2.79,2.168,14.986,4.631,.465,postName)
    m.sign(-2.082,1.763,15.187,.367,.252,postalEagle)
    m.box(-8.814,3.515,15.511,.161,.141,.142,aluminum)
    for(const s of [-1,1]){
      m.place(shift(b,s*9.791,0,s*turn))
      courses(m,0,.017,.019,29.754,3.266,brickRed)
      for(const t of [-10.727,-6.462,-2.211,2.147,6.427,10.689]){
        panes(m,t,2.474,.091,.936,.695,1,bronze)
        m.box(t,2.411,.135,1.023,.083,.23,0x825546)
      }
      m.box(-14.427,.037,.058,.093,3.29,.092,bronze)
    }
    m.place(shift(b,0,-14.917,Math.PI))
    utilityDoor(m,-5.443,.089,bronze)
    for(const x of [-1.927,3.304]){
      m.box(x,.061,.081,4.184,3.113,.133,iron)
      m.box(x,.092,.154,3.934,2.982,.067,ash,5)
    }
    m.place(b)
    flagpole(m,b,...flag,8.553,-.347)
    collectionBox(m,b)
    return
  }
  const {rod}=sculpture(m,-3.413,15.552)
  rod([0,.023,0],[0,.953,0],.207,.207,0xb44733,9)
  rod([0,.951,0],[0,1.119,0],.182,.077,0xb44733,9)
  for(const x of [-5.262,3.094]){
    m.box(x,.035,16.431,.051,2.04,.047,steel)
    board(m,x,1.817,16.462,.305,.495,{text:'P',sub:'ACCESSIBLE',paper:'#275187'},white,.046)
  }
  for(const [x,w]of [[-7.346,5.631],[4.93,9.274]]){
    m.box(x,.017,15.672,w,.054,1.316,0x503932)
    const n=Math.floor(w/.972)
    for(let i=0;i<n;i++)shrub(m,x+w*((i+.5)/n-.5),15.774,.297,.378+i%2*.106,.069)
  }
  for(const x of [5.788,8.697])wheelStop(m,x,18.839)
  for(const x of [-6.436,-1.112,1.448,5.963])bollard(m,x,-15.636,amber)
  for(const x of [-3.08,3.122])vent(m,x,6.52,-4.39,1.961,1.246,.847)
  m.box(-6.274,.017,35.419,.051,1.171,.051,steel)
  m.box(-6.274,.77,35.428,.28,.402,.038,aluminum)
}
const postal={
  x:-310.37,z:-391.75,angle:1.92539,draw:postOffice,open:true,
  collide(solid,post){
    solid(0,.01,19.57,29.793)
    solid(mailBox[0]-.092,mailBox[1],.843,.656)
    post(...flag,.089);post(-6.274,35.419,.046)
    post(-3.413,15.552,.214)
    for(const x of [-5.262,3.094])post(x,16.431,.054)
    for(const x of [-6.436,-1.112,1.448,5.963])post(x,-15.636,.112)
  },
  plan({area,row,walk,tree,patch}){
    area(5.294,23.727,33.138,14.871,.014,concretePad,surface.stone)
    area(-9.691,35.979,4.855,18.717,-.066,concretePad,surface.stone)
    // The light concrete loop continues behind the collection box.
    patch([[-7.65,30.89],[17.87,30.89],[16.811,35.398],[-7.583,35.398]],-.017,concretePad,surface.stone)
    area(25.107,35.208,7.398,19.246,.019,concretePad,surface.stone)
    area(20.589,23.667,9.729,7.833,.149,concretePad,surface.stone)
    area(16.056,-.627,13.605,44.94,.071,concretePad,surface.stone)
    area(3.684,-22.314,36.759,14.94,0,concretePad,surface.stone)
    walk(.076,16.723,20.664,2.924)
    walk(10.584,.321,1.598,29.597)
    walk(-10.771,20.079,1.807,6.694)
    patch([[-7.711,34.711],[-5.981,34.711],[-5.947,35.463],[-7.712,37.018]],.017,0xc8bfae,surface.stone)
    row(1.967,21.262,5,0,[4],3.022,1)
    row(13.68,.336,8,turn,[0,3,6],2.854)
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
function fasciaStripe(m,x,z,w){
  const y=3.486,h=2.268,over=1.667
  const band=(a,b,u,v,tint,skin=0,offset=0)=>{
    const p=(t,r)=>[x+t,y+h*r,z+over*(1-r)+offset]
    m.face(p(a,u),p(b,u),p(b,v),p(a,v),skin,tint)
  }
  band(-w/2,w/2,0,1,cream,metal)
  if(w>27){
    band(-w*.5,-5.816,.261,.761,orange,0,.023)
    band(5.816,w*.5,.261,.761,orange,0,.023)
  }else band(-w/2,w/2,.261,.761,orange,0,.023)
  m.box(x,y-.097,z+over*.5,w,.118,over+.064,charcoal,0,0,true)
  m.box(x,y+h-.042,z-.034,w,.126,.125,charcoal)
}
function autoRoof(m,b){
  fasciaStripe(m,0,31.659,32.891)
  m.sign(.002,4.624,32.583,9.144,1.099,autoMark,-.735)
  for(const s of [-1,1]){
    const u=s*16.444
    const ring=(t,z)=>[u+s*1.667*(1-t),3.486+t*2.268,31.659+(z?1.667*(1-t):0)]
    const front=[[u,3.486,33.326],ring(0,1),ring(1,1)]
    const side=[ring(0,1),ring(0,0),ring(1,0)]
    m.face(...(s>0?front:front.reverse()),null,metal,cream)
    m.face(...(s>0?side:side.reverse()),null,metal,cream)
    const p=(t,a,d)=>[u+s*(a?1.667*(1-t):0),3.486+t*2.268,31.659+(d?1.667*(1-t):0)]
    for(const [a,d]of [[0,1],[1,0]]){
      const tri=[p(.261,a,d),p(.261,1,1),p(.761,1,1),p(.761,a,d)]
      for(const point of tri){point[0]+=s*.013;point[2]+=.027}
      m.face(...(s*(d?1:-1)>0?tri:tri.reverse()),0,orange)
    }
    m.place(shift(b,u,20.216,s*turn))
    fasciaStripe(m,0,0,22.88)
    m.place(b)
  }
}
const charcoal=0x373538
// The blue skirt starts where the orange band ends. Behind it the roof
// steps down twice. The side gates extend only as far as the payment booth.
function serviceWing(m,b,near){
  const blue=0x22468e,gate=0x9a302f
  m.place(shift(b,16.422,0,turn))
  if(!near){
    utilityDoor(m,-10.717,.094)
    panel(m,11.407,.016,.013,40.35,3.587,63,white)
    panel(m,11.407,.018,.021,40.35,1.311,0,blue)
    awning(m,11.407,3.476,-.014,40.35,1.667,2.276,blue,.135)
    m.box(11.407,3.327,.782,40.36,.112,1.745,0xadaba1,0,0,true)
    m.box(11.407,3.243,1.674,40.369,.105,.092,orange)
    m.box(11.407,5.643,-.045,40.362,.133,.126,blue)
    for(const x of [-7.313,-4.672])serviceDoor(m,x,.046,iron,true)
    for(const x of [-.479,4.238,8.955,14.832,20.755,26.671])bay(m,x,.068,3.962,3.032,null)
    for(const x of [-2.862,1.854,6.574,11.289,17.832,23.735,29.576])
      m.box(x,.037,1.594,.125,3.345,.103,gate)
    m.place(b)
    flat(m,21.696,1.414,3.092,2.274,2.485,white,metal,cream)
    for(const z of [-.711,3.583]){
      rail(m,22.179,.045,z,7.661,1.496,gate,.183)
      for(const x of [18.361,26.006])m.box(x,0,z,.127,1.718,.132,gate)
    }
    panes(m,21.696,1.022,2.581,2.661,1.129,3,iron)
    m.place(shift(b,23.273,1.402,turn))
    panes(m,0,1.022,.044,1.852,1.129,2,iron)
  }else{
    for(const x of [-2.862,1.854,6.574,11.289,17.832,23.735,29.576]){
      m.box(x,.024,1.594,.175,.957,.173,blue)
      m.box(x,2.619,1.597,.418,.222,.149,white)
    }
    m.place(b)
    for(const z of [-4.127,-17.439])vent(m,12.788,4.469,z,1.371,1.036,.516)
  }
  m.place(b)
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
function parts(m,b,near){
  m.place(b)
  serviceWing(m,b,near)
  if(!near){
    m.box(0,-.041,20.181,32.792,5.744,22.741,taupe,63,3)
    for(const s of [-1,1]){
      m.place(shift(b,s*16.4,20.181,s*turn))
      courses(m,0,.018,.021,22.719,3.341,0x676359,63,3.4)
    }
    m.place(b)
    flat(m,9.244,-1.563,14.342,20.642,4.386,white,63,ash)
    flat(m,11.256,-21.627,10.298,19.928,4.341,white,metal,ash)
    m.box(16.28,4.356,-11.392,.26,1.394,40.338,white,metal)
    autoRoof(m,b)
    partsPylon(m,b)
    // Painted concrete block below the roof skirt.
    for(let j=0;j<9;j++)m.box(0,j*.389,31.572,32.779,.014,.033,seam)
    for(let j=-41;j<=41;j++)m.box(j*.39,.002,31.571,.012,3.371,.031,seam)
    for(const u of [-8.388,-4.461,3.629,7.371,11.117])panes(m,u,.681,31.681,2.535,1.923,1,black)
    entrance(m,-.679,.082,31.678,2.087,2.258,aluminum)
    m.sign(-.679,2.527,31.625,.532,.181,{text:'714'})
    for(const x of [-3.463,5.352,10.785])vent(m,x,5.708,15.022,2.347,1.587,.845)
    return
  }
  for(const [j,x]of [4.085,6.768,7.985,10.497,11.721].entries()){
    const offers=['OIL','FREE','BATTERIES','PARTS','FILTERS']
    const colors=['#333036','#c43b25','#413e39','#353232','#9c2f1b']
    board(m,x,1.706,31.787,1.081,1.568,{text:offers[j],sub:['MOTOR OIL','TESTING','AUTOZONE','TOOLS','AIR  &  OIL'][j],paper:'#f5f2db',ink:colors[j]},charcoal,.041)
  }
  for(const x of [-2.375,.853,1.588]){
    m.box(x,.037,32.022,.487,.593,.516,iron)
    m.box(x,.581,32.024,.518,.133,.536,x===.853?0x42704a:steel)
  }
  for(const s of [-1,1]){
    const x=-.679+s*.521
    m.sign(x,1.453,31.866,.708,.404,autoMark)
  }
  for(const x of [19.821,21.236])bollard(m,x,53.003,dark)
}
const autoZone={
  x:-252.72,z:-558.22,angle:-1.28111,draw:parts,
  collide(solid,post){
    post(...roadside,.246)
    solid(21.696,1.414,3.092,2.274)
    for(const z of [-.711,3.583])solid(22.179,z,7.782,.157)
    for(const z of [2.862,-1.854,-6.574,-11.289,-17.832,-23.735,-29.576])post(18.016,z,.093)
    for(const x of [-2.375,.853,1.588])solid(x,32.022,.526,.537)
    for(const x of [19.821,21.236])post(x,53.003,.103)
  },
  plan({area,walk,row,patch}){
    patch([[30.77,10.19],[41.171,10.19],[42.858,52.01],[30.77,52.47]],-.015,asphalt,surface.old)
    row(39.29,29.957,14,turn-.04,[],2.751)
    area(2.399,42.912,47.096,21.011,0,0x767272,surface.old,-.019)
    area(26.084,53.241,9.413,18.036,.16,asphalt)
    area(49.871,13.103,7.41,95.994,.047,asphalt)
    area(29.346,4.712,16.515,82.654,.012,asphalt)
    area(21.399,-11.317,10.176,40.453,0,concretePad,surface.stone,-.005)
    area(38.971,2.714,19.928,6.532,-.027,asphalt)
    area(20.336,-33.911,55.992,7.838,.041,asphalt)
    area(-15.714,18.886,13.198,48.975,-.112,asphalt)
    area(-6.779,-14.942,18.492,39.694,0,0x817b73,surface.old,-.019)
    walk(.041,32.575,33.048,1.932)
    area(-.035,36.412,32.639,5.763,0,0xb4aaa2,surface.stone,-.005)
    row(-.093,36.632,11,Math.PI,[0,9],2.952,7)
    row(1.419,50.612,12,0,[1,3,8],2.971)
    row(23.111,14.284,7,turn,[1,4],2.913)
  }
}
export const northCivic=[postal,stationOne,autoZone]
