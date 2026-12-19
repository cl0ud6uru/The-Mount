// The two sides of Highway 44 around Central Boulevard. Keep the original
// service roads, including the side entrance behind the grooming salon.
import {turn,shift,white,black,iron,steel,brick,metal,shingle,stone,
  panel,courses,panes,entrance,board,gable,vent,pot,shrub} from './kit.js'
import {type} from './lettering.js'
import {surface} from '../pavement.js'
import {sculpture} from '../sissyPatio.js'
import {mower} from './tractorSupply.js'

const cream=0xe8dfc9,ivory=0xf4f1e7,slate=0x474853,wood=0x897062,navy=0x222f64,
  coffee=0x493d36,red=0xb62c36,blue=0x395fa3,clay=0xcf916e,brass=0xac9468,
  silver=0xc8c9c3,script='bold 1em "Brush Script MT", "Snell Roundhand", cursive'

function ridge(m,b,x,z,w,d,y,rise,roof,face,trim,cover=metal){
  m.place(shift(b,x,z,turn))
  gable(m,0,0,d+.56,w+.44,y,rise,roof,face,trim,metal,cover)
  m.place(b)
}
function overhead(m,x,z,w,h,n,tint,light=.732){
  m.box(x,.025,z,w+.158,h+.054,.122,iron)
  m.box(x,.031,z+.071,w,h,.051,tint)
  const rows=Math.round(h/.44)
  for(let i=1;i<rows;i++)panel(m,x,.034+h*i/rows,z+.1,w,.014,0,steel)
  for(let i=0;i<n;i++){
    const u=x+(i+.5-n/2)*w/n
    m.box(u,h*light,z+.111,w/n*.495,.24,.043,black)
    panel(m,u,h*light+.024,z+.135,w/n*.451,.167,81)
  }
}

