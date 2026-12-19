import {sculpture} from '../sissyPatio.js'
import {turn,white,black,iron,steel,brick,concrete,shift,courses,panes,entrance,
  board,lantern,bollard,shrub,vent,flat,fence,gable,panel} from './kit.js'
import {type} from './lettering.js'
import {carts} from './generalStores.js'

// The grocery and the fuel station use the same hand-drawn lettering. Its two
// flourishes span different letters, so leave room above and below the baseline.
function wordmark(c,w,h,ink){
  c.save()
  c.scale(w/245,h/98)
  c.strokeStyle=ink
  c.lineWidth=10
  c.beginPath()
  c.moveTo(8,10);c.lineTo(8,69)
  c.moveTo(8,48);c.lineTo(32,21);c.bezierCurveTo(46,5,70,2,105,12)
  c.moveTo(20,35);c.lineTo(44,68)
  for(const x of [54,219]){
    c.moveTo(x,26);c.lineTo(x,69)
    c.moveTo(x,46);c.quadraticCurveTo(x,28,x+22,30)
  }
  for(const x of [97,141]){
    c.moveTo(x+16.5,48);c.ellipse(x,48,16.5,17.5,0,0,Math.PI*2)
  }
  c.moveTo(157.5,26);c.lineTo(157.5,66)
  c.bezierCurveTo(157,92,127,96,91,82)
  c.moveTo(204,57);c.bezierCurveTo(190,76,165,62,173,41)
  c.bezierCurveTo(180,22,207,29,205,48);c.lineTo(173,48)
  c.stroke()
  c.restore()
}

function pumpFace(c,w,h){
  c.fillStyle='#252628';c.fillRect(0,0,w,h)
  c.fillStyle='#d5d6c9';c.fillRect(w*.048,h*.059,w*.494,h*.513)
  c.fillStyle='#69828a';c.fillRect(w*.062,h*.071,w*.466,h*.491)
  type(c,'Kroger',w*.295,h*.245,w*.394,h*.157)
  type(c,'Welcome',w*.295,h*.4,w*.325,h*.072)
  c.fillStyle='#acafa6';c.fillRect(w*.614,h*.059,w*.346,h*.512)
  c.fillStyle='#191923';c.fillRect(w*.655,h*.109,w*.251,h*.094)
  for(let i=0;i<12;i++)
    c.fillRect(w*(.668+i%3*.079),h*(.251+Math.floor(i/3)*.07),w*.059,h*.053)
  for(const [i,grade] of ['87','89','93'].entries()){
    c.fillStyle='#f1cf27';c.fillRect(w*(.064+i*.31),h*.682,w*.238,h*.26)
    type(c,grade,w*(.183+i*.31),h*.82,w*.177,h*.175,'#241b19')
  }
}

// Turn the local frame across the island for the two payment terminals.
function dispenser(m,b,x,z,number){
  for(const s of [-1,1]){
    m.place(shift(b,x,z,s*turn))
    m.sign(0,1.34,.372,.747,.613,pumpFace)
    m.sign(0,2.003,.421,.514,.253,{text:String(number+(s+1)/2)})
    m.box(.413,1.183,.381,.081,.277,.069,black)
    m.box(.413,1.258,.417,.093,.063,.024,0x397659)
    // The hanging hose follows a loop clear of the island and attaches to the nozzle.
    const loop=[[.503,1.879],[.622,1.81],[.773,1.29],[.779,.73],
      [.704,.506],[.599,.459],[.504,.527],[.424,.925],[.413,1.191]]
    for(let j=1;j<loop.length;j++){
      const [u,v]=loop[j-1],[a,d]=loop[j]
      const f=.018/Math.hypot(a-u,d-v),dx=(d-v)*f,dy=(u-a)*f
      m.face([u-dx,v-dy,.406],[a-dx,d-dy,.406],[a+dx,d+dy,.406],[u+dx,v+dy,.406],0,black)
    }
  }
  m.place(b)
}

const fuelRed=0xd53338,aluminum=0xbdbcb7
const clay=0x975e4a,cream=0xe3d8c4,sand=0xbba98e,blue=0x2c5691
function krogerBlue(c,w,h){
  c.save();c.translate(2,3);wordmark(c,w-3,h-4,'#1c2842');c.restore()
  wordmark(c,w-3,h-4,'#1554a6')
}

