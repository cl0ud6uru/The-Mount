import {shift,turn,brick,iron,white,black,metal,shingle,steel,panes,entrance,
  flagpole,bollard,pylon,shrub,hip,gable,courses,board} from './kit.js'
import {type} from './lettering.js'
import {sculpture} from '../sissyPatio.js'
import {surface} from '../pavement.js'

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
      if(side>0){
        m.box(0,5.83,-6,1.823,3.316,1.63,brown,brick)
        m.box(0,9.125,-6,1.928,.177,1.761,cream)
        m.box(0,9.302,-6,2.011,.097,1.84,iron)
      }else{
        m.box(0,6.12,-5,.24,2.08,.24,steel)
        m.box(0,8.2,-5,.32,.267,.32,iron)
      }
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
        // The pale belt course continues across the full-height brick piers.
        m.box(x,.01,z,.864,3.562,.895,brown,brick)
        m.box(x,2.199,z,.888,.151,.919,cream)
      }
    }
    m.place(shift(b,-5.292,-1.786,-turn))
    m.box(1.61,2.199,.032,27.174,.151,.094,cream)
    archedPane(m,12.66,.088,1.018,.751,1.883)
    panes(m,0,.827,.084,3.811,1.7,3,bronze)
    m.box(3.25,.527,.146,.974,1.441,.32,ash)
    board(m,3.25,1.774,.316,.841,.287,{text:'ATM',paper:'#213454'})
    m.box(8.12,.032,.067,1.033,2.129,.153,0x93816e)
    m.box(8.12,1.446,.153,.342,.506,.042,bronze)
    m.place(b)
    pylon(m,b,-29.27,7.04,-.794,2.269,3.12,1.844,harrisonSign,black,.184)
    flagpole(m,b,15.258,16.284,10.094,.637)
    return
  }
  for(const x of [-18.038,-13.796,-9.545])driveUnit(m,x,-1.745,cream)
  openSigns(m,[-15.906,-11.676,-7.44],3.866,3.174)
  for(const z of [-6.498,3.01])m.box(-18.52,.064,z,.112,3.423,.12,cream)
  for(const z of [-4.093,.732])m.box(-14.047,5.08,z,.48,.424,.481,steel,5,6)
  // Screen, projecting keypad and the adjacent metal deposit box.
  m.place(shift(b,-5.292,-1.786,-turn))
  m.box(3.25,1.127,.314,.593,.425,.054,iron)
  m.box(3.25,1.196,.344,.46,.294,.024,0x65777b)
  m.box(3.25,1.032,.36,.579,.094,.221,steel)
  m.box(5.112,.892,.109,.674,.755,.236,steel)
  m.box(5.112,1.361,.235,.514,.119,.042,black)
  m.place(b)
  for(const side of [-1,1]){
    for(const x of [-4,-2.334,-.68,2.271,3.733,5.151,6.71,9.9,11.47]){
      shrub(m,x,side>0?14.207:-14.598,.816,x<0?.852:.963)
    }
    m.place(shift(b,4.078,-.176+side*13.596,side>0?0:Math.PI))
    for(const x of [-5.39,-1.84,1.84,5.39])for(const y of [1.378,2.006])
      m.face([x-.48,y,.155],[x+.48,y,.155],[x+.48,y+.038,.155],[x-.48,y+.038,.155],0,cream)
    m.place(b)
  }
}
const firstHarrison={
  x:378.79,z:180.78,angle:-2.77053,open:true,draw:harrison,
  collide(solid,post){
    solid(4.072,-.176,18.72,27.192)
    solid(14.509,.367,6.196,13.684)
    solid(-5.52,1.464,.484,.974)
    solid(-5.412,3.326,.27,.674)
    for(const x of [-18.038,-13.796,-9.545]){
      solid(x,-1.745,.678,6.686)
      for(const z of [-6.498,3.01])solid(x,z,.87,.902)
    }
    post(15.258,16.284,.115);post(-29.27,7.04,.144)
  },
  plan({area,walk,lawn}){
    area(-12.302,-.839,15.721,36.762)
    area(-10.064,-20.823,8.939,15.943,-.18)
    area(.778,22.456,34.811,8.679,-.205,0x777676,surface.old,-.026)
    area(24.601,.175,12.566,46.164,-.129)
    walk(18.665,.42,2.083,13.989)
    walk(22.867,2.502,6.684,2.416)
    lawn(5.392,15.537,17.803,4.073)
    lawn(4.002,-15.799,19.431,3.608)
    walk(-4.701,17.922,2.201,7.644)
  }
}

// White striped access aisle and two adjacent reserved bays.
export function reservedPair(area,aisle,z,pitch){
  const paint=(x,z,w,d,a=0)=>area(x,z,w,d,a,white,surface.paint,.012)
  for(let j=-2;j<=2;j++)paint(aisle,z+j*.924,pitch+.087,.091,.39)
  for(const x of [aisle-pitch,aisle+pitch]){
    // Leave the upper right of the wheel open at the seat.
    for(let j=0;j<14;j++){
      const a=1.29-j*.339
      paint(x-.11+.307*Math.sin(a),z+1.303+.307*Math.cos(a),.12,.079,a)
    }
    paint(x-.166,z+.688,.161,.161)
    paint(x-.12,z+.962,.085,.358,.14)
    paint(x+.064,z+1.111,.413,.087)
    paint(x+.306,z+1.252,.085,.384,.392)
    paint(x+.443,z+1.404,.167,.08,.289)
  }
}