function salonType(c,w,h){
  for(const [dx,dy,tint] of [[-.008,.068,'#1d1922'],[0,0,'#f8f7ef']])
    type(c,'Critter Connection',w*(.5+dx),h*(.468+dy),w*.976,h*.854,tint,script)
}
function disc(c,w,h){
  c.save();c.scale(w/160,h/160)
  for(const [color,r] of [['#77bbbc',79],['#f7f5eb',72]]){
    c.fillStyle=color;c.beginPath();c.arc(80,80,r,0,Math.PI*2);c.fill()
  }
  type(c,'Critter Connection',80,48,118,22,'#42767a',script)
  type(c,'CC',80,88,86,50,'#28252b','italic 1em Georgia')
  c.fillStyle='#3b3336'
  for(const [x,y,r] of [[80,128,8],[68,120,3],[75,113,3],[85,113,3],[92,120,3]]){
    c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()
  }
  c.restore()
}
const salonSign=[5.827,43.241],porch=[-1.764,.952,3.668,6.384]
function roundSign(m,b){
  const leg=shift(b,...salonSign,turn-.057)
  m.place(leg)
  m.box(0,-.03,0,.598,1.551,.172,black)
  sculpture(m,0,0).rod([0,1.687,-.098],[0,1.687,.098],.634,.634,0x75babc,26)
  for(const a of [0,Math.PI]){
    m.place(shift(leg,0,0,a))
    m.sign(0,1.687,.108,1.291,1.291,disc)
  }
  m.place(b)
}
const salon={
  x:-1804.42,z:1434.24,angle:-1.27562,rotation:-turn,open:true,
  draw(m,b,near){
    m.place(b)
    if(near){
      for(let i=1;i<=29;i++){
        const y=.132+i*.186,w=16.087*Math.min(1,(5.718-y)/2.519)
        panel(m,0,y,10.465,w,.018,0,0x32333f)
      }
      for(const x of [-.313,5.024])pot(m,x,.036,12.236,.252,false,0x976044)
      for(const x of [6.966,7.873,8.787])shrub(m,x,12.28,.318,.472)
      m.box(1.419,2.173,10.593,.126,.231,.196,iron)
      m.box(1.419,2.212,10.66,.082,.129,.136,ivory)
      m.sign(5.248,1.902,10.589,.765,.233,{text:'OPEN',ink:'#fffbef'})
      for(const x of [-2.811,.106,5.94])m.box(x,.04,14.521,1.716,.091,.161,0x858074)
      return
    }
    m.box(0,-.052,-.598,16.103,3.264,22.067,slate)
    gable(m,0,-.598,16.771,22.52,3.192,2.573,0x4a4b4d,slate,white,0,metal)
    m.box(0,.021,10.475,16.092,.128,.071,white)
    for(const s of [-1,1]){
      m.box(s*7.987,.032,10.483,.152,3.217,.119,white)
      m.place(shift(b,s*8.06,-.598,s*turn))
      for(let i=1;i<17;i++)panel(m,0,.132+i*.186,.012,22.047,.019,0,0x343440)
      m.place(b)
    }
    for(const x of [-5.136,-.243,5.128])panes(m,x,.667,10.533,1.894,1.627,1,white)
    entrance(m,2.457,.041,10.568,1.126,2.267,white,false)
    for(const x of porch){
      m.box(x,.016,12.814,.479,1.03,.479,0xd0b899,stone)
      m.box(x,1.021,12.814,.555,.099,.555,0xada290)
      m.box(x,1.12,12.814,.181,1.59,.181,wood)
    }
    m.box(2.31,2.589,11.789,8.286,.189,2.7,white,0,0,true)
    gable(m,2.31,11.777,8.924,3.092,2.713,1.49,0x424450,slate,white,0,shingle)
    m.sign(2.31,3.204,13.198,3.501,.56,salonType)
    roundSign(m,b)
  },
  plan({area,walk,tree}){
    area(2.047,27.537,12.193,30.518,-.066,0x797674,surface.old,-.019)
    area(9.87,18.547,29.26,12.135,0,0x898581,surface.old,-.019)
    area(16.184,1.7,16.849,26.47,0,0x777471,surface.old,-.019)
    walk(1.428,12.131,13.897,3.59)
    for(let i=0;i<5;i++)area(-4.27+2.917*i,16.58,.073,4.911,0,0xedd9b7,surface.paint,.007)
    tree(8.226,41.91,3.832,1)
    for(const [x,z,h] of [[-10.435,41.53,10.16],[-14.703,33.817,8.712],[-14.297,27.222,5.153],[-20.411,30.655,6.912]])
      tree(x,z,h)
  },
  collide(solid,post){
    solid(0,-.598,16.103,22.067)
    for(const x of porch)solid(x,12.814,.478,.478)
    for(const x of [-.313,5.024])post(x,12.236,.222)
    solid(...salonSign,.605,.177,turn-.057)
  }
}