// These are the prices printed on the two September 2024 reference signs.
function directory(c,w,h,atFuel){
  const fuels=atFuel?['UNLEADED','PREMIUM','DIESEL']:['UNLEADED','DIESEL']
  const tenants=atFuel?[
    ['El Nopal','#aa2e24','#fcf1df'],['Little Caesars','#fcf4dd','#ed6421'],
    ['Smoker’s Outlet','#b74840','#fcf2dd'],['SUN TAN CITY','#f7db66','#18181b'],
    ['NORTON COMMUNITY MEDICAL ASSOCIATES','#1f407b','#f9f6eb'],
    ['T-Mobile','#ffffff','#de2173'],['Sun Nails 2','#9a3228','#f2ede0'],
    ['','#fff','#f2ede0'],['EVANS','#fffbeb','#bc2430']
  ]:[
    ['T-Mobile','#ffffff','#de2173'],['SUN TAN CITY','#f7db66','#18181b'],
    ['Little Caesars','#fcf4dd','#ed6421'],['Sun Nails 2','#a13b39','#f2ede0'],
    ['','#fff','#ebe2c9'],['','#fff','#e8dfc6']
  ]
  c.fillStyle='#233453';c.fillRect(0,0,w,h)
  const F=atFuel?.174:.254,D=w/fuels.length
  for(const [i,t] of fuels.entries()){
    c.fillStyle=t==='DIESEL'?'#20683d':'#ae3940';c.fillRect(i*D,0,D-1,h*F*.286)
    type(c,t,D*(i+.5),h*F*.152,D*.934,h*F*.218)
    c.fillStyle='#1b2026';c.fillRect(i*D,h*F*.28,D-1,h*F*.699)
    type(c,t==='DIESEL'?'3.09':i?'3.29':'2.89',D*(i+.444),h*F*.656,D*.801,h*F*.521,'#f9ecd7')
    type(c,'9',D*(i+.916),h*F*.531,D*.105,h*F*.262)
  }
  const H=h*(1-F)/tenants.length
  for(const [i,[text,ink,paper]] of tenants.entries()){
    const y=h*F+i*H
    c.fillStyle=paper;c.fillRect(w*.014,y+1,w*.972,H-2)
    if(text)type(c,text,w/2,y+H*.523,w*.913,H*.682,ink,i===3?'bold 1em Arial':'bold 1em Georgia')
  }
}
const fuelList=(c,w,h)=>directory(c,w,h,true),shopList=(c,w,h)=>directory(c,w,h,false)
const fuelSign=[-22.77,23.52,-turn],marketSign=[-78.07,73.33,0]
function monument(m,b,[x,z,a],atFuel){
  const H=atFuel?7.16:4.81
  m.place(shift(b,x,z,a))
  m.box(0,.01,0,3.797,.576,1.071,clay,brick)
  m.box(0,.572,0,3.919,.108,1.173,sand)
  m.box(0,.654,0,3.524,H-.65,.807,clay,brick)
  m.box(0,H,0,3.592,1.206,.842,cream)
  for(const angle of [a,a+Math.PI]){
    m.place(shift(b,x,z,angle))
    courses(m,0,.681,.409,3.512,H-.684,clay,brick,2.15)
    m.sign(0,.5*H+.348,.439,2.631,H-.7,atFuel?fuelList:shopList)
    m.face([-1.794,H+1.198,.425],[1.794,H+1.198,.425],[0,H+1.954,.425],null,0,cream)
    m.sign(0,H+1.098,.467,1.461,.608,krogerBlue)
    m.sign(0,H+.276,.465,3.138,.307,{text:'MOUNT WASHINGTON COMMONS',ink:'#20292e'})
    if(atFuel)m.sign(0,H+.042,.486,2.632,.199,{text:'D R I V E   T H R U',ink:'#1a314b',paper:'#efe9d9'})
    const {rod}=sculpture(m,0,0)
    for(const x of [-1.86,1.86])rod([x,H+1.195,.44],[0,H+1.969,.44],.069,.069,iron,4)
    m.face([-1.86,H+1.211,.45],[0,H+1.973,.45],[0,H+1.973,-.45],[-1.86,H+1.211,-.45],2,iron)
  }
  m.place(b)
}
// These twin islands straddle the surveyed service lane at +15. The cashier
// kiosk occupies the far end of one island and faces the High Point entrance.
const cashierX=-5.23,cashierZ=8.419
const pumps=[-25.43,-15.27,cashierX,4.988,18.386,25.614]
function guard(m,x,z){
  const {rod}=sculpture(m,x,z)
  for(const s of [-1,1]){
    rod([s*.418,.09,0],[s*.418,.639,0],.039,.039,fuelRed,6)
    rod([s*.42,.629,0],[s*.297,.799,0],.039,.039,fuelRed,6)
  }
  rod([-.322,.794,0],[.322,.794,0],.039,.039,fuelRed,6)
}
function fuelStation(m,b,near){
  m.place(b)
  if(!near){
    m.box(0,4.761,0,58.621,1.01,12.624,aluminum,0,3,true)
    m.box(0,5.059,0,58.693,.679,12.713,fuelRed)
    m.box(0,5.749,0,58.755,.085,12.782,white,0,3)
    const booth=shift(b,cashierX,cashierZ)
    m.place(booth)
    m.box(0,.024,-.284,6.061,.143,5.896,0xc6bcb2,concrete)
    m.box(0,.147,0,4.697,2.643,4.619,aluminum,63)
    m.box(0,2.779,.013,4.917,.327,4.991,white,0,3)
    m.box(0,3.105,0,5.22,.685,5.216,fuelRed,0,3)
    m.place(shift(booth,0,-2.312,Math.PI))
    panes(m,0,.921,.053,2.878,1.372,4,steel,1,85)
    m.box(0,.901,.19,3.009,.094,.384,iron)
    m.sign(0,2.538,.034,1.123,.436,krogerBlue)
    for(const s of [-1,1]){
      m.box(s*2.13,.198,.154,1.214,1.986,.916,black)
      panes(m,s*2.13,.358,.635,1.127,1.634,2,black,1,85)
    }
    m.place(shift(booth,-2.361,0,-turn))
    m.box(.567,.142,.044,1.143,2.372,.061,0x9c9b97)
    m.box(.195,1.25,.13,.232,.064,.093,iron)
    m.box(-.851,.052,.344,1.258,1.757,.628,black)
    m.place(shift(b,-40.985,-1.44,turn))
    fence(m,0,0,50.99,1.212,0x312d29,4)
    m.place(b)
    fence(m,-11.934,23.995,58.064,1.212,0x312d29,4)
    monument(m,b,fuelSign,true)
    for(const x of pumps)for(const s of [-1,1]){
      const z=3.088*s
      m.box(x,.014,s*2.102,1.287,.151,4.198,aluminum,concrete)
      m.box(x,.145,s*1.93,.384,4.618,.397,aluminum)
      m.box(x,.153,z,.727,1.667,1.037,iron)
      m.box(x,.155,z,.742,.816,1.038,fuelRed)
      m.box(x,1.812,z,.817,.385,1.217,white,0,0,true)
      m.box(x,1.826,z,.831,.254,1.221,fuelRed)
    }
    return
  }
  for(const x of [-39.044,-37.442,-35.924,-30.224,-26.4,-24.65,-19.84])
    shrub(m,x,21.877,1.157,.956)
  for(const z of [-21.663,-10.172,8.113,12.412,16.392])shrub(m,-38.855,z,.957,.939)
  for(const [i,x] of pumps.entries())for(const s of [-1,1]){
    const z=s*3.088
    dispenser(m,b,x,z,1+4*i+(s>0?2:0))
    for(const u of [-2.054,2.054]){
      m.box(x+u,4.692,z,.76,.077,.516,steel,0,0,true)
      m.box(x+u,4.677,z,.601,.022,.376,0xfff4d7,0,0,true)
    }
    guard(m,x,s*4.016)
    if(x===cashierX&&s>0)continue
    m.box(x,.021,s*4.42,.516,.682,.494,iron)
    m.box(x,.689,s*4.42,.577,.167,.535,black,0,0,true)
    m.box(x,.701,s*4.69,.328,.092,.023,0x141417)
    if(i%2===0) {
      m.box(x+.543,.171,s*2.019,.281,.505,.387,fuelRed)
      m.box(x+.543,.668,s*2.019,.311,.049,.412,white)
    }
  }
}
const fuelCenter={
  x:525.43,z:-648.32,angle:-.8924,open:true,draw:fuelStation,
  collide(solid){
    for(const x of pumps)solid(x,0,1.287,9.224)
    solid(cashierX,cashierZ-.247,5.885,5.454)
    solid(-40.985,-1.44,.153,50.99)
    solid(-11.934,23.995,58.064,.153)
    solid(fuelSign[0],fuelSign[1],1.073,3.798)
  },
  plan({area,walk,lawn,tree}){
    area(.126,-.589,72.601,38.967)
    area(14.933,-26.36,12.537,19.18)
    walk(0,-.11,58.84,16.96)
    lawn(-39.648,-1.762,3.79,48.185)
    lawn(-9.184,22.778,59.717,6.913)
    for(const z of [-21.452,-12.66,4.412,15.346])tree(-38.97,z,6.72)
    for(const x of [-32.552,-15.233,-9.23,9.628])tree(x,20.803,6.54)
    tree(6.584,-27.159,6.12)
  }
}

