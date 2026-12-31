// Meadowview block, North Bardstown Road. The restaurant faces west,
// opposite the therapy center and two white gables on the hill.
import {turn,shift,white,black,iron,steel,brick,metal,glass,concrete,stone,
  courses,panes,panel,entrance,gable,board,pylon,shrub,lantern,bollard,vent,flat,shedRoof} from './kit.js'
import {type} from './lettering.js'
import {fanlight,ramp} from './sanctuary.js'
import {sculpture} from '../sissyPatio.js'
import {surface} from '../pavement.js'

const snow=0xf7f6ef, cream=0xd6ccba, pewter=0x59626b, tinted=0x303438,
  clay=0xa15d4c, bronze=0x493930, amber=0xe6b73a, sidewalk=0xb9ad97

function serviceDoor(m,x,z,paint=pewter){
  m.box(x,.008,z,1.131,2.295,.113,white)
  m.box(x,.024,z+.073,1.032,2.224,.042,paint)
  m.box(x+.357,1.046,z+.142,.172,.061,.075,steel)
  m.box(x,2.48,z+.08,.305,.167,.264,iron)
  m.box(x,2.446,z+.114,.247,.04,.146,0xffedcb,0,0,true)
}
function curb(m,x,z,w){
  m.box(x,.026,z,w,.121,.184,sidewalk,concrete)
}
function chinaName(c,w,h){
  c.fillStyle='#96272d';c.fillRect(0,0,w,h*.787)
  c.fillStyle='#f9ecd3';c.fillRect(0,.786*h,w,h*.215)
  type(c,'China Cafe',w*.498,h*.438,w*.944,h*.535,'#fff9ea','italic bold 1em Georgia')
  type(c,'CHINESE RESTAURANT',w*.5,h*.899,w*.836,h*.157,'#822d26')
}
function reader(c,w,h){
  c.fillStyle='#f6edda';c.fillRect(0,0,w,h)
  for(const [i,line] of ['DINE IN','& TAKE OUT','CHINA CAFE','686'].entries()){
    type(c,line,w*.5,h*(.147+.238*i),w*.934,h*.157,i===3?'#98251d':'#232323')
    c.fillStyle='#c5b49e';c.fillRect(0,h*(.237+i*.238),w,h*.015)
  }
}
// The pickup window projects from the middle of the west wall. Its return
// is visible from the curb through the break in the long metal skirt.
const diner={x:-257.96,z:-480.74,angle:-1.27909},turnToLane=.045
const cafeSign={x:9.831,z:20.177,a:1.511}
const dinerFrame=shift(diner,0,0,turnToLane)
const markers=[[-3.319,23.437,-.362],[10.388,21.669,turn]]
const cafeCurb=[[-6.54,3.178],[-6.54,13.398],[-6.274,15.588],[-5.716,17.041],[-4.591,19.672],
  [-3.497,23.746],[-2.396,27.616]]
const signCurb=[[6.975,11.283],[7.016,14.753],[7.363,15.782],[8.023,16.456],[9.974,16.908],
  [10.784,17.622],[11.134,18.468],[11.171,24.689],[11.029,26.491],[10.718,27.677]]