// A curved, tapered roadside flag with the upper spar bent over the
// leading edge. Both sides carry lettering so they read along the road.
function flag(m,b,x,z,a,label){
  const frame=shift(b,x,z,a)
  m.place(frame)
  const {rod}=sculpture(m,0,0)
  const corners=[[0,.917],[.795,1.122],[.727,3.811],[.588,4.156],[.324,4.456],[0,4.545]]
  rod([0,.012,0],[0,4.545,0],.024,.013,iron,5)
  for(let i=2;i<5;i++)rod([...corners[i],0],[...corners[i+1],0],.014,.014,iron,5)
  for(const s of [1,-1]){
    const p=i=>[corners[i][0],corners[i][1],0]
    for(let i=1;i<=4;i++)m.face(p(0),p(s>0?i:i+1),p(s>0?i+1:i),null,0,red)
    m.place(shift(frame,.364,0,s>0?0:Math.PI))
    m.sign(0,2.531,.009,.69,2.849,label)
    m.place(frame)
  }
  m.place(b)
}
function banner(c,w,h,text,ink){
  c.save();c.translate(w/2,h/2);c.rotate(-Math.PI/2)
  type(c,text,0,0,h*.913,w*.79,ink,'italic 900 1em Arial')
  c.restore()
}
const serviceFlag=(c,w,h)=>banner(c,w,h,'AC SERVICE','#ffe687')
const saleFlag=(c,w,h)=>banner(c,w,h,'MATTRESS','#f8f5e7')
function serviceSign(c,w,h){
  const font='900 1em Arial Black, Arial'
  for(const [offset,ink] of [[.108,'#502525'],[0,'#c3192a']])
    type(c,'BULLITT Automotive Care',w*.5,h*(.451+offset),w*.978,h*.834,ink,font)
}
function sideLettering(c,w,h){
  c.fillStyle='#f9f7eb';c.fillRect(0,0,w,h)
  type(c,'BULLITT',w*.255,h*.51,w*.45,h*.62,'#252d42','italic 900 1em Arial')
  type(c,'Automotive Care',w*.733,h*.52,w*.465,h*.439,'#be283a')
}
const automotive={
  x:-1683.65,z:1396.76,angle:-2.93106,
  draw(m,b,near){
    m.place(b)
    if(near){
      for(const x of [-9.182,0,13.981]){
        m.box(x,4.254,12.827,.41,.185,.23,steel)
        m.box(x,4.259,12.927,.361,.127,.087,white)
      }
      m.sign(-5,2.182,12.813,1.823,.446,{text:'FINANCING',ink:'#eeb849'})
      m.sign(-6.208,2.65,12.813,.674,.327,{text:'OPEN',ink:'#e4513b'})
      board(m,10.448,2.2,12.82,.571,.166,{text:'9163',paper:'#252731'},black,.048)
      for(const z of [3.244,-.811])vent(m,16.302,.016,z,1.12,1.422,.81)
      mower(m,b,-25.496,13.09,.179,0xe5ab28)
      mower(m,b,-27.94,12.908,-.381,iron)
      flag(m,b,-10.377,30.083,1.113,serviceFlag)
      return
    }
    m.box(0,-.049,0,31.1,5.104,25.33,0xd8d8d4,metal)
    ridge(m,b,0,0,31.1,25.33,5.002,2.287,0x64728d,white,steel)
    for(const a of [0,turn,Math.PI,-turn]){
      const side=Math.abs(a)===turn,w=side?25.33:31.1,z=side?15.55:12.665
      m.place(shift(b,0,0,a))
      courses(m,0,.028,z+.014,w,4.973,0xe3e2df,metal,4.507)
      m.box(0,.02,z+.028,w,.337,.076,0x827c77,stone)
      m.box(0,.361,z+.029,w,.833,.071,navy,metal)
      m.box(0,4.92,z+.057,w+.164,.106,.192,steel)
      if(a===turn){
        panes(m,-10.46,.514,15.641,3.441,2.728,3,white)
        board(m,-7.849,3.929,15.694,9.564,1.123,sideLettering,white,.07)
        for(const x of [-4.931,-1.052])panes(m,x,1.381,15.646,.857,.906,1,white)
        overhead(m,4.121,15.68,4.609,3.897,3,white)
        entrance(m,8.28,.024,15.663,.995,2.397,white,false)
      }
      for(const s of [-1,1])m.box(s*(w/2-.054),.012,z+.066,.131,4.96,.095,navy)
    }
    m.place(b)
    overhead(m,.44,12.748,5.028,3.854,4,white)
    for(const x of [-8.702,8.937])entrance(m,x,.036,12.789,2.04,2.359,silver)
    for(const x of [-13.042,-5.328,12.794])panes(m,x,.493,12.744,3.457,2.695,3,white)
    m.sign(-8.792,4.381,12.781,10.197,.795,{text:'AUTO REPAIR',ink:'#bc1d2b'})
    m.sign(8.431,4.381,12.781,10.722,.831,serviceSign)
  },
  plan({area,row}){
    area(-.098,18.533,33.179,12.226,0,0xc1b59f,surface.stone)
    area(20.893,4.127,11.517,38.607,0,0xbcb29e,surface.stone)
    area(2.937,-16.098,36.973,8.667,0,0x938a7f)
    row(-8.684,15.781,5,0,[0,1,3],2.988)
    row(10.162,15.781,3,0,[0,2],3.139)
    area(-24.8,6.384,17.332,16.419,0,0xaaa292)
  },
  collide(solid,post){
    for(const z of [3.244,-.811])solid(16.302,z,1.12,1.422)
    solid(-25.496,13.09,1.487,1.569,.179)
    solid(-27.94,12.908,1.487,1.569,-.381)
    post(-10.377,30.083,.079)
  }
}