function clinic(c,w,h) {
  c.fillStyle='#405f9b';c.beginPath()
  c.moveTo(w*.243,h*.42);c.lineTo(w*.538,h*.025);c.lineTo(w*.825,h*.42)
  c.lineTo(w*.762,h*.42);c.lineTo(w*.762,h*.89);c.lineTo(w*.309,h*.89)
  c.lineTo(w*.309,h*.42);c.fill()
  type(c,'The',w*.145,h*.674,w*.209,h*.437,'#314782','bold 1em Georgia')
  type(c,'Little',w*.534,h*.674,w*.446,h*.416,'#fff','bold 1em Georgia')
  type(c,'Clinic',w*.885,h*.698,w*.232,h*.387,'#35457e','bold 1em Georgia')
}

function pickUp(c,w,h) {
  c.fillStyle='#183e97';c.fillRect(0,0,w,h)
  type(c,'PickUp',w*.619,h*.493,w*.648,h*.432)
  c.save();c.scale(w/140,h/70)
  c.fillStyle='white';c.beginPath();c.moveTo(11,27);c.lineTo(36,29)
  c.lineTo(31,38);c.lineTo(15,37);c.fill()
  for(const x of [18,30]){
    c.beginPath();c.arc(x,41,2,0,2*Math.PI);c.fill()
  }
  c.strokeStyle='white';c.lineWidth=2
  c.beginPath();c.moveTo(7,23);c.lineTo(11,23);c.lineTo(15,36);c.stroke()
  c.restore()
}

