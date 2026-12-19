import {turn,shift,white,iron,black,steel,metal,concrete,flat,panes,entrance,
  gable,board,lantern,vent,courses,shrub,fence} from './kit.js'
import {type} from './lettering.js'
import {clearance,orderStation,pickup,lampRow} from './driveThrough.js'

// The two original footprints cover only small patches of the lots. Keep the
// measured wall rectangle, map outline, landscaping and collision in one frame.
function restaurant(site,model,parking,obstacles){
  const [u,v,w,d]=site.outline
  const offset=f=>(x,z,...args)=>f(u+x,v+z,...args)
  return {...site,open:true,
    draw(m,b,near){
      const local=shift(b,u,v)
      m.place(local)
      model(m,local,near)
    },
    plan({area,walk,row,lawn,tree}){
      parking({area:offset(area),walk:offset(walk),row:offset(row),lawn:offset(lawn),tree:offset(tree)})
    },
    collide(solid,post){
      solid(u,v,w,d)
      obstacles(offset(solid),offset(post))
    }}
}

const red=0xc32736,coal=0x514f50,tan=0xaa896e,chrome=0xcecdca
function script(c,w,h){
  for(const [y,color] of [[.578,'#302e2d'],[.49,'#fffbe9']])
    type(c,'Wendy’s',w*.5,h*y,w*.972,h*.781,color,'italic bold 1em Georgia')
}
function badge(c,w,h){
  c.save();c.scale(w/120,h/120)
  for(const [r,ink] of [[58,'#192e47'],[53,'#fff6e5']]){
    c.fillStyle=ink;c.beginPath();c.arc(60,60,r,0,2*Math.PI);c.fill()
  }
  c.fillStyle='#ce263c'
  for(const s of [-1,1]){
    c.beginPath();c.arc(60+s*43,53,16,0,2*Math.PI);c.fill()
    c.beginPath();c.moveTo(60+s*31,43);c.lineTo(60+s*28,77);c.lineTo(60+s*47,88);c.fill()
  }
  type(c,'W',60,62,62,46,'#ce263c','italic bold 1em Georgia')
  type(c,'1969',60,94,33,11,'#22405b')
  c.restore()
}
function parkingNotice(m,x,z){
  m.box(x,0,z,.054,1.976,.054,steel)
  board(m,x,1.793,z,.626,.462,{text:'MOBILE',sub:'PICKUP',paper:'#276896'},white,.055)
}
const lightsW=[[-18.56,16.148],[12.411,17.576],[20.972,-6.237],[-24.68,-16.887]]
function wendys(m,b,near){
  if(!near){
    // Tall charcoal window bays on the pick-up side. The dining room steps
    // down into a silver fascia that wraps around the front vestibule.
    flat(m,-4.815,0,11.77,11.726,5.741,tan,62,coal)
    flat(m,5.874,0,9.652,11.722,4.404,tan,62,chrome)
    for(const [x,w] of [[-9.395,2.619],[-.994,4.194]]){
      m.box(x,.023,5.881,w,5.739,.347,coal)
      m.box(x,5.711,5.888,w+.032,.112,.419,iron)
      pickup(m,x,6.121,w*.656,iron,chrome)
    }
    m.sign(-1.097,4.986,6.116,3.112,1.218,script)
    m.box(5.854,3.985,5.887,9.667,.438,.319,chrome)
    for(const x of [3.942,8.074])panes(m,x,.288,5.952,2.751,3.328,2,iron,2,83)
    for(const x of [-5.221,2.131,6.042])m.box(x,2.468,5.957,.269,.421,.159,white)
    m.box(0,.015,5.868,21.417,.204,.143,0x594638)
    m.place(shift(b,10.72,0,turn))
    panes(m,1.948,.26,.054,7.394,3.499,6,iron,2,83)
    entrance(m,-.132,.145,.199,1.985,3.143,iron)
    m.box(1.938,3.963,.072,7.376,.421,.233,chrome)
    m.box(.026,2.987,.603,4.245,.231,1.427,chrome,0,0,true)
    // Narrow street-facing edge of the tower is visible from the pickup lane.
    m.box(-4.1,.011,.061,3.712,6.742,.607,red)
    m.box(-4.1,6.688,.062,3.802,.117,.722,0xae2933)
    for(const y of [1.606,3.227,4.831])m.box(-4.1,y,.368,3.686,.024,.014,0xa82a34)
    m.sign(-4.071,5.793,.417,1.357,1.357,badge)
    m.place(shift(b,0,-5.881,Math.PI))
    m.box(-5.694,3.979,.024,9.674,.421,.25,chrome)
    for(const x of [-8.483,-5.203,-1.929])panes(m,x,.268,.058,2.523,3.191,2,iron,2,83)
    m.box(5.438,.013,.066,1.153,2.316,.151,coal,68)
    m.place(b)
    vent(m,-6.686,5.889,-2.364,2.788,1.685,.716)
    vent(m,2.526,4.553,-1.622,2.52,1.763,.724)
    // Low service court behind the end of the kitchen.
    flat(m,-12.217,-1.058,3.121,6.645,2.687,tan,62,coal)
    return
  }
  orderStation(m,b,-14.23,-2.616,-turn,red)
  clearance(m,b,-13.892,-8.498,Math.PI,red)
  for(const [x,z] of lightsW)lantern(m,x,z,7.91,true)
  for(const x of [3.451,6.35,9.249])parkingNotice(m,x,14.878)
  for(const x of [-20.751,-19.102,-17.42,-15.624,-13.973])shrub(m,x,15.517,.688,1.774)
  for(const z of [-5.377,-4.562,-3.711,-2.908,3.617,4.611,5.447])shrub(m,11.814,z,.623,.678)
  for(let i=0;i<10;i++)shrub(m,21.871,-12.9+i*2.25,1.174,2.739)
}