function spalding(c,w,h){
  c.fillStyle='#5c2127';c.fillRect(0,0,w,h)
  c.strokeStyle='#eae3d8';c.lineWidth=h*.028;c.strokeRect(h*.044,h*.044,w-h*.088,h*.912)
  type(c,'SPALDING',w*.505,h*.287,w*.895,h*.393,'#fff4df','italic bold 1em Georgia')
  type(c,'MATTRESS',w*.389,h*.728,w*.626,h*.314,'#fff4df','italic bold 1em Arial')
  type(c,'Plus',w*.82,h*.72,w*.26,h*.482,'#fff4df',script)
}
// The small sign in the grass is nearly edge-on when looking directly
// across the road. Support both faces on the splayed black feet.
const portable=[4.184,43.598],flags=[[-5.233,39.911,1.138],[1.392,42.354,1.214]]
function showroomSigns(m,b){
  for(const a of [turn,-turn]){
    m.place(shift(b,...portable,a))
    for(const u of [-.886,.886]){
      m.box(u,.022,0,.108,.077,.714,black)
      m.box(u,.072,.018,.073,1.218,.076,black)
      sculpture(m,u,0).rod([0,.636,.029],[0,.122,.309],.032,.032,black,5)
    }
    board(m,0,.754,.073,1.733,1.012,{text:'SPALDING MATTRESS',sub:'FURNITURE   SALE',ink:'#191618',paper:'#f5f2e6'},black,.093)
  }
  for(const args of flags)flag(m,b,...args,saleFlag)
  m.place(b)
}
function delivery(m,b){
  const frame=shift(b,-14.942,8.741,-turn)
  m.place(frame)
  const {rod}=sculpture(m,0,0)
  m.box(0,.424,0,1.981,.376,7.038,iron)
  m.box(0,.814,-1.394,2.38,2.311,5.03,white)
  m.box(0,.807,1.951,2.198,.684,1.549,ivory)
  m.box(0,.859,3.124,2.118,.471,.914,ivory)
  m.box(0,1.485,1.698,2.034,.717,1.034,0x333b41)
  m.box(0,2.168,1.694,2.193,.114,1.206,white)
  m.face([-1.027,1.464,2.697],[1.027,1.464,2.697],[1.027,2.19,2.206],[-1.027,2.19,2.206],81)
  m.box(0,.583,3.585,2.197,.231,.132,steel)
  m.box(0,.887,3.594,1.153,.365,.066,iron,5)
  for(const s of [-1,1]){
    m.box(s*.815,1.01,3.594,.347,.233,.069,cream)
    rod([s*1.044,1.438,2.695],[s*1.044,2.146,2.207],.055,.055,white,5)
    for(const z of [-2.494,2.791]){
      rod([s*.746,.461,z],[s*1.082,.461,z],.452,.452,black,10)
      rod([s*1.079,.461,z],[s*1.103,.461,z],.232,.232,silver,8)
    }
    m.place(shift(frame,1.196*s,-1.394,s*turn))
    m.sign(0,1.997,.014,2.592,1.132,spalding)
    m.place(frame)
  }
  m.place(b)
}
function mattressShop(m,b){
  // The front gable runs across the shallow showroom. The different
  // pitches behind it follow the staggered workshop footprint.
  const tan=0xd8c5b9,mahogany=0x865945
  for(const [x,z,w,d,h] of [[8.102,21.056,28.361,12.731,2.775],[2.671,-2.331,18.88,34.107,3.002],
    [-10.781,-14.437,14.411,28.476,3.884],[-8.755,7.927,4.021,3.693,2.656],
    [-5.177,-23.995,3.429,9.29,3.927],[-6.426,12.237,.779,5.193,2.991]]){
    m.box(x,-.039,z,w,h+.039,d,x>6?tan:cream,metal)
    if(d>12&&w<20)gable(m,x,z,w+.215,d+.291,h-.047,1.155,0xc7c5b9,cream,white,metal,metal)
    else if(d<12)m.box(x,h-.049,z,w+.222,.153,d+.126,silver,metal,metal)
  }
  ridge(m,b,8.102,21.056,28.361,12.731,2.759,1.231,white,cream,coffee)
  courses(m,8.102,0,27.447,28.356,2.811,tan,metal,3.173)
  // A very steep shingled apron wraps around both ends of the storefront.
  const lo=-6.457,hi=22.659
  for(let k=0;k<7;k++){
    const a=lo+k*(hi-lo)/7,d=(hi-lo)/7
    m.face([a,2.746,27.887],[a+d,2.746,27.887],[a+d,5.058,25.976],[a,5.058,25.976],shingle,mahogany)
    m.face([a,5.058,25.976],[a+d,5.058,25.976],[a+d,3.325,24.498],[a,3.325,24.498],shingle,mahogany)
  }
  for(const s of [-1,1]){
    const u=s>0?hi:lo
    const lip=[u,2.746,27.887],back=[u,3.325,24.498],top=[u,5.058,25.976]
    m.face(s>0?lip:back,s>0?back:lip,top,null,shingle,mahogany)
    m.box(u-s*.506,.052,27.506,.127,2.697,.142,coffee)
  }
  m.box(8.101,2.637,27.623,29.122,.147,.529,coffee,0,0,true)
  for(const x of [-2.399,-.548,1.999])panes(m,x,.843,27.542,1.122,1.619,1,white,2)
  entrance(m,3.79,.046,27.569,1.052,2.264,white,false)
  entrance(m,8.387,.048,27.571,1.041,2.257,white,false)
  panes(m,7.319,.288,27.528,.953,2.034,1,ivory)
  panes(m,17.801,.451,27.542,7.041,2.043,7,ivory)
  board(m,11.502,1.887,27.641,2.427,1.054,spalding,cream,.184)
  m.place(shift(b,22.299,21.056,turn))
  for(const x of [-1.581,3.396])panes(m,x,1.038,.076,.617,1.011,1,ivory,2)
  for(const x of [-4.08,4.948])m.box(x,.025,.072,.223,2.868,.077,mahogany)
  m.place(b)
}
const mattress={
  x:-1619.29,z:1389.56,angle:-2.69981,rotation:-.29249,
  draw(m,b,near){
    m.place(b)
    if(!near){
      mattressShop(m,b)
      showroomSigns(m,b)
      return
    }
    delivery(m,b)
    for(const x of [15.811,19.792])
      board(m,x,1.548,27.639,.719,.993,{text:'SALE',sub:'MATTRESSES',ink:'#eff49e',paper:'#304436',border:'#e2e68c'},black,.047)
    m.sign(20.805,1.794,27.635,.869,.304,{text:'OPEN',ink:'#ee5047'})
    m.box(11.518,.021,28.034,2.923,.117,.917,0x845641,72)
    for(const x of [10.576,11.348,12.126])shrub(m,x,28.073,.579,.984,.111)
    vent(m,23.025,.051,15.664,1.114,1.144,.973)
  },
  plan({area,walk,row}){
    area(6.693,31.364,31.161,10.019,0,0x9b948b)
    area(-4.896,32.58,15.502,5.126,-.247,0xa59d92)
    area(-12.181,15.862,10.192,28.987,-.127,0xaea398)
    area(26.112,7.456,6.364,55.719,0,0x948a7f)
    walk(8.113,28.067,28.411,1.414)
    row(17.743,31.57,3,0,[1],2.941)
    row(3.106,31.571,3,0,[2],2.94)
  },
  collide(solid,post){
    solid(...portable,.764,1.813)
    for(const [x,z] of flags)post(x,z,.074)
    solid(-14.942,8.741,7.811,2.38)
    solid(11.518,28.034,2.923,.917)
    solid(23.025,15.664,1.114,1.144)
  }
}