// Restrict the tiled brick texture to the piers, base and accent walls. The
// upper stories are scored stucco panels with a darker parapet band.
function elevation(m,x,z,w,piers){
  m.box(x,.018,z,w,7.96,.317,cream,62)
  courses(m,x,.011,z+.172,w,.914,0x9d785c,brick,2.864)
  m.box(x,.901,z+.153,w,.088,.145,sand)
  m.box(x,3.142,z+.188,w,.156,.167,0xece3d6)
  m.box(x,6.452,z+.082,w,1.633,.236,sand,62)
  for(const y of [6.438,7.871])m.box(x,y,z+.217,w,.129,.211,cream)
  for(const u of piers){
    m.box(u,.013,z+.194,1.188,6.448,.308,clay,brick)
    courses(m,u,.013,z+.355,1.203,6.439,clay)
    m.box(u,6.219,z+.239,1.304,.194,.423,cream)
  }
}
function pharmacyWing(m,b){
  m.place(shift(b,-72.136,0,-turn))
  elevation(m,7.812,0,55.073,[-17.821,-11.179,-4.352,2.349,9.072,16.252,23.348,30.207])
  panes(m,18.604,.987,.263,1.436,1.028,1,0x42685b)
  m.box(18.604,.973,.38,1.524,.116,.469,steel)
  m.box(18.276,3.317,1.891,8.223,.881,3.404,sand,62,0,true)
  for(const h of [3.232,3.371,4.108,4.288])
    m.box(18.276,h,1.89,8.351,.129,3.531,cream,0,0,true)
  m.box(18.276,4.418,1.899,8.479,.089,3.661,0xb5a78f)
  m.box(12.469,1.241,.344,.056,1.441,.061,steel)
  m.box(12.469,2.472,.543,.055,.054,.434,steel)
  board(m,12.469,1.875,.402,.667,.751,{text:'Rx',sub:'PICKUP',paper:'#22629a'},white,.068)
  for(const x of [-12.216,5.671,28.169])m.box(x,5.391,.243,.376,.121,.351,iron)
  m.place(b)
  elevation(m,-43.932,34.792,56.633,[-60.019,-53.086,-46.159,-40.209,-33.163,-26.074,-19.179])
  m.box(-43.935,7.952,34.844,56.624,.238,.55,cream)
  m.box(-68.643,.007,33.327,6.913,8.119,5.58,clay,brick)
  courses(m,-68.643,.016,36.142,6.894,8.038,clay)
  gable(m,-68.651,33.245,7.189,6.158,8.023,1.719,sand,sand,cream,0,2)
  m.box(-68.651,7.879,36.134,7.258,.231,.422,cream)
  m.sign(-68.627,5.557,36.195,5.139,1.687,{text:'PHARMACY',sub:'D R I V E   T H R U',ink:'#264d85'})
  m.sign(-56.744,5.181,35.137,4.975,1.754,clinic)
  board(m,-42.911,4.934,35.023,4.656,2.275,pickUp,white,.137)
  m.box(-49.518,.011,35.137,2.667,2.419,.119,aluminum)
  for(const x of [-50.117,-48.926])for(const y of [.641,1.576]){
    m.sign(x,y,35.217,1.109,.837,{text:'PickUp',sub:'ASSOCIATES ONLY',paper:'#244399'})
  }
  m.box(-49.492,3.274,35.839,4.315,.197,1.574,sand,0,0,true)
  const {rod}=sculpture(m,0,0)
  for(const x of [-51.117,-49.491,-47.886])rod([x,4.317,34.962],[x,3.41,36.427],.028,.028,steel,5)
  m.box(-37.258,.007,34.747,5.802,8.115,1.552,clay,brick)
  courses(m,-37.258,.025,35.534,5.802,7.913,clay)
  gable(m,-37.258,33.549,6.058,4.213,8.041,1.467,sand,sand,cream,0,2)
  m.box(-37.258,7.846,35.45,6.029,.196,.464,cream)
}

function loadingWing(m,b){
  // Projecting dock on the step in the rear wall.
  flat(m,4.025,-21.99,136.478,4.931,7.752,sand,62,aluminum)
  flat(m,17.923,-31.847,20.475,15.346,6.796,cream,62,aluminum)
  m.place(shift(b,17.923,-39.518,Math.PI))
  for(const x of [-6.87,-2.291,2.28,6.91]){
    m.box(x,.887,.089,3.956,4.51,.246,iron)
    m.box(x,.953,.197,3.268,4.171,.104,aluminum,58)
    m.box(x,.035,.308,4.091,1.074,.781,0x988f82,concrete)
    for(const s of [-1,1])m.box(x+1.47*s,.46,.711,.27,.765,.166,black)
  }
  m.place(shift(b,0,-24.487,Math.PI))
  for(const x of [-58.662,-39.984,7.381,21.028,54.663]){
    m.box(x,.027,.045,1.234,2.38,.104,steel,68)
    m.box(x,2.584,.231,1.493,.107,.472,iron)
  }
  m.place(b)
  for(const x of [-60.084,-40.864,-23.011,-1.502,19.571,33.492,56.748])
    for(const z of [-9.384,11.358,24.648])vent(m,x,8.209,z,3.165,2.519,1.038)
}