function germanSign(c,w,h){
  for(const [x,color] of [[.374,'#878483'],[.444,'#a4524f']]){
    c.fillStyle=color
    c.beginPath();c.roundRect(x*w,.055*h,.181*w,.449*h,[0,0,h*.174,h*.174]);c.fill()
  }
  type(c,'German American Bank',w*.5,h*.797,w*.974,h*.243,'#f6f3e9','bold 1em Georgia')
}
function germanTransom(c,w,h){
  c.fillStyle='#cecfc4'
  c.beginPath();c.ellipse(w/2,h,w/2,h,0,Math.PI,2*Math.PI);c.fill()
  type(c,'375',w*.5,h*.546,w*.63,h*.279,'#454338','bold 1em Georgia')
  type(c,'Oakbrooke Dr',w*.5,h*.818,w*.76,h*.141,'#454338','1em Georgia')
}
const germanGreen=0x819886
function german(m,b,near){
  m.place(b)
  if(!near){
    m.box(0,-.07,5.586,22.312,4.086,15.326,clay,brick)
    courses(m,0,.021,13.262,22.296,3.893,clay)
    m.box(0,.021,5.604,22.407,.969,15.527,limestone,66)
    m.box(0,.938,5.594,22.449,.118,15.577,limestone)
    m.box(0,2.213,5.607,22.402,.106,15.563,0x7e483b)
    m.box(0,3.225,5.592,22.399,.732,15.541,brown,brick)
    hip(m,0,5.556,23.446,16.608,4.065,2.212,germanGreen,metal,green)
    for(const x of [-7.798,-4.249,4.249,7.798]){
      panes(m,x,1.078,13.417,1.064,1.195,2,cream)
      const p=i=>[x+.505*Math.cos(i*Math.PI/12),2.273+.505*Math.sin(i*Math.PI/12),13.471]
      for(let i=0;i<12;i++)m.face([x,2.273,13.471],p(i),p(i+1),null,0,0xb8c1b6)
      arch(m,x,2.273,13.492,.505,.102,.101,0x734b38,12)
    }
    panes(m,0,.061,13.401,4.091,3.241,5,bronze)
    entrance(m,0,.052,13.534,2.23,2.24,bronze)
    m.sign(0,2.727,13.631,2.106,.871,germanTransom)
    // The arch springs from two round limestone columns inside the brick piers.
    const {rod}=sculpture(m,0,0)
    for(const s of [-1,1]){
      m.place(shift(b,s*11.214,5.443,s*turn))
      for(const x of [-5.12,-1.754,1.754,5.12])archedPane(m,x,.091,1.039,1.078,1.195,cream)
      m.place(b)
      m.box(s*2.137,.016,14.82,.437,2.34,.768,clay,brick)
      m.box(s*2.137,.019,14.824,.491,1.003,.81,limestone,66)
      const x=s*1.353
      rod([x,.015,14.963],[x,2.333,14.963],.215,.198,limestone,10)
      for(const y of [.019,.871,2.231])m.box(x,y,14.963,.514,.14,.524,cream)
      m.box(s*1.873,2.327,14.831,.969,1.205,.766,brown,brick)
    }
    arch(m,0,2.328,15.207,1.178,.712,.774,0x734b38)
    m.box(0,3.506,14.789,4.711,.778,1.116,brown,brick)
    gable(m,0,13.801,5.398,3.381,4.252,1.925,germanGreen,brown,green,brick,metal)
    m.sign(0,4.747,15.362,4.025,1.399,germanSign)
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
  for(const s of [-1,1]){
    m.box(s*3.308,.021,13.461,.127,3.906,.153,green)
    for(const x of [2.614,3.721,4.819,6.594,7.662,8.718,10.737])shrub(m,s*x,14.158,.322,.319)
    for(const x of [5.753,9.778]){
      m.box(s*x,.021,14.511,.119,.171,.108,iron)
      m.box(s*x,.172,14.511,.356,.244,.183,bronze)
      m.box(s*x,.213,14.412,.296,.147,.027,white)
    }
    m.box(s*2.963,.021,14.584,.054,1.726,.057,steel)
    board(m,s*2.963,1.57,14.632,.356,.496,{text:'♿',paper:'#275999',border:'#fff'},white,.047)
  }
}
const germanAmerican={
  x:459.85,z:-505.17,angle:2.23533,open:true,draw:german,
  collide(solid,post){
    solid(0,5.586,22.356,15.464)
    for(const s of [-1,1]){
      solid(s*2.137,14.824,.491,.81)
      solid(s*1.353,14.963,.514,.524)
      post(s*2.963,14.584,.074)
    }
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
    // Two reserved spaces flank the striped aisle aligned with the front doors.
    row(0,19.649,9,0,[],2.963)
    reservedPair(area,0,19.649,2.963)
    lawn(-14.98,22.58,6.52,2.887)
  }
}
export const banks=[firstHarrison,germanAmerican]