function wendyLot({area,walk,row,lawn,tree}){
  area(-2.612,-.332,41.118,31.929)
  area(-1.173,16.152,30.353,10.139)
  area(-18.634,-19.009,16.502,11.278)
  walk(11.743,.021,2.245,12.656)
  walk(1.908,-6.741,17.957,1.884)
  walk(-6.478,7.92,14.635,3.694)
  row(-.898,18.027,9,0,[1,3,6,8],2.899,5)
  row(-20.496,-1.178,6,turn,[2,4],2.874)
  row(-17.422,-19.048,5,0,[0,1,4])
  lawn(21.989,-2.932,3.618,27.019)
  lawn(-17.031,15.964,8.263,2.244)
  lawn(11.731,-4.411,1.365,3.039)
  lawn(11.731,4.434,1.365,3.009)
  tree(20.929,9.848,6.81);tree(-21.823,18.574,5.64)
}
function wendyObstacles(solid,post){
  solid(-12.217,-1.058,3.121,6.645)
  solid(-14.23,-2.616,1.066,2.443)
  solid(10.787,4.1,.591,3.732)
  post(-13.892,-8.498,.123)
  for(const [x,z] of lightsW)post(x,z,.273)
  for(const x of [3.451,6.35,9.249])post(x,14.878,.069)
  for(const x of [-10.495,-8.295,-2.611,.623])post(x,6.461,.111)
}
const wendy=restaurant({x:727.24,z:-133.77,angle:2.10127,rotation:-.85,
  outline:[-6.9,-21.585,21.4,11.726]},wendys,wendyLot,wendyObstacles)