// Shelf cards reproduce the September 2024 display, including its red header.
function priceCard(m,x,y,z,text){
  m.box(x,y-.107,z,.337,.214,.026,iron)
  m.box(x,y+.076,z+.016,.314,.019,.012,0xb03526)
  m.sign(x,y-.012,z+.019,.315,.175,{text,ink:'#302016',paper:'#ffda27'})
}

// Seasonal produce bins on the blue pallets in front of the liquor shop.
function pumpkins(m){
  for(let i=0;i<4;i++){
    const x=16.674+i*1.43,z=41.276+.175*(i%2)
    m.box(x,.018,z,1.399,.116,1.069,i===3?0xb8956e:blue)
    for(const s of [-1,1])m.box(x+.321*s,.034,z+.538,.393,.065,.016,iron)
    const rim=[.817,.44,.881,.684][i]
    m.box(x,.133,z,1.332,rim-.133,1.002,0xa37544,72)
    if(i===1)priceCard(m,x,.233,z+.514,'2/$5')
    const {round}=sculpture(m,x,z)
    for(let j=0;j<10;j++){
      const u=(j%4-1.5)*.304+.034*Math.sin(i+j),v=.272*Math.cos(3*j)
      const y=rim+.027+(j>=8?.205:0),r=.158+.035*Math.sin(2.67*(i+j))
      round(u,y,v,r,r*.88,r,(k)=>k%2?0xe78628:0xd46a17,7,4)
      m.box(x+u,y+r*.764,z+v,.049,.072,.054,0x72603a)
    }
  }
}

function krogerWhite(c,w,h){
  c.save();c.translate(4,4);wordmark(c,w-5,h-5,'#444247');c.restore()
  wordmark(c,w-5,h-5,'#fff')
}
function coffee(c,w,h){
  // Green café roundel on the brick wing.
  c.save();c.scale(w/100,h/100);c.fillStyle='#164b40';c.beginPath()
  c.arc(50,50,49,0,2*Math.PI);c.fill();c.fillStyle='#fff'
  c.beginPath();c.ellipse(50,43,9,11,0,0,2*Math.PI);c.fill()
  c.beginPath();c.moveTo(40,29);c.lineTo(34,14);c.lineTo(46,21)
  c.lineTo(50,10);c.lineTo(54,21);c.lineTo(66,14);c.lineTo(60,29);c.fill()
  c.strokeStyle='#fff';c.lineWidth=4
  for(const s of [-1,1]){
    for(let i=0;i<3;i++){
      const x=50+s*(14+7*i)
      c.beginPath();c.moveTo(x,31);c.bezierCurveTo(x+9*s,47,x-14*s,67,x,87-4*i);c.stroke()
    }
    for(let j=0;j<4;j++){
      c.beginPath();c.moveTo(50+s*33,38+9*j);c.lineTo(50+s*44,33+9*j);c.stroke()
    }
  }
  c.restore()
}
function liquor(c,w,h){
  c.save();c.scale(w/640,h/256)
  c.fillStyle='#281d18';c.fillRect(0,0,640,256)
  for(let i=0;i<24;i++){
    c.fillStyle=['#513425','#71422a','#49312b'][i%3]
    c.fillRect((i%8)*83-14,Math.floor(i/8)*48-6,78,44)
  }
  c.fillStyle='#9f643b';c.beginPath();c.ellipse(313,247,325,102,0,0,Math.PI*2);c.fill()
  for(const x of [79,418]){
    const y=x===79?33:6
    c.fillStyle='#381e14';c.fillRect(x+13,y+35,71,118);c.fillRect(x+35,y,27,48)
    c.fillStyle='#cc984d';c.fillRect(x+31,y,35,15);c.fillRect(x+18,y+62,63,54)
  }
  for(const x of [181,282,455]){
    c.fillStyle='#ebc2788c';c.fillRect(x,97,91,103)
    c.fillStyle='#763512';c.fillRect(x+3,136,85,57)
    for(let i=0;i<4;i++) {
      c.fillStyle='#f0c88392';c.fillRect(x+9+(i%2)*35,126+Math.floor(i/2)*27,31,24)
    }
    c.strokeStyle='#ffe3a8';c.lineWidth=3;c.strokeRect(x,97,91,103)
    c.fillStyle='#d6b893';c.fillRect(x,192,91,10)
  }
  c.restore()
}