// The blue fabric hoods wrap a quarter-circle above each doorway.
function roundedHood(m,x,y,z,w){
  const l=x-w/2,r=x+w/2
  const p=(u,i)=>[u,y+.966*Math.sin(Math.PI*i/12),z+1.106*Math.cos(Math.PI*i/12)]
  for(let i=0;i<6;i++){
    m.face(p(l,i),p(r,i),p(r,i+1),p(l,i+1),0,blue)
    m.face(p(l,i+1),p(r,i+1),p(r,i),p(l,i),0,navy)
    m.face([l,y,z],p(l,i),p(l,i+1),null,0,blue)
    m.face([r,y,z],p(r,i+1),p(r,i),null,0,blue)
  }
  m.box(x,y-.128,z+1.087,w,.154,.044,0x314e8b)
}
function lambright(c,w,h){
  c.fillStyle='#f2ebd5';c.fillRect(0,0,w,h)
  type(c,'LAMBRIGHT’S',w*.5,h*.318,w*.941,h*.381,'#262422')
  type(c,'BODY SHOP INC.',w*.5,h*.755,w*.932,h*.298,'#262422')
}
const chain=[[15.47,25.662],[16.202,20.761]]
function apronChain(m){
  const {rod}=sculpture(m,0,0)
  for(const [x,z] of [...chain,[16.909,16.108]]){
    rod([x,.02,z],[x,.167,z],.227,.216,silver,9)
    rod([x,.161,z],[x,1.04,z],.049,.049,coffee,7)
    rod([x,1.024,z],[x,1.092,z],.06,.063,silver,7)
  }
  const [[x,z],[u,v]]=chain
  const point=t=>[x+t*(u-x),.996-1.761*t*(1-t),z+t*(v-z)]
  for(let i=0;i<10;i++)rod(point(i/10),point((i+1)/10),.015,.015,black,4)
}
const bodyShop={
  x:-1854.28,z:1334.54,angle:.20178,
  draw(m,b,near){
    m.place(b)
    if(near){
      apronChain(m)
      for(const x of [-5.912,-1.679])m.box(x,.005,12.732,.106,.779,.109,coffee)
      for(const x of [9.321,11.686,14.164])for(let i=0;i<8;i++)
        panel(m,x,1.377+.096*i,12.439,.711,.043,0,0x625749)
      m.sign(-8.256,1.052,12.484,.464,.14,{text:'OFFICE',paper:'#efece3',ink:'#57453c'})
      m.sign(13.028,1.112,12.553,.211,.23,{text:'OPEN',paper:'#28231f'})
      for(const x of [2.769,6.336])vent(m,x,5.124,-3.89,.846,.762,.493)
      return
    }
    m.box(0,-.048,0,30.47,5.056,24.59,ivory,metal)
    ridge(m,b,0,0,30.47,24.59,4.985,.526,0x958c80,white,coffee)
    courses(m,0,.011,12.317,30.47,4.999,ivory,metal,4.475)
    m.box(0,4.933,12.424,30.757,.166,.254,coffee)
    for(const x of [-15.136,-9.911,.872,10.546,15.118])m.box(x,.021,12.371,.139,4.992,.154,coffee)
    overhead(m,-3.839,12.387,3.787,4.412,3,0x79695f,.348)
    m.box(-8.256,.026,12.397,1.092,2.296,.145,coffee)
    m.box(-7.881,.973,12.501,.101,.065,.097,brass)
    roundedHood(m,-8.256,2.423,12.462,1.624)
    for(const x of [9.321,11.686,14.164])panes(m,x,.965,12.378,.906,1.323,1,coffee)
    entrance(m,13.028,.034,12.441,1.023,2.316,coffee,false)
    roundedHood(m,13.028,2.419,12.469,4.348)
    board(m,2.342,3.531,12.442,2.478,1.112,lambright,coffee)
    board(m,4.902,3.531,12.442,2.147,1.105,{text:'SIKKENS',ink:'#709baf',paper:'#ebe9d9',border:'#c8c8b9'},steel)
    for(const s of [1,-1]){
      m.place(shift(b,15.235*s,0,s*turn))
      courses(m,0,0,.021,24.59,4.983,white,metal,4.267)
      if(s>0)panes(m,-10.213,1.081,.089,.82,1.126,1,coffee)
    }
    m.place(b)
  },
  plan({area,walk}){
    area(-.476,21.853,34.576,19.213,0,0x524e4c,surface.old,-.018)
    area(18.03,35.802,6.696,16.436,.211,0x646160,surface.old,-.018)
    walk(-3.847,12.793,4.13,1.076)
    for(const x of [-8.256,13.028])walk(x,12.79,1.468,1.153)
  },
  collide(solid,post){
    const [[x,z],[u,v]]=chain
    solid((x+u)/2,(z+v)/2,.152,Math.hypot(u-x,v-z),Math.atan2(u-x,v-z))
    for(const p of [...chain,[16.909,16.108]])post(...p,.207)
    for(const x of [-5.912,-1.679])post(x,12.732,.075)
  }
}