const front=10.897,rear=-11.643,left=-3.62,right=5.634,pickup=-5.29
const rim=e=>[
  [left-e,front+e],[right+e,front+e],[right+e,rear-e],[left-e,rear-e],
  [left-e,-2.584-e],[pickup-e,-2.584-e],[pickup-e,2.544+e],[left-e,2.544+e]
]
const dinerWalls=[
  [left,front],[-3.509,front],[-3.509,15.669],[5.597,15.669],[5.597,front],[right,front],
  [right,rear],[-.237,rear],[-.237,-15.937],[-3.543,-15.937],[-3.543,rear],[left,rear],
  [left,-2.584],[pickup,-2.584],[pickup,2.544],[left,2.544]
]
const deck=z=>4.077+.012*z
function mansard(m,near){
  const base=rim(.875),top=rim(.163)
  for(let i=0;i<base.length;i++){
    const next=(i+1)%base.length
    const [l,a]=base[i],[r,b]=base[next],[L,A]=top[i],[R,B]=top[next]
    const length=Math.hypot(R-L,B-A),nx=(A-B)/length,nz=(R-L)/length
    const p=(t,k,d=0)=>[l+(r-l)*t+k*(L-l+(R-L-r+l)*t)+d*nx,2.92+k*1.644,a+(b-a)*t+k*(A-a+(B-A-b+a)*t)+d*nz]
    if(!near){
      m.face(p(0,0),p(1,0),p(1,1),p(0,1),0,clay,[.78,.78,1.19,1.19])
      // Inside return hides the gap between the cap and pitched roof deck.
      m.face([R,3.892,B],[L,3.892,A],p(0,1),p(1,1),0,0x9b6c59)
      for(const [x,z,w,y,h,tint,d] of [[(r+l)/2,(a+b)/2,Math.hypot(l-r,a-b),2.857,.099,0x915140,.096],
        [(L+R)/2,(A+B)/2,length,4.491,.208,0xb57862,.223]]){
        m.box(x,y,z,nx?d:w+d,h,nx?w+d:d,tint)
      }
    }else{
      const count=Math.max(1,Math.round(length/.641))
      for(let j=0;j<count;j++){
        const t=(j+.5)/count,s=.014/length
        m.face(p(t-s,0,.023),p(t+s,0,.023),p(t+s,1,.023),p(t-s,1,.023),0,j%3?0xbc7964:0x864034)
      }
    }
  }
  if(near)return
  m.box(1.007,2.847,-.373,11.005,.073,24.29,bronze,0,0,true)
  m.box(-4.521,2.841,-.02,3.287,.079,6.878,bronze,0,0,true)
  shedRoof(m,left-.163,right+.163,front+.163,rear-.163,deck(front+.163),deck(rear-.163),3,0x968e87,steel)
  shedRoof(m,pickup-.163,left-.163,2.707,-2.747,deck(2.707),deck(-2.747),3,0x9d9891,steel)
  vent(m,.127,4.102,3.742,2.008,2.128,1.885)
  vent(m,-.045,3.937,-8.051,2.013,2.362,.984)
  for(const z of [-9.105,-5.076])vent(m,-2.708,deck(z)-.02,z,.762,.75,.394)
  m.box(.785,4.14,11.24,1.956,.734,.174,0x9f614d)
  m.box(.785,4.223,11.348,1.695,.577,.074,0xc4a28d)
}