function portals(m,x,z){
  // Trusses sit behind the raised wordmark and the full-width strip of glass.
  m.box(x,.012,z-3.99,14.247,8.885,7.98,clay,brick)
  courses(m,x,.071,z+.016,14.277,8.773,clay)
  courses(m,x,.035,z+.027,14.277,1.108,0x9d7659)
  gable(m,x,z-4.014,14.723,8.491,8.697,2.129,sand,sand,cream,0,2)
  m.box(x,8.598,z,14.764,.269,.661,cream)
  panes(m,x,4.95,z+.091,10.554,2.936,12,sand,2)
  m.sign(x,6.231,z+.358,8.644,3.505,krogerWhite)
  panes(m,x,.113,z+.129,9.926,3.225,10,sand,2,85)
  for(const u of [-1.664,1.664])entrance(m,x+u,.067,z+.277,3.099,2.824,aluminum)
  m.box(x,3.129,z+1.417,11.894,.228,2.86,sand,0,0,true)
  m.box(x,3.355,z+1.41,12.234,.233,3.151,0xbda98a,0,3,true)
  for(const s of [-1,1]){
    m.box(x+s*4.604,.023,z+2.481,.249,3.122,.241,sand)
    m.box(x+s*4.604,.014,z+2.481,.477,.279,.459,0x98907e,concrete)
  }
}
function starbucks(m){
  m.box(43.891,.079,37.18,12.077,7.944,4.515,cream,62)
  m.box(43.829,.052,39.426,12.113,3.246,.241,clay,brick)
  courses(m,43.844,.047,39.578,12.11,3.213,clay)
  m.box(43.886,3.228,39.57,12.085,.298,.446,sand)
  for(const x of [38.844,43.856,48.808]){
    m.box(x,3.525,39.487,.894,2.919,.217,clay,brick)
    m.box(x,6.269,39.501,.977,.146,.287,white)
  }
  for(const x of [41.307,46.418])panes(m,x,1.161,39.629,4.079,1.934,3,aluminum,1,81)
  m.box(43.891,6.418,39.45,12.138,1.615,.288,sand)
  for(const y of [6.362,8.04])m.box(43.891,y,39.462,12.283,.167,.447,cream)
  m.sign(41.401,4.939,39.628,1.371,1.371,coffee)
}
function blooms(m,x,z){
  for(let j=0;j<3;j++){
    const y=.17+j*.376
    m.box(x,y,z-j*.396,5.347,.087,.391,iron)
    for(const s of [-1,1])m.box(x+s*2.248,.027,z-j*.396,.089,y,.084,black)
    for(let i=0;i<7;i++){
      const u=x+(.676*i-2.012),r=.162+.021*Math.sin(i+j)
      m.box(u,y+.086,z-j*.396,r*1.963,.197,r*1.819,i%3?0x60402d:white)
      const {round}=sculpture(m,u,z-j*.396)
      round(0,y+.296,0,r*1.498,r*.954,r*1.406,
        (a,b)=>!b||a%5===0?0x496132:[0xfbc235,0xe46232,0xffd439,0xdd8fc0][(i+j)%4],6,4)
    }
  }
}
function bottlePanel(c,w,h){
  c.save();c.scale(w/140,h/154)
  c.fillStyle='#e3e6dd';c.fillRect(0,0,140,154)
  c.fillStyle='#2f3843';c.beginPath();c.arc(23,23,16,0,Math.PI*2);c.fill()
  c.fillStyle='#1a2026';c.beginPath();c.arc(24,25,12,0,Math.PI*2);c.fill()
  c.fillStyle='#558aca';c.fillRect(61,3,76,38)
  type(c,'BOTTLE',99,14,66,12)
  type(c,'EXCHANGE',99,30,66,12)
  c.fillStyle='#527749';c.beginPath()
  c.moveTo(0,44);c.quadraticCurveTo(104,40,113,154);c.lineTo(0,154);c.fill()
  type(c,'WATER',42,83,71,20)
  c.fillStyle='#bbdef0';c.fillRect(104,78,14,19)
  c.beginPath();c.ellipse(111,121,23,32,0,0,Math.PI*2);c.fill()
  c.fillRect(88,111,46,38)
  c.fillStyle='#3b6188';c.fillRect(102,76,18,7)
  for(const y of [107,116,139,148])c.fillRect(88,y,46,3)
  c.restore()
}
function firewood(m){
  // The dispenser has a recessed bottom shelf and a round return port.
  m.box(-.223,.018,41.187,1.397,.091,.836,aluminum)
  m.box(-.223,.109,40.863,1.393,.491,.184,iron,5)
  for(const x of [-.89,.444])m.box(x,.109,41.187,.061,.491,.836,aluminum)
  m.box(-.223,.6,41.187,1.397,1.532,.836,aluminum,0,0,true)
  m.sign(-.223,1.365,41.616,1.324,1.458,bottlePanel)
  for(const x of [-1.813,1.364]){
    m.box(x,.018,41.244,1.458,.135,.918,x<0?0xb8956e:blue)
    for(let j=0;j<(x<0?5:6);j++)for(let i=0;i<4;i++){
      const offset=Math.sin(i+24*j)*.039
      const u=x+.282*(i-1.5)+.078*Math.cos(4*j),y=.153+j*.218
      m.box(u,y,41.23+offset,.276,.218,.774,0x966944,72)
      panel(m,u,y+.007,41.621+offset,.257,.199,0,(i+j)%2?0xc3976c:0xdeb384)
    }
    const tag=x+Math.sign(x)*.444
    m.box(tag,.133,41.684,.028,.32,.032,steel)
    priceCard(m,tag,.491,41.707,'$6.49')
  }
  carts(m,3.32,41.39,1,steel)
  for(const z of [41.138,41.642]){
    m.box(2.99,.121,z,.707,.038,.036,steel)
    m.box(2.722,.018,z,.126,.121,.053,black)
    m.box(2.722,.146,z,.036,.308,.035,steel)
  }
}