function light(m,x,z){
  const {rod}=sculpture(m,x,z)
  rod([0,.014,0],[0,.857,0],.32,.312,0xaa9f8e,10)
  m.box(x,.776,z,.129,7.827,.12,coffee)
  for(const s of [1,-1]){
    m.box(x+.213*s,8.367,z,.457,.065,.073,steel)
    m.box(x+.341*s,8.264,z,.344,.242,.456,0x967e63)
    m.box(x+.341*s,8.235,z,.298,.064,.397,ivory,0,0,true)
  }
}
const portico=[-15.004,-7.421,.162]
const buildingA={
  x:-1893.17,z:1339.54,angle:.20925,open:true,
  draw(m,b,near){
    m.place(b)
    if(near){
      light(m,7.331,41.617)
      m.box(-2.834,.011,8.794,.112,.707,.121,iron)
      m.box(-2.834,.704,8.794,1.052,.076,.681,steel)
      for(const x of [-3.542,-2.109]){
        m.box(x,.415,8.794,.432,.068,.492,iron)
        for(const dx of [-.17,.17])m.box(x+dx,.02,8.794,.042,.425,.396,black)
      }
      board(m,-7.421,1.672,11.179,.372,.478,{text:'P',sub:'ACCESS',paper:'#527d97'},white,.05)
      for(const x of [-11.2,-3.591])m.box(x,3.765,9.136,1.113,.083,.294,ivory,0,0,true)
      return
    }
    m.box(0,-.056,-2.12,30.65,3.924,17.44,cream,metal)
    m.box(7.714,-.056,8.715,15.219,3.924,4.25,cream,metal)
    ridge(m,b,0,0,30.65,21.68,3.845,1.213,0x868176,cream,cream)
    courses(m,7.714,0,10.856,15.219,.936,clay,brick,2.777)
    courses(m,7.714,.936,10.856,15.219,2.893,cream,metal,3.855)
    courses(m,-7.632,0,6.618,15.36,2.123,clay,brick,2.877)
    courses(m,-7.632,2.126,6.618,15.36,1.713,cream,metal,3.697)
    for(const x of [-13.664,-9.947])panes(m,x,.732,6.713,2.692,1.394,1,coffee)
    for(const x of [-6.692,-1.772])panes(m,x,.093,6.721,2.739,2.442,2,black)
    entrance(m,-4.246,.039,6.729,1.929,2.471,black)
    for(const x of [...portico,7.719,15.074]){
      m.box(x,0,10.842,.676,.963,.62,clay,brick)
      m.box(x,.963,10.842,.509,2.859,.485,cream,63)
    }
    m.sign(-15.004,3.47,11.099,.411,.416,{text:'A',ink:'#36343a'})
    m.box(0,3.786,10.948,30.807,.17,.298,cream)
    for(const x of [3.996,11.498])panes(m,x,.02,10.946,2.558,2.492,1,iron,4)
  },
  plan({area}){
    area(-.84,26.814,33.804,31.688,0,0xbcb29f,surface.stone,-.018)
    area(-7.528,10.446,15.903,7.818,0,0xb57353,surface.brick,.007)
    area(-7.537,10.161,15.089,7.341,0,0xc9b49c,surface.brick,.009)
  },
  collide(solid,post){
    solid(0,-2.12,30.65,17.44)
    solid(7.714,8.715,15.219,4.25)
    for(const x of portico)solid(x,10.842,.676,.62)
    solid(-2.834,8.794,1.909,.675)
    post(7.331,41.617,.315)
  }
}
// The small aerial rectangle in the body shop's paved apron is absent
// from the street views from both directions.
const apron={x:-1861.12,z:1358.06,angle:.17226,cleared:true,open:true,draw(){}}
export const westServices=[salon,automotive,mattress,bodyShop,buildingA,apron]