function sunroom(m,b){
  const center=1.044
  m.box(center,.005,13.283,9.106,.543,4.772,0x8b6652,brick)
  courses(m,center,.037,15.681,9.095,.505,0x82604a)
  panes(m,center,.548,15.652,9.094,1.551,11,bronze,1)
  for(const s of [-1,1]){
    m.place(shift(b,center+4.553*s,13.281,s*turn))
    panes(m,0,.543,.039,4.743,1.625,5,bronze)
    // The side glazing rises under the fabric, with a mullion at each pane.
    const high=t=>2.918-t*.234-.083*Math.max(0,(t-2.028)/.349)
    for(let i=0;i<5;i++){
      const a=-2.379+i*.949,c=a+.948
      const p=(x,y)=>[x,y,.071]
      m.face(p(a,2.155),p(c,2.155),p(c,high(-s*c)),p(a,high(-s*a)),0,tinted)
      m.box(a,2.144,.077,.063,high(-s*a)-2.144,.088,bronze)
    }
  }
  m.place(b)
  // Dark sloped cloth and the brighter, rounded roll along the street.
  const edge=[[10.941,3.469],[14.89,2.546],[15.311,2.453],[15.647,2.284],
    [15.868,2.008],[15.973,1.651],[15.979,1.47]]
  const cloth=[1,1,1.13,1.043,.851,.726,.621]
  for(let j=0;j<11;j++){
    const x=center-4.681+.851*j
    for(let k=1;k<edge.length;k++){
      const [z,y]=edge[k-1],[u,v]=edge[k]
      const a=[x,v,u],d=[x+.851,v,u],e=[x+.851,y,z],f=[x,y,z]
      m.face(a,d,e,f,0,k===1?0x4f3134:j%4===1?0x84373c:0x773239,[cloth[k],cloth[k],cloth[k-1],cloth[k-1]])
      m.face(f,e,d,a,0,0x432129)
    }
  }
  m.sign(center,2.855,13.763,2.445,.345,{text:'China Cafe',ink:'#ffe5c6',font:'italic bold 1em Georgia'},-4.278)
}
function cafe(m,b,near){
  m.place(b)
  mansard(m,near)
  if(!near){
    m.box(1.007,-.052,-.373,right-left,2.963,front-rear,0x875a41,brick)
    m.box((pickup+left)/2,-.041,-.02,left-pickup,2.959,5.128,0x895a43,brick)
    flat(m,-1.89,-13.79,3.306,4.294,2.873,0x79675a,63,bronze)
    courses(m,1.007,.025,10.911,9.248,2.827,0x955941)
    sunroom(m,b)
    for(const s of [-1,1]){
      m.place(shift(b,s>0?right:left,0,s*turn))
      courses(m,.373*s,.004,.018,22.539,2.866,0x886049)
      for(const v of [7.618,9.541])panes(m,-s*v,.729,.115,1.489,2.061,1,bronze,1,84)
      entrance(m,-4.741*s,.034,.073,1.134,2.632,bronze,false)
      for(const v of [6.17,10.717])m.box(-s*v,.027,.121,.389,2.841,.267,0x886049,brick)
    }
    m.place(shift(b,pickup,0,-turn))
    panes(m,-.361,1.067,.082,1.828,1.317,2,black)
    m.box(-.361,.986,.269,2.081,.094,.517,steel)
    m.box(-.361,2.405,.335,2.086,.139,.772,bronze)
    for(const x of [-2.182,1.416])panes(m,x,1.251,.061,.629,1.14,1,bronze)
    const {x,z,a}=cafeSign
    pylon(m,b,x,z,a,3.896,2.074,4.023,chinaName,white,.223,1.099)
    for(const r of [0,Math.PI]){
      m.place(shift(b,x,z,a+r))
      board(m,0,2.605,.01,2.123,1.696,reader,cream,.226)
    }
    return
  }
  for(const s of [-1,1]){
    m.place(shift(b,s>0?right:left,0,s*turn))
    for(const u of [7.618,9.541]){
      m.box(-u*s,.669,.14,1.651,.119,.184,bronze)
      for(let i=0;i<12;i++)m.box(-u*s,1.493+i*.098,.184,1.33,.047,.024,0xb6b1a4)
    }
    board(m,-9.541*s,1.869,.222,.585,.247,{text:'OPEN',ink:'#ff4d35',paper:'#221f22'},bronze,.041)
    m.box(-4.76*s,1.068,.154,1.075,.139,.036,0xa48265)
    m.box(-5.79*s,1.968,.22,.183,.354,.237,cream)
  }
  m.place(shift(b,6.171,7.171,turn))
  for(const x of [-.686,.686])m.box(x,.036,0,.121,.409,.394,bronze)
  m.box(0,.444,0,1.835,.079,.417,0xbba585)
  m.place(shift(b,0,rear,Math.PI))
  serviceDoor(m,-2.472,.031)
  m.place(b)
  for(const z of [-1.577,.867])bollard(m,-5.987,z,amber)
  for(const [x,z,a] of markers){
    m.place(shift(b,x,z,a))
    m.box(0,.015,0,.071,.741,.069,white)
    m.box(0,.683,0,1.093,.547,.078,white)
  }
  for(const edge of [cafeCurb,signCurb])for(let i=1;i<edge.length;i++){
    const [x,z]=edge[i-1],[u,v]=edge[i]
    m.place(shift(b,(u+x)/2,(z+v)/2,Math.atan2(u-x,v-z)))
    m.box(0,.015,0,.146,.102,Math.hypot(u-x,v-z)+.024,amber)
  }
  m.place(b)
  m.box(6.985,.016,.251,.141,.121,22.936,amber)
  m.box(-6.548,.012,-.083,.151,.109,6.542,amber)
  for(const z of [-6.55,-3.66,-.77,2.12])m.box(7.157,.024,z,.177,.125,1.845,sidewalk)
}
const restaurant={
  ...diner,rotation:turnToLane,draw:cafe,
  revision:{height:4.874,roofColor:clay,p:dinerWalls.map(([x,z])=>{
    const p=shift(dinerFrame,x,z)
    return [p.x,p.z]
  })},
  plan({area,row,patch,walk,tree}){
    area(1.995,-4.232,31.992,41.417,0,0x605c5a,surface.old,-.019)
    area(12.889,17.587,11.968,21.809,-.017,0x625c58)
    area(-8.291,20.754,7.049,21.191,.331,0x655f59)
    walk(6.338,.743,1.495,24.779)
    walk(-5.046,.184,3.11,23.821)
    area(1.043,15.49,9.601,2.595,0,0x9e8a73,surface.gravel)
    patch([[-5.72,16.862],[10.25,16.862],[10.975,18.462],[-5.04,18.462]],.018,0x85945a,surface.grass)
    patch([[-5.04,18.462],[10.975,18.462],[10.888,27.634],[-2.398,27.634]],.018,0x85945a,surface.grass)
    row(9.592,.694,8,turn,[4,6],2.886,2)
    tree(-15.204,-4.344,4.747,0)
  },
  collide(solid,post){
    const {x,z,a}=cafeSign
    solid(x,z,2.398,.226,a)
    for(const [u,v,r] of markers)solid(u,v,1.093,.078,r)
    for(const s of [-1,1])post(x+s*1.099*Math.cos(a),z-s*1.099*Math.sin(a),.124)
    solid(6.171,7.171,1.835,.405,turn)
    for(const z of [-1.577,.867])post(-5.987,z,.103)
    solid(-5.559,-.361,.517,2.081)
  }
}