const blue=0x283c77,paint=0xf2f0e9,mortar=0x9d876c,roof=0xbabbb6
function rooster(c,w,h){
  c.save();c.scale(w/100,h/100)
  c.fillStyle='#bc2135';c.beginPath();c.arc(50,50,49,0,Math.PI*2);c.fill()
  c.fillStyle='#fff'
  c.beginPath();c.ellipse(46,59,20,13,.296,0,Math.PI*2);c.fill()
  c.beginPath();c.ellipse(38,43,9,18,.312,0,Math.PI*2);c.fill()
  for(let i=0;i<3;i++){
    c.beginPath();c.ellipse(65+i*3,47,5,16,.162+i*.393,0,Math.PI*2);c.fill()
    c.beginPath();c.arc(37+i*5,24,4.4,0,Math.PI*2);c.fill()
  }
  c.beginPath();c.moveTo(36,28);c.lineTo(20,34);c.lineTo(37,35);c.fill()
  for(const x of [40,50])c.fillRect(x,68,4,13)
  c.fillStyle='#bc2135';c.fillRect(36,30,3,3)
  c.restore()
}
function zaxbys(c,w,h){
  type(c,'ZAXBY’S',w*.515,h*.561,w*.963,h*.811,'#14172a','900 1em Georgia')
  type(c,'ZAXBY’S',w*.485,h*.464,w*.963,h*.811,'#284887','900 1em Georgia')
}
function chickenSign(c,w,h){
  c.fillStyle='#f3f3e7';c.fillRect(0,0,w,h)
  c.save();c.translate(w*.042,h*.037);zaxbys(c,w*.916,h*.138);c.restore()
  c.save();c.translate(w*.231,h*.186);rooster(c,w*.538,w*.538);c.restore()
  c.fillStyle='#1e356c';c.fillRect(0,h*.582,w,h*.074)
  type(c,'CHICKEN',w*.5,h*.759,w*.823,h*.15,'#2a3450')
  type(c,'FINGERS',w*.5,h*.899,w*.785,h*.13,'#2a3450')
}
function shade(m,x,z,w,y=3.081){
  m.box(x,y,z+.472,w,.134,.999,black,0,metal,true)
  m.box(x,y+.119,z+.481,w+.055,.059,1.084,iron,0,0,true)
  for(const s of [-1,1]){
    const u=x+s*(w/2-.105)
    m.box(u,y-.702,z+.063,.059,.716,.122,black)
    for(const dx of [-.036,.036]){
      const v=u+dx
      m.face([v,y-.698,z+.115],[v,y,z+.814],[v,y,z+.666],[v,y-.561,z+.115],0,black)
    }
  }
}
function plankWall(m,x,z,w){
  courses(m,x,.029,z,w,.888,mortar,4,1.538)
  m.box(x,.931,z,w,.115,.184,iron)
  for(let j=0;j<21;j++)m.box(x,1.201+.203*j,z,w,.014,.036,0xceccc4)
  m.box(x,5.391,z,w,.205,.224,iron)
}
function zaxbysFront(m,b){
  flat(m,0,0,10.2,27.1,5.369,paint,62,iron)
  plankWall(m,0,13.572,10.178)
  for(const s of [-1,1]){
    const x=s*3.685
    panes(m,x,1.076,13.626,1.877,1.856,2,black,1,83)
    shade(m,x,13.684,2.339)
    lampRow(m,x,13.607,4.199,1.886,1)
    m.box(s*5.011,.951,13.612,.138,4.546,.147,black)
  }
  // A low transverse metal roof sits behind the smaller entrance gable.
  m.place(shift(b,0,8.696,turn))
  gable(m,0,0,8.951,10.701,5.542,1.163,roof,paint,iron,63,metal)
  m.place(b)
  m.box(0,.017,13.149,4.633,5.956,1.706,paint,63)
  gable(m,0,12.894,5.119,2.682,5.917,1.067,roof,paint,black,63,metal)
  for(const x of [-2.286,2.286])m.box(x,.011,14.007,.152,5.974,.161,black)
  entrance(m,0,.094,14.159,1.869,2.723,black)
  shade(m,0,14.232,3.748,3.087)
  m.sign(0,5.291,14.123,3.808,.919,zaxbys)
  m.sign(0,4.219,14.138,1.043,1.043,rooster)
  for(const x of [-1.499,1.499])lampRow(m,x,14.051,2.236,.697,1)
  for(const side of [-turn,turn]){
    m.place(shift(b,0,0,side))
    plankWall(m,0,5.126,27.04)
    for(const x of [-13.421,-4.433,4.532,13.421])m.box(x,.865,5.15,.16,4.658,.169,iron)
    if(side===turn){
      pickup(m,6.2,5.189,1.358,black,iron)
      pickup(m,10.471,5.189,1.458,black,iron)
      for(const x of [-11.753,-9.061,-6.366])panes(m,x,1.059,5.198,1.882,1.931,2,black,1,83)
      m.sign(-1.201,4.251,5.218,4.183,1.027,zaxbys)
    }else{
      for(const x of [2.146,5.324,8.467,11.578]){
        panes(m,x,1.069,5.198,2.421,1.973,2,iron,1,83)
        shade(m,x,5.241,2.763)
      }
      m.box(-9.007,.044,5.18,1.227,2.309,.124,iron,68)
    }
  }
  m.place(b)
  for(const z of [-10.511,-2.896])vent(m,1.151,5.511,z,2.134,1.561,.906)
}
const lightsZ=[[-8.931,23.767],[1.371,39.314],[20.011,23.421],[-21.937,-12.431],[22.45,-26.528]]
const pole=[-14.246,23.657],rail=[37.92,41.157,88.18,-.032]
function chicken(m,b,near){
  if(!near){
    zaxbysFront(m,b)
    m.box(pole[0],.019,pole[1],2.544,.322,.977,mortar,concrete)
    m.box(pole[0],.33,pole[1],2.293,4.141,.649,blue)
    for(const a of [0,Math.PI]){
      m.place(shift(b,...pole,a))
      m.sign(0,2.406,.341,2.104,3.963,chickenSign)
    }
    m.place(shift(b,rail[0],rail[1],rail[3]))
    fence(m,0,0,rail[2],1.185,0x262320,4)
    return
  }
  orderStation(m,b,6.479,3.943,turn,blue)
  clearance(m,b,7.119,9.615,0,blue)
  m.box(8.408,3.477,3.927,4.245,.224,3.768,iron,0,metal,true)
  for(const z of [2.361,5.483])m.box(6.56,.033,z,.146,3.452,.143,black)
  for(const [x,z] of lightsZ)lantern(m,x,z,x>18?7.846:6.85,true)
  for(let i=0;i<14;i++)shrub(m,-7.922+i*1.868,31.144,.395,.571+.044*Math.sin(i))
  for(let i=0;i<10;i++)shrub(m,-21.282,-7.175+2.83*i,.849,.678)
  for(const x of [-4.714,-3.716,-2.887,2.886,3.943,4.712])shrub(m,x,14.431,.452,.52)
  for(const z of [-3.153,-1.448,.191,1.26])shrub(m,-6.371,z,.613,.795)
}
function chickenLot({area,walk,row,lawn,tree}){
  area(1.416,-4.677,42.206,48.696)
  area(3.225,24.803,46.273,12.647)
  area(23.442,2.645,12.679,43.023)
  area(7.836,-29.768,19.806,8.494)
  walk(-.043,14.415,12.533,2.181)
  walk(-6.114,2.319,2.314,25.453)
  walk(8.338,-2.483,4.674,30.169)
  lawn(-21.623,5.306,1.801,30.988)
  lawn(4.126,30.989,28.319,1.423)
  lawn(-14.186,23.698,4.324,6.826)
  lawn(-3.753,14.444,2.535,.824)
  lawn(3.753,14.444,2.535,.824)
  row(4.131,23.245,8,0,[1,4,7],2.922,2)
  row(23.646,3.546,12,turn,[0,1,2,3,6,8],2.911)
  row(-17.424,.816,11,turn,[1,4,5,8],2.922)
  for(const x of [-7.811,10.277,27.660,45.036,60.833,74.781])
    tree(x,44.218+.032*x,6.13)
}
function chickenObstacles(solid,post){
  solid(0,13.781,4.631,.546)
  solid(...pole,2.544,.977)
  solid(rail[0],rail[1],rail[2],.153,rail[3])
  solid(6.479,3.943,1.035,3.271)
  post(7.119,9.615,.115)
  for(const [x,z] of lightsZ)post(x,z,.263)
  for(const z of [-11.444,-9.497,-7.127,-5.275])post(5.53,z,.108)
}
const zax=restaurant({x:734.13,z:-79.17,angle:1.96903,rotation:.13,
  outline:[.05,-10.542,10.2,27.1]},chicken,chickenLot,chickenObstacles)
export const springPlace=[wendy,zax]
