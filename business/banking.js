import {shift,turn,brick,iron,white,black,metal,shingle,steel,panes,entrance,
  flagpole,bollard,pylon,shrub,hip,gable,courses,board} from './kit.js'
import {type} from './lettering.js'

const cream=0xe1d2bc,ash=0xcac4ae,brown=0x8a675c,clay=0xbe785f,bronze=0x383a32,
  green=0x435c53,granite=0xb7ada1,limestone=0xe8dbc2,roof=0xaba9a3

// A semi-circular fanlight or a deep masonry arch. Keep the soffit and
// the void separate so the front doors are visible from the road.
export function arch(m,x,y,z,r,w,depth,paint,segments=18,keys=false){
  const point=(i,a,d)=>[x+a*Math.cos(i*Math.PI/segments),y+a*Math.sin(i*Math.PI/segments),z+d]
  for(let i=0;i<segments;i++){
    const j=i+1,color=keys&&i%2?limestone:paint
    m.face(point(i,r,0),point(i,r+w,0),point(j,r+w,0),point(j,r,0),0,color)
    if(depth>0){
      m.face(point(i,r,0),point(j,r,0),point(j,r,-depth),point(i,r,-depth),0,paint)
      m.face(point(j,r+w,0),point(i,r+w,0),point(i,r+w,-depth),point(j,r+w,-depth),0,paint)
    }
  }
}
export function archedPane(m,x,z,w=1,y=1.051,h=1.676,trim=cream){
  panes(m,x,y,z,w,h,2,trim)
  const r=w*.485,t=y+h
  for(let i=0;i<14;i++){
    const p=j=>[x+r*Math.cos(j*Math.PI/14),t+r*Math.sin(j*Math.PI/14),z+.044]
    m.face([x,t,z+.044],p(i),p(i+1),null,0,0x43504c)
  }
  arch(m,x,t,z+.077,r,.105,.093,trim,14,true)
  m.box(x,t-.066,z+.079,w+.202,.098,.097,trim)
  m.box(x,t+r+.047,z+.084,.192,.182,.121,trim)
  m.box(x,y-.081,z+.045,w+.215,.108,.266,trim)
}
function driveUnit(m,x,z,shell){
  m.box(x,.01,z,.657,.169,6.68,granite)
  m.box(x,.15,z,.45,1.569,.851,shell)
  m.box(x,1.115,z,.729,.598,.911,steel)
  m.box(x,1.284,z,.747,.301,.682,black)
  m.box(x,1.744,z,.178,1.857,.247,steel)
  for(const s of [-1,1]){
    m.box(x,.158,z+s*2.736,.321,3.374,.315,shell)
    bollard(m,x,z+s*3.084,0xe7b831,.164)
  }
}
function openSigns(m,centers,z,y=3.18){
  for(const x of centers){
    m.box(x,y,z,.057,.543,.12,iron)
    board(m,x,y,z,1.14,.361,{text:'OPEN',paper:'#1d2829',ink:'#78ed86'},iron)
  }
}
function harrisonSign(c,w,h){
  c.fillStyle='#faf8ec';c.fillRect(0,0,w,h)
  c.fillStyle='#203860';c.fillRect(w*.137,h*.053,w*.726,h*.583)
  for(const [i,t] of ['FIRST','HARRISON'].entries())
    type(c,t,w*.5,h*(.204+i*.121),w*.637,h*.123,'#fff','bold 1em Georgia')
  c.fillStyle='#ed502e';c.beginPath();c.moveTo(w*.137,h*.474)
  c.bezierCurveTo(w*.467,h*.322,w*.655,h*.648,w*.863,h*.484)
  c.lineTo(w*.863,h*.636);c.lineTo(w*.137,h*.636);c.fill()
  type(c,'BANK',w*.497,h*.737,w*.67,h*.124,'#17294b')
  type(c,'DRIVE THRU',w*.5,h*.918,w*.815,h*.101,'#202124')
}
function harrison(m,b,near){
  m.place(b)
  if(!near){
    // The long lobby runs perpendicular to the low teller canopy.
    m.box(4.072,-.069,-.176,18.72,4.557,27.192,brown,brick)
    m.box(4.072,2.19,-.176,18.855,.157,27.301,cream)
    m.box(4.072,4.044,-.176,18.863,.174,27.368,ash)
    m.box(14.509,-.068,.367,6.196,4.532,13.684,brown,brick)
    m.place(shift(b,4.08,-.149,turn))
    hip(m,0,0,28.065,19.616,4.55,3.918,roof,shingle,cream)
    m.place(b)
    hip(m,4.907,.376,26.911,15.666,4.546,3.087,roof,shingle,cream)
    for(const side of [-1,1]){
      m.place(shift(b,4.078,-.176+side*13.596,side>0?0:Math.PI))
      courses(m,0,.036,.009,18.578,4.24,brown)
      m.box(0,2.199,.029,18.768,.151,.123,cream)
      m.box(0,4.057,.043,18.913,.194,.175,ash)
      for(const x of [-5.39,-1.84,1.84,5.39])archedPane(m,x,.088,1.018,.751,1.883)
      m.box(0,3.813,-6,1.823,4.117,1.63,brown,brick)
      m.box(0,7.887,-6,1.928,.177,1.761,cream)
    }
    m.place(shift(b,17.611,.368,turn))
    courses(m,0,.1,.005,13.541,4.209,brown)
    m.box(0,2.2,.014,13.71,.161,.158,cream)
    for(const x of [-4.681,4.681])archedPane(m,x,.099,1.44,.746,1.865)
    panes(m,0,.063,.132,4.457,2.863,5,cream)
    entrance(m,0,.081,.225,2.244,2.874,cream)
    board(m,0,3.62,.135,6.787,.817,{text:'FIRST HARRISON BANK',ink:'#fff4df',paper:'#223450',font:'bold 1em Georgia'},cream)
    m.place(b)
    // Drive-up lanes run between the front lawn and the tree line to the south.
    hip(m,-11.312,-1.731,15.321,11.298,3.974,2.207,roof,shingle,cream)
    m.box(-11.337,3.465,-1.756,15.317,.378,11.18,ash,0,0,true)
    for(const x of [-18.038,-13.796,-9.545]){
      for(const z of [-6.498,3.01]){
        m.box(x,.01,z,.448,3.562,.464,cream)
        m.box(x,.021,z,.864,1.725,.895,brown,brick)
        m.box(x,1.729,z,.925,.126,.934,limestone)
      }
    }
    m.place(shift(b,-5.292,-1.786,-turn))
    panes(m,0,.827,.084,3.811,1.7,3,bronze)
    board(m,3.25,1.624,.162,.961,.423,{text:'ATM',paper:'#213454'})
    m.place(b)
    pylon(m,b,-29.27,7.04,-.794,2.269,3.12,1.844,harrisonSign,black,.184)
    flagpole(m,b,15.258,16.284,10.094,.637)
    return
  }
  for(const x of [-18.038,-13.796,-9.545])driveUnit(m,x,-1.745,cream)
  openSigns(m,[-15.906,-11.676,-7.44],3.866,3.174)
  for(const side of [-1,1]){
    for(const x of [-4,-2.334,-.68,2.271,3.733,5.151,6.71,9.9,11.47]){
      shrub(m,x,side>0?14.207:-14.598,.816,x<0?.852:.963)
    }
  }
  for(const z of [-4.093,.732])m.box(-14.047,5.404,z,.48,.281,.481,steel,5,6)
}
const firstHarrison={
  x:378.79,z:180.78,angle:-2.77053,open:true,draw:harrison,
  collide(solid,post){
    solid(4.072,-.176,18.72,27.192)
    solid(14.509,.367,6.196,13.684)
    for(const x of [-18.038,-13.796,-9.545]){
      solid(x,-1.745,.678,6.686)
      for(const z of [-6.498,3.01])solid(x,z,.87,.902)
    }
    post(15.258,16.284,.115);post(-29.27,7.04,.144)
  },
  plan({area,walk,lawn}){
    area(-12.302,-.839,15.721,36.762)
    area(-10.064,-20.823,8.939,15.943,-.18)
    area(.778,22.456,34.811,8.679,-.205)
    area(24.601,.175,12.566,46.164,-.129)
    walk(18.665,.42,2.083,13.989)
    walk(22.867,2.502,6.684,2.416)
    lawn(5.392,15.537,17.803,4.073)
    lawn(4.002,-15.799,19.431,3.608)
    walk(-4.701,17.922,2.201,7.644)
  }
}