// The 2024 view shows the former auto store with its red parking lights,
// blank overhanging fascia and EICS decals across the corner glazing.
const burgundy=0x963f4a, blue=0x173e86
const clinicLights=[[-14.766,26.823,1],[6.761,49.203,-1],[26.541,10.526,-1],[26.541,39.242,-1]]
function lamp(m,x,z,s){
  m.box(x,.012,z,.653,.896,.653,0x9d9281,concrete)
  m.box(x,.895,z,.144,6.13,.144,burgundy)
  m.box(x+s*.382,6.894,z,.808,.132,.145,burgundy)
  m.box(x+s*.597,6.779,z,.638,.258,.457,0x75483c)
  m.box(x+s*.597,6.753,z,.592,.03,.405,0xfff3dc,0,0,true)
}
function eicsMark(c,w,h){
  for(let i=0;i<10;i++){
    c.fillStyle=['#4b9c55','#cca81d','#125b9c','#ea8135'][i%4]
    c.beginPath();c.arc(w*(.494+.33*Math.cos(i*.6283)),h*(.496+.335*Math.sin(i*.6283)),h*.077,0,Math.PI*2);c.fill()
  }
  type(c,'★',w*.5,h*.496,w*.579,h*.413,'#294e9b')
}
function decalBay(m,x,n,width,skip=false){
  const pitch=width/n
  m.box(x,.012,0,width,3.968,.112,tinted)
  for(let i=0;i<n;i++){
    const u=x+(i+.5-n/2)*pitch
    if(skip&&i===2){
      entrance(m,u,.037,.112,pitch,2.319,tinted,false)
      panel(m,u,2.366,.068,pitch-.068,1.557,glass)
      m.sign(u,1.581,.19,.575,.185,{text:'673'})
      continue
    }
    panel(m,u,.08,.061,pitch-.069,3.781,84,0xededdf)
    m.box(u,.102,.067,pitch-.072,1.228,.018,blue)
    m.box(u,.931,.078,pitch-.066,.047,.03,steel)
    m.box(u,1.33,.064,pitch-.071,.749,.027,0xebe7d8)
    if(i%2===1)m.sign(u,1.644,.122,.871,.862,eicsMark)
    else m.sign(u,1.662,.119,pitch*.786,.428,{text:'EICS',ink:'#254993',font:'italic 900 1em Arial'})
  }
}
function clinic(m,b,near){
  m.place(b)
  if(!near){
    // Cut the entrance into the northeast corner. The beam above it
    // continues out to a single post, leaving the space beneath open.
    m.box(-3.006,-.051,0,16.216,4.078,31.799,0xd5d1c4,brick)
    m.box(8.105,-.032,-3.002,6.004,4.025,25.797,0xd5d1c4,brick)
    m.face([5.102,0,15.901],[11.108,0,9.895],[11.108,4.012,9.895],[5.102,4.012,15.901],0,0x6d7371)
    courses(m,-5.572,.036,15.921,11.058,3.986,0xe8e4d8,brick)
    serviceDoor(m,-4.016,15.942)
    m.box(0,3.919,0,23.456,2.01,32.948,0xb6b3aa,63,0,true)
    m.box(0,5.931,0,23.588,.115,33.027,steel,0,3)
    m.box(2.893,3.969,16.471,17.711,2.481,.221,pewter)
    m.box(11.718,3.969,8.412,.164,2.481,16.327,pewter)
    m.box(2.901,3.896,16.549,17.818,.135,.278,0x808890)
    m.box(11.721,3.896,8.442,.259,.135,16.293,0x808890)
    m.box(11.239,.042,15.936,.182,3.923,.182,iron)
    m.place(shift(b,2.033,15.953))
    decalBay(m,0,4,6.193)
    m.place(shift(b,8.139,12.938,turn*.5))
    decalBay(m,0,6,8.545,true)
    m.place(shift(b,11.126,0,turn))
    for(const x of [-2.643,7.473])serviceDoor(m,x,.024)
    m.place(b)
    for(const [x,z,s] of clinicLights)lamp(m,x,z,s)
    return
  }
  for(const x of [5.715,9.806])bollard(m,x,17.005,amber)
  for(let i=0;i<15;i++)m.box(-11.506+i*.375,3.933,16.513,.055,1.948,.076,0x9c998f)
  for(let i=0;i<4;i++)curb(m,-10.452+2.933*i,17.138,1.819)
  for(const x of [-11.7,-6.04,-1.981,3.824,7.373,11.117])shrub(m,x,50.87,.341,.403)
  // Curbside mailbox with a raised red flag.
  m.box(16.727,.022,51.573,.129,1.102,.129,0x534838)
  m.box(16.727,1.083,51.573,.344,.306,.484,iron)
  m.box(16.548,1.225,51.626,.038,.181,.063,burgundy)
  for(const x of [-6.765,3.86])vent(m,x,6.046,-6.406,2.871,1.842,.834)
  m.place(shift(b,0,-15.934,Math.PI))
  serviceDoor(m,2.377,.041)
}
const therapy={
  x:-339.09,z:-429.54,angle:1.86545,draw:clinic,open:true,
  plan({area,row,walk,lawn}){
    area(4.315,32.753,37.46,33.459,0,0xb7ad9d,surface.old)
    area(18.761,-1.183,15.313,36.962,0,0xa99e90,surface.old,-.019)
    area(4.699,-20.343,33.907,9.776,0,0x897f72)
    walk(.067,16.305,23.526,1.379)
    walk(9.533,13.957,4.686,4.344)
    lawn(.223,51.462,33.324,5.419)
    row(-2.914,20.115,7,0,[0,3],2.932,5)
    row(14.604,-2.018,8,turn,[1,2,5,7],2.795)
  },
  collide(solid,post){
    solid(-3.006,0,16.216,31.799)
    solid(8.105,-3.002,6.004,25.797)
    solid(6.716,11.498,8.499,4.255,turn*.5)
    for(const [x,z] of clinicLights)post(x,z,.374)
    for(const x of [5.715,9.806])post(x,17.005,.113)
    post(11.239,15.936,.135)
    post(16.727,51.573,.172)
  }
}