// The aerial survey separates the garden roof from the store. Only the posts,
// nursery racks and bins underneath it are solid.
const gardenPosts=[-7.084,-2.379,2.379,7.084]
function nursery(m,b,near){
  m.place(b)
  if(!near){
    m.box(0,3.386,-.934,14.683,.234,5.271,sand,0,3,true)
    m.box(0,3.602,-.936,14.815,.106,5.384,0x908777,0,3)
    m.box(0,3.278,1.417,14.538,.143,.247,sand)
    for(const x of gardenPosts){
      m.box(x,.018,1.412,.146,3.369,.147,sand)
      m.box(x,.023,1.415,.403,.25,.411,0xb5ae9e,concrete)
    }
    return
  }
  blooms(m,-3.584,-.367)
  blooms(m,2.814,-1.496)
  blooms(m,4.779,2.212)
  blooms(m,-4.158,4.298)
  for(const [x,z] of [[3.23,1.348],[5.927,1.348],[-5.813,3.375],[-4.183,3.375],[-2.589,3.375]]){
    m.box(x,.011,z,1.578,.117,.812,iron)
    for(let i=-1;i<=1;i++){
      m.box(x+.467*i,.13,z,.398,.342,.446,i===0?white:iron)
      shrub(m,x+.467*i,z,.371,.636+.184*Math.sin(6*x+i),.384)
    }
  }
}
const gardenCenter={
  x:715.05,z:-687.55,angle:-.80827,open:true,draw:nursery,
  collide(solid,post){
    for(const x of gardenPosts)post(x,1.415,.213)
    solid(-3.584,-.782,5.35,1.194);solid(2.814,-1.887,5.35,1.194)
    solid(4.779,1.539,5.631,1.722);solid(-4.158,3.683,5.35,1.618)
  }
}

const safetyPosts=[-52.501,-49.357,-46.213,-43.069,-39.925,-14.15,-12.537,-4.688,
  2.706,8.595,14.312,20.835,25.06,36.69,45.711,60.961]
const refuseBins=[-14.826,35.714,60.111]
const propane=[-15.912,-14.511]
const cartReturns=[[-38.939,95.925],[-1.811,95.925],[40.578,95.925]]
const poleBases=[[-72.322,69.997],[-58.284,78.281],[-20.322,78.281],
  [19.101,78.281],[59.312,78.281],[-58.286,125.264],[-20.327,125.264],[19.105,125.264]]