function germanSign(c,w,h){
  c.fillStyle='#a44533'
  c.beginPath();c.moveTo(.395*w,.072*h);c.lineTo(.605*w,.072*h);c.lineTo(.605*w,.416*h)
  c.quadraticCurveTo(.51*w,.716*h,.395*w,.418*h);c.fill()
  c.fillStyle='#d17448';c.fillRect(.421*w,.115*h,.062*w,.277*h)
  type(c,'German American Bank',w*.5,h*.799,w*.974,h*.244,'#fff0d8','bold 1em Georgia')
}
const germanGreen=0x506c60
function german(m,b,near){
  m.place(b)
  if(!near){
    m.box(0,-.07,5.586,22.312,4.537,15.326,clay,brick)
    courses(m,0,.021,13.262,22.296,4.284,clay)
    m.box(0,.021,5.604,22.407,1.075,15.527,cream,66)
    m.box(0,1.044,5.594,22.449,.109,15.577,limestone)
    m.box(0,2.424,5.607,22.402,.106,15.563,0x7e483b)
    m.box(0,4.081,5.592,22.478,.248,15.644,bronze)
    hip(m,0,5.556,23.446,16.608,4.485,1.681,germanGreen,metal,bronze)
    for(const x of [-7.798,-4.249,4.249,7.798])archedPane(m,x,13.417,1.064,1.173,1.236,cream)
    panes(m,0,.061,13.401,4.091,3.241,5,bronze)
    entrance(m,0,.052,13.534,2.23,2.63,bronze)
    for(const s of [-1,1]){
      m.place(shift(b,s*11.214,5.443,s*turn))
      for(const x of [-5.12,-1.754,1.754,5.12])archedPane(m,x,.091,1.039,1.173,1.236,cream)
      m.place(b)
      m.box(s*1.875,.016,14.82,.931,3.033,.768,brown,brick)
      m.box(s*1.875,.019,14.824,.984,1.022,.81,cream,66)
      m.box(s*1.875,2.201,14.821,1.043,.184,.839,limestone)
      m.box(s*2.186,2.804,14.821,.313,1.258,.746,brown,brick)
    }
    arch(m,0,2.328,15.207,1.412,.81,.774,brown)
    m.box(0,3.745,14.789,4.711,.904,.84,brown,brick)
    gable(m,0,13.801,5.398,3.381,4.508,1.925,germanGreen,brown,bronze,brick,metal)
    m.sign(0,4.989,15.362,4.136,1.661,germanSign)
    // Two lanes beneath the rear wing and a third on the outside.
    hip(m,-4.05,-8.01,14.107,13.015,3.982,1.161,germanGreen,metal,bronze)
    m.box(-4.059,3.483,-8.013,14.115,.347,12.935,cream,0,0,true)
    m.place(shift(b,-4,-2.088,Math.PI))
    panes(m,0,.857,.074,2.731,1.574,3,bronze)
    m.place(shift(b,-4,-2.14,turn))
    for(const x of [4.081,8.062,11.994]){
      for(const z of [-6.221,6.221])m.box(x,0,z,.588,3.571,.567,clay,brick)
    }
    return
  }
  m.place(shift(b,-4,-2.14,turn))
  for(const x of [4.081,8.062,11.994])driveUnit(m,x,0,bronze)
  openSigns(m,[2.037,6.08,10.07],6.491)
  m.place(b)
  for(const x of [-10.59,-9.285,-6.309,-5.376,-3.144,3.009,4.978,6.669,9.236,10.567])
    shrub(m,x,14.181,.493,.422)
  for(const x of [-2.189,2.189]){
    m.box(x,2.064,15.268,.175,.416,.193,bronze)
    m.box(x,2.104,15.331,.146,.327,.086,0xffe2a8)
  }
}
const germanAmerican={
  x:459.85,z:-505.17,angle:2.23533,open:true,draw:german,
  collide(solid,post){
    solid(0,5.586,22.356,15.464)
    for(const x of [-1.875,1.875])solid(x,14.82,.992,.815)
    for(const z of [-6.221,-10.202,-14.134]){
      solid(-4,z,6.79,.666)
      for(const x of [-10.221,2.221])solid(x,z,.568,.588)
    }
  },
  plan({area,walk,row,lawn}){
    area(-.59,21.798,38.77,13.932)
    area(12.31,-7.338,11.409,30.981)
    area(-4.643,-8.717,30.378,13.238)
    area(-15.883,8.454,9.308,28.202)
    walk(0,15.516,23.43,2.24)
    lawn(-6.892,14.238,8.841,1.363);lawn(6.892,14.238,8.841,1.363)
    row(.051,19.649,9,0,[],2.963,4)
    lawn(-14.98,22.58,6.52,2.887)
  }
}
export const banks=[firstHarrison,germanAmerican]