function rose(m,x,z,size){
  shrub(m,x,z,size,size*1.161)
  const {round}=sculpture(m,x,z)
  for(let j=0;j<12;j++){
    const phi=j*2.4
    round(Math.sin(phi)*size*.925,(.586+.212*Math.sin(phi*2))*size,Math.cos(phi)*size*.925,
      .075,.062,.07,[0xa7333d,0xee6972,0xbf3736][j%3],5,3)
  }
}
function siding(m,b,x,z,w,d,y){
  m.place(b)
  m.box(x,-.062,z,w,y+.062,d,0xf5f4e9,63)
  m.box(x,.006,z,w+.031,.194,d+.031,sidewalk)
  for(const s of [-1,1]){
    m.place(shift(b,x+w*.5*s,z,s*turn))
    courses(m,0,.191,.013,d,y-.191,snow,63,4.9)
    for(const v of [-1,1])m.box(v*(d*.5-.077),.181,.02,.123,y-.194,.092,white)
  }
  m.place(b)
  courses(m,x,.192,z+d*.5+.011,w,y-.192,snow,63,4.709)
}
function lifeline(m,b,near){
  m.place(b)
  const trim=0xe8e8df
  if(!near){
    siding(m,b,0,-1.771,11.418,22.63,3.07)
    siding(m,b,.461,11.213,5.17,3.782,2.856)
    gable(m,0,-1.738,12.911,23.768,3.023,1.986,0x625e59,snow,trim,63)
    gable(m,.466,11.637,6.33,3.891,2.794,.939,0x66615a,snow,trim,63)
    for(const x of [-4.245,-2.806,3.612,5.064])panes(m,x,1.027,9.622,.812,1.723,1,trim)
    panes(m,.46,.742,13.184,1.093,1.371,3,trim,2)
    fanlight(m,.46,2.113,13.253,.522,trim)
    board(m,4.339,1.702,9.576,.592,.219,{text:'695',ink:'#50504a',font:'bold 1em Georgia'},snow,.067)
    m.place(shift(b,3.071,11.125,turn))
    entrance(m,0,.282,.077,1.257,2.237,trim,false)
    ramp(m,0,.268,.929,2.092,2.779)
    m.box(0,.005,.448,2.091,.266,.967,cream,concrete)
    for(const s of [-1,1]){
      m.place(shift(b,s*5.731,-1.791,s*turn))
      for(let i=0;i<8;i++)panes(m,-9.301+i*2.635,1.054,.062,.921,1.564,1,trim)
    }
    m.place(b)
    rose(m,.407,14.716,1.563)
    rose(m,-.686,21.235,.648)
    return
  }
  for(const s of [-1,1]){
    m.box(5.956*s,2.942,-1.639,.956,.143,23.68,snow)
    m.box(5.744*s,.066,9.391,.123,2.934,.151,trim)
    m.box(.466+s*2.887,2.778,11.576,.578,.132,3.982,snow)
    m.box(.461+s*2.612,.203,12.995,.087,2.654,.104,trim)
    // Short exposed returns from the two gutters to the vestibule corners.
    const {rod}=sculpture(m,.461,13.074)
    rod([s*3.095,2.806,0],[s*3.095,2.651,0],.047,.047,steel)
    rod([s*3.095,2.651,0],[s*2.608,2.524,0],.047,.047,steel)
    const x=s*1.926
    m.box(x,.018,19.091,.046,.271,.046,steel)
    m.box(x,.259,19.091,.145,.115,.238,iron)
    m.box(x,.264,18.961,.12,.104,.036,0xf8eac8)
  }
  m.box(3.096,2.032,12.612,.123,.295,.152,iron)
  m.box(3.219,2.065,12.612,.143,.184,.14,0xeadfbe)
  m.box(3.219,2.249,12.612,.201,.069,.199,bronze)
  const {rod,round}=sculpture(m,5.226,22.843)
  rod([0,0,0],[0,.599,0],.184,.172,0x869175,8)
  round(0,.593,0,.174,.076,.174,0xa9b59a,8,4)
  // Leave the striped aisle beside the entrance ramp free of wheel stops.
  m.place(shift(b,7.09,.79,turn))
  for(let i=1;i<7;i++)curb(m,(i-3)*2.888,0,1.633)
  m.place(shift(b,0,-13.128,Math.PI))
  serviceDoor(m,-2.902,.01,trim)
}
const chapel={
  x:-325.28,z:-473.32,angle:1.87192,draw:lifeline,
  plan({area,row,lawn,walk}){
    area(16.579,3.241,19.292,40.138,0,0x9b9488)
    area(19.952,24.626,8.033,9.481,0,0x9b9488)
    area(14.885,-17.884,7.943,19.916,.053,0x9b9488)
    lawn(-1.363,18.635,16.149,16.759)
    // Keep the ramp approach above the raised lawn and its stone edging.
    area(5.167,11.184,4.153,2.581,0,0xc8bfae,surface.stone,.024)
    walk(6.384,-.218,1.477,23.371)
    row(10.197,.79,7,turn,[3,6],2.888,0)
  },
  // The ramp and landing are walkable up to the surveyed side wall.
  collide(solid,post){
    post(5.226,22.843,.198)
  }
}