function cartReturn(m,x,z){
  for(const s of [-1,1]){
    for(const h of [.371,.888])m.box(x,h,z+s*1.119,9.799,.046,.049,steel)
    for(const u of [-4.87,-1.61,1.616,4.871])m.box(x+u,.012,z+s*1.118,.065,.921,.064,steel)
    carts(m,x-1.174,z+s*.49,10,blue)
  }
  m.box(x,.023,z,.122,2.747,.138,steel)
  m.box(x,2.097,z,1.916,.784,.161,blue)
  m.sign(x,2.487,z+.09,1.878,.757,{text:'CART RETURN',sub:'Thank you!'})
}
function marketDetails(m,b){
  for(const [x,z] of cartReturns)cartReturn(m,x,z)
  for(const [x,z] of poleBases)lantern(m,x,z,9.652,true)
  for(const x of [-79.361,-78.332,-77.286,-76.28])shrub(m,x,74.218,.645,.565)
  for(const x of [-81.819,-79.569,-76.746])shrub(m,x,69.712,1.403,1.348)
  for(const x of [-64.32,-59.266,-54.032])shrub(m,x,35.872,.544,.673)
  for(const x of safetyPosts)bollard(m,x,45.491,0xbfb8a9)
  for(const x of refuseBins){
    m.box(x,.047,44.859,.709,1.008,.731,0xbba889,concrete)
    m.box(x,1.045,44.864,.764,.143,.762,0x8d6951)
    m.box(x,1.181,44.861,.503,.014,.42,black)
    m.sign(x,.683,45.244,.369,.296,{text:'TRASH',sub:'ONLY',paper:'#2d4874'})
  }
  for(const x of propane){
    m.box(x,.028,40.985,1.368,1.613,.904,aluminum,5)
    m.box(x,1.642,40.973,1.389,.163,.963,cream)
    m.sign(x,.995,41.458,.984,.817,{text:'PROPANE',sub:'EXCHANGE',paper:'#2b5683'})
    m.sign(x,.333,41.46,1.071,.182,{text:'FLAMMABLE',ink:'#af3634',paper:'#f4f0ea'})
  }
  for(let i=0;i<6;i++)shrub(m,62.319+i*1.355,44.925,.719,.571)
  pumpkins(m)
  firewood(m)
  blooms(m,40.941,40.841);blooms(m,46.39,40.841)
}
function marketPlan({area,lawn,row,walk,tree}){
  // Keep the aerial markings at the head of the lot visible. Additional rows
  // run between the surveyed aisles, facing across rather than along them.
  area(-.293,87.519,147.909,95.408,0,0x878481,2,-.018)
  area(-21.29,140.511,103.886,16.094)
  area(35.573,134.473,31.424,10.932)
  area(-74.911,7.719,8.284,82.317)
  area(0,-30.174,149,20.121)
  walk(-74.389,18.322,3.672,10.337)
  walk(8.678,40.382,124.505,11.478)
  lawn(65.801,44.958,7.885,1.305)
  for(const x of [-8.79,30.71])for(let i=0;i<9;i++)
    area(x,46.872+i*1.05,3.688,.419,0,0xd7cda6,3,.009)
  lawn(-61.972,40.405,16.66,8.686)
  lawn(-77.472,74.134,8.058,16.118)
  for(const [i,x] of [-58.284,-38.939,-20.322,-1.811,19.101,40.578,59.312].entries()){
    const n=i<5?20:i===5?18:15,z=82.659+(n-1)*1.474
    for(const s of [-1,1]){
      const busy=s<0?[0,1,3,7,12,16]:[2,3,8,11,14]
      const cars=busy.map(j=>j+i%3).filter(j=>j<n&&j!==4&&j!==5)
      row(x+s*2.91,z,n,turn,cars.map(j=>n-1-j),2.948)
    }
  }
  for(const z of [59.686,78.711,101.55,123.4,140.923])tree(-77.5,z,6.694)
  for(const [x,z] of poleBases)if(z===78.281)lawn(x,z,4.612,3.112)
}
function marketObstacles(solid,post){
  for(const [x,z] of cartReturns)solid(x,z,9.802,2.318)
  for(const [x,z] of poleBases)post(x,z,.272)
  solid(marketSign[0],marketSign[1],3.797,1.073)
  for(const x of safetyPosts)post(x,45.491,.117)
  for(const x of refuseBins)solid(x,44.86,.709,.731)
  for(const x of propane)solid(x,40.985,1.368,.904)
  solid(.694,41.264,6.457,.975)
  solid(18.819,41.371,5.689,1.171)
  solid(43.68,40.433,10.861,1.184)
}
function market(m,b,near){
  m.place(b)
  if(near){
    marketDetails(m,b)
    return
  }
  flat(m,.04,7.418,144.317,54.274,8.051,cream,62,sand)
  loadingWing(m,b)
  pharmacyWing(m,b)
  m.place(shift(b,72.116,0,turn))
  elevation(m,-5.179,0,58.651,[-32.286,-25.378,-18.294,-11.255,-4.21,2.744,9.718,16.649,23.619])
  m.place(b)
  elevation(m,61.119,34.572,22.19,[50.124,54.583,60.427,66.513,71.162])
  m.box(69.438,.019,34.249,5.241,8.021,1.477,clay,brick)
  courses(m,69.438,.027,35.002,5.241,7.977,clay)
  m.box(69.438,7.943,34.984,5.456,.191,.429,cream)
  gable(m,69.438,32.97,5.569,4.458,8.041,1.364,sand,sand,cream,0,2)
  m.box(3.955,.018,36.948,39.33,6.227,5.063,cream,62,3)
  m.box(3.955,5.228,39.451,39.356,1.109,.187,sand,62)
  m.box(3.955,6.301,39.484,39.52,.149,.428,cream)
  m.box(3.955,3.853,39.461,39.307,1.151,.214,sand,62)
  m.box(10.967,5.021,40.384,25.347,.168,2.021,sand,0,3,true)
  courses(m,11.008,.014,39.525,25.354,3.249,clay)
  courses(m,11.008,.016,39.54,25.354,1.216,0x967051)
  for(const x of [10.732,18.637]){
    m.sign(x,1.668,39.588,7.871,3.044,liquor)
    m.box(x,2.343,39.628,7.909,.071,.088,aluminum)
    for(let j=-4;j<=4;j++)m.box(x+j*.984,.135,39.657,.067,3.06,.063,aluminum)
  }
  portals(m,-8.79,40.347)
  portals(m,30.71,40.347)
  starbucks(m)
  monument(m,b,marketSign,false)
}
const grocery={
  x:700.68,z:-757.49,angle:-.80006,draw:market,plan:marketPlan,
  collide(solid,post){
    marketObstacles(solid,post)
    for(const x of [-8.79,30.71]){
      solid(x,39.986,14.247,.811)
      for(const s of [-1,1])post(x+s*4.604,42.828,.214)
    }
  }
}
export const kroger=[fuelCenter,grocery,gardenCenter]