function lifelineSign(c,w,h){
  c.fillStyle='#191e24';c.fillRect(0,0,w,h)
  c.fillStyle='#db5936';c.beginPath();c.moveTo(.249*w,0)
  c.lineTo(w,0);c.lineTo(w,h);c.lineTo(.751*w,h);c.fill()
  for(const [v,paint] of [[.056,'#602b25'],[.642,'#cd5336']]){
    c.fillStyle=paint;c.fillRect(.46*w,h*v,.08*w,.312*h)
  }
  c.fillStyle='#6f3128';c.fillRect(.371*w,.235*h,.258*w,.084*h)
  type(c,'LifeLine',.5*w,.486*h,.744*w,.383*h,'#fff9e8','italic bold 1em Georgia')
  type(c,'COMMUNITY FELLOWSHIP',.5*w,.751*h,.669*w,.067*h,'#fff4dc')
}

// The white hall is set well back above the smaller chapel. Its entrance
// faces the street, opposite the longer edge used as the map's front.
// The higher, two-story front joins a wider, single-story rear wing.
const hallWings=[[0,7.192,16.15,14.443,5.732],[-.771,-9.359,17.935,18.773,3.73]]
function rearHall(m,b,near){
  m.place(b)
  if(!near){
    for(const part of hallWings)siding(m,b,...part)
    gable(m,0,7.267,16.943,15.18,5.667,2.58,0x42454a,snow,tinted,63,metal)
    gable(m,-.771,-9.354,18.704,19.416,3.663,2.878,0x42454a,snow,tinted,63,metal)
    for(const x of [-6.227,-3.019,.528,3.851,7.021]){
      panes(m,x,3.797,14.479,.772,1.462,1,iron)
      if(Math.abs(x)>3.4)panes(m,x,1.107,14.479,.761,1.514,1,iron)
    }
    entrance(m,.748,.041,14.519,2.348,2.469,black)
    for(const s of [-1,1])m.box(.748+s*2.157,-.02,18.281,.169,2.981,.169,iron)
    gable(m,.748,16.383,5.641,4.559,2.928,.856,0x41464a,white,iron,63,metal)
    // The LifeLine panel was still on this gable in September 2024.
    board(m,.759,6.696,14.784,2.902,1.442,lifelineSign,black,.134)
    for(const s of [-1,1]){
      m.place(shift(b,8.112*s,0,turn*s))
      for(const z of s<0?[8.114,12.301]:[3.28,8.114,12.301])for(const y of [1.092,3.781])
        panes(m,-s*z,y,.058,.845,1.455,1,tinted)
      if(s<0)entrance(m,4.811,.054,.062,1.506,2.183,iron)
      m.place(shift(b,-.771+9.005*s,0,turn*s))
      for(let i=0;i<5;i++)panes(m,s*(14.874-i*2.583),1.041,.058,.81,1.387,1,tinted)
    }
    return
  }
  for(const s of [-1,1]){
    m.box(8.034*s,.016,14.327,.156,5.715,.178,tinted)
    m.box(8.263*s,5.605,7.267,.417,.172,15.168,tinted)
    m.box(-.771+9.136*s,3.591,-9.354,.43,.172,19.401,tinted)
    m.box(.752+2.153*s,.008,18.273,.334,.229,.334,steel)
  }
  m.box(.751,.006,16.619,5.144,.067,4.314,cream,concrete)
  m.box(0,3.316,14.462,16.164,.054,.055,steel)
  m.box(.748,2.849,18.324,4.584,.146,.177,iron)
  m.place(shift(b,0,-18.803,Math.PI))
  serviceDoor(m,2.548,.073)
}
const hall={
  x:-379.96,z:-467.48,angle:-1.24293,rotation:Math.PI,draw:rearHall,open:true,
  plan({area,row,walk}){
    area(-1.47,25.479,29.669,22.034,0,0x969084,surface.old,-.02)
    // The side parking row faces away from the service lane.
    area(-16.034,2.976,11.36,40.173,0,0x908b81,surface.old,-.016)
    row(-18.97,.219,12,turn,[],2.791)
    walk(-9.627,4.811,3.272,1.751)
    walk(.775,16.66,6.274,4.414)
    row(-6.659,18.436,3,0,[1],2.859)
  },
  collide(solid,post){
    for(const [x,z,w,d] of hallWings)solid(x,z,w,d)
    for(const s of [-1,1])post(.748+s*2.157,18.281,.164)
  }
}


// 634 N Bardstown. A raised collar wraps the blue entrance at the corner
// of the vacant pharmacy. Seven diamonds punctuate the low storefront.
const shell=0xe2d7c8, border=0xeee4d1, masonry=0x958f84, cobalt=0x1d4480
function diamonds(m,x,z,n){
  m.box(x,2.771,z-.046,2.708*(n+2),.123,.105,white)
  for(let i=0;i<n;i++){
    const u=x+(i-(n-1)*.5)*2.708
    const corner=(j,r,d)=>[u+Math.sin(j*turn)*r,2.833+Math.cos(j*turn)*r,z+d]
    m.face(corner(0,.661,.081),corner(3,.661,.081),corner(2,.661,.081),corner(1,.661,.081),glass,0x9fa9b5)
    for(let j=0;j<4;j++){
      m.face(corner(j,.654,.127),corner(j+1,.654,.127),corner(j+1,.868,.127),corner(j,.868,.127),0,snow)
      m.face(corner(j,.866,.127),corner(j+1,.866,.127),corner(j+1,.866,-.041),corner(j,.866,-.041),0,white)
    }
  }
}
function chamfer(m,x1,z,x2){
  // Trim with short diagonal returns and square, full-height outer piers.
  const top=[[x1,5.615],[x1+1.277,6.945],[x2-1.277,6.945],[x2,5.615]]
  const bottom=[[x1+.919,5.232],[x1+1.71,6.066],[x2-1.71,6.066],[x2-.919,5.232]]
  for(let i=0;i<3;i++){
    const a=[...bottom[i],z],d=[...top[i],z],b=[...bottom[i+1],z],c=[...top[i+1],z]
    m.face(a,b,c,d,0,border)
    m.face(b,a,[...bottom[i],z-.541],[...bottom[i+1],z-.541],0,cream)
    m.face(d,c,[...top[i+1],z-1.56],[...top[i],z-1.56],0,border)
  }
  for(const x of [x1+.458,x2-.458])m.box(x,.008,z-.336,.918,5.607,.666,border)
  m.box((x1+x2)*.5,3.015,z-.613,x2-x1-1.821,3.065,1.028,shell,0,0,true)
}
function pharmacy(m,b,near){
  m.place(b)
  if(!near){
    m.box(-2.056,-.029,-.726,34.978,5.43,27.987,shell,62)
    m.box(17.486,-.032,-2.777,4.14,5.425,23.891,shell,62)
    m.box(0,5.289,-.778,39.253,.184,28.023,shell,0,3)
    m.box(-2.114,.018,13.279,34.841,1.148,.087,masonry,stone)
    courses(m,-2.206,.011,13.329,34.742,1.168,masonry,stone)
    diamonds(m,-3.647,13.328,7)
    // Two matching wings meet over the recessed doors.
    m.box(13.255,3.019,8.437,11.831,3.084,11.198,0xded5c8,62,0,true)
    m.box(13.255,6.088,8.437,10.335,.841,10.196,border,0,3)
    chamfer(m,6.935,14.511,19.985)
    panes(m,11.78,1.194,13.377,7.381,1.878,8,cobalt,2)
    m.box(11.756,1.142,13.415,7.533,.126,.254,white)
    m.place(shift(b,19.566,0,turn))
    m.box(2.817,.011,.024,23.835,1.165,.089,masonry,stone)
    courses(m,2.686,.013,.078,23.564,1.156,masonry,stone)
    diamonds(m,6.451,.089,3)
    panes(m,-5.686,1.185,.091,7.174,1.884,8,cobalt,2)
    m.box(-5.639,1.141,.107,7.236,.126,.234,white)
    chamfer(m,-14.51,.42,-1.681)
    m.place(shift(b,17.515,11.238,turn*.5))
    panes(m,0,.056,.021,5.832,3.024,7,cobalt)
    entrance(m,0,.067,.124,2.432,2.706,cobalt)
    m.box(0,2.791,.122,5.883,.107,.113,cobalt)
    m.place(shift(b,-19.58,-4.511,-turn))
    m.box(0,3.163,1.183,6.071,1.067,2.713,shell)
    panes(m,0,.881,.042,1.755,1.43,2,cobalt)
    m.box(0,.768,.331,2.025,.119,.636,iron)
    m.place(b)
    board(m,8.954,1.114,38.873,1.497,.972,{text:'Available',sub:'FOR LEASE',paper:'#f5f1e8',ink:'#ad3832',second:'#172738'},white,.089)
    for(const x of [8.394,9.514])m.box(x,.018,38.861,.114,.665,.093,white)
    lantern(m,-18.441,34.452,7.527,true)
    return
  }
  // Match the rhythm of plantings along the outer parking row, leaving
  // the south corner and the delivery drive open to Meadowview.
  for(let i=-4;i<8;i++){
    const r=i%4===0?1.281:.724
    shrub(m,i*4.663,34.72,r,r*.949)
  }
  for(let i=0;i<11;i++)shrub(m,43.584,-12.721+i*2.374,1.617,1.86+.116*Math.cos(i))
  for(const z of [15.098,11.522])bollard(m,20.866,z,amber)
  for(const x of [-11.986,-4.727,3.284,10.64])vent(m,x,5.475,-4.491,2.564,2.073,.941)
  m.place(shift(b,0,-14.792,Math.PI))
  serviceDoor(m,7.223,0)
  m.box(-7.213,.021,.054,3.528,3.621,.174,pewter)
  m.box(-7.213,.048,.176,3.221,3.415,.108,0xb0aba5,5)
  for(const x of [-9.234,-5.223])bollard(m,x,.772,amber)
}
const formerPharmacy={
  x:-224.45,z:-426.9,angle:-1.23702,draw:pharmacy,open:true,
  plan({area,row,walk}){
    area(6.469,23.988,70.612,19.626,0,0x67615f)
    area(31.113,-3.515,22.313,37.514,0,0x696361,surface.old,-.019)
    area(-24.166,-1.586,9.372,34.617,0,0x696362,surface.old,-.019)
    area(.395,-19.654,57.612,9.057,0,0x6e6867)
    walk(3.843,14.21,31.348,1.964)
    walk(20.865,2.036,2.586,26.313)
    walk(17.599,14.688,8.918,3.063)
    row(2.747,18.251,9,0,[],2.881,5)
  },
  collide(solid,post){
    solid(-2.056,-.726,34.978,27.987)
    solid(17.486,-2.777,4.14,23.891)
    solid(16.126,9.798,5.822,4.192,turn*.5)
    for(const x of [7.394,19.523])solid(x,14.176,.92,.676)
    solid(19.65,2.14,.676,.922)
    solid(8.954,38.873,1.502,.102)
    solid(-19.91,-4.511,.636,2.026)
    post(-18.441,34.452,.342)
    for(const z of [15.098,11.522])post(20.866,z,.101)
    for(const x of [9.234,5.223])post(x,-15.564,.102)
  }
}

export const northDining=[restaurant,therapy,chapel,hall,formerPharmacy]
