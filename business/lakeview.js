// 1123 and 1197 N Bardstown Road. Local +Z looks toward the road, with
// the lower-numbered shop units to the left when viewed from the street.
import {shift,turn,white,black,iron,steel,brick,glass,concrete,metal,
  flat,panes,entrance,board,courses,vent,bollard,awning} from './kit.js'
import {sculpture} from '../sissyPatio.js'
import {type} from './lettering.js'
import {surface} from '../pavement.js'

const charcoal=0x26272a,aluminum=0xc4c3bc,cream=0xf5f1e4,sand=0xbebaaf

// Tacos La Catrina is a mobile kitchen. The painted panels are original
// game art. Its place in the lot leaves both sides of the pumps open.
function flower(c,x,y,r,tint){
  c.fillStyle=tint
  for(let i=0;i<7;i++){
    const a=i*Math.PI*2/7
    c.beginPath()
    c.ellipse(x+Math.cos(a)*r*.65,y+Math.sin(a)*r*.65,r*.454,r*.337,a,0,Math.PI*2)
    c.fill()
  }
  c.fillStyle='#ffd351'
  c.beginPath();c.arc(x,y,r*.396,0,Math.PI*2);c.fill()
}
function catrinaArt(c,w,h){
  c.save();c.scale(w/200,h/238)
  const oval=(x,y,rx,ry,fill)=>{
    c.fillStyle=fill;c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fill()
  }
  oval(100,102,96,96,'#269d93')
  oval(100,102,84,84,'#211b22')
  oval(100,94,61,71,'#fff1c9')
  oval(100,141,34,26,'#fff1c9')
  for(const s of [-1,1]){
    const x=100+s*28
    flower(c,x,92,24,'#cf3372')
    oval(x,92,16,17,'#231a28');oval(x,89,7,8,'#ffc241');oval(x,89,5,6,'#211327')
    oval(100+s*47,123,6,7,'#ed704d')
    oval(100+s*46,139,4,9,'#f6b82b')
    for(let j=0;j<4;j++)oval(100+s*(20+8*j),118+Math.sin(1.2*j)*4,1.95,2,'#138e8d')
  }
  c.beginPath();c.moveTo(100,106);c.lineTo(91,123);c.lineTo(100,121)
  c.lineTo(109,123);c.fillStyle='#211b22';c.fill()
  c.beginPath();c.moveTo(76,135);c.quadraticCurveTo(100,145,124,135)
  c.lineWidth=2.9;c.strokeStyle='#26171f';c.stroke()
  for(let i=-3;i<=3;i++)c.fillRect(99+6*i,134-i*i*.52,2.1,12)
  for(let i=-2;i<=2;i++)flower(c,100+31*i,34+i*i*5.6,21+i%2*2,['#ea3970','#ef772b','#ed4042'][Math.abs(i)])
  type(c,'TACOS',100,179,129,22,'#ffc63c')
  type(c,'LA CATRINA',100,210,199,28,'#fff1d7','bold 1em Georgia')
  c.restore()
}
function catrinaName(c,w,h){
  type(c,'TACOS',w*.162,h*.524,w*.274,h*.632,'#f9be35')
  type(c,'LA CATRINA',w*.65,h*.502,w*.662,h*.719,'#fff3da','bold 1em Georgia')
}
function tacos(c,w,h){
  c.fillStyle='#272025';c.fillRect(0,0,w,h)
  type(c,'TACOS',w*.5,h*.091,w*.894,h*.098,'#ffbe48')
  for(const [i,text] of ['AL PASTOR','POLLO','ASADA','CAMARÓN'].entries()){
    const x=w*.227,y=h*(.251+i*.197)
    c.beginPath();c.ellipse(x,y,w*.168,h*.047,0,0,Math.PI*2)
    c.fillStyle='#ffbb56';c.fill()
    for(let j=0;j<10;j++){
      c.fillStyle=['#d75d37','#5e9d48','#ae6a49','#fff1d7'][j%4]
      c.fillRect(x+w*(j*.031-.139),y+h*(.012*Math.cos(j*3.619)-.027),w*.049,h*.026)
    }
    type(c,text,w*.694,y,w*.539,h*.069,'#faf3d7')
    c.fillStyle='#ff3777';c.fillRect(w*.448,y+.048*h,w*.386,.011*h)
  }
}
function trailer(m,b,near){
  m.place(shift(b,...trailerPosition))
  const {rod}=sculpture(m,0,0)
  if(!near){
    m.box(0,.289,0,5.956,.192,2.249,iron)
    m.box(0,.439,0,6.168,2.281,2.374,charcoal)
    for(const y of [.451,2.677])m.box(0,y,0,6.219,.084,2.432,aluminum)
    m.box(0,2.743,0,6.132,.076,2.328,iron,0,3)
    m.box(-1.107,2.782,.278,1.136,.397,.648,aluminum,6,5)
    rod([1.624,2.797,-.523],[1.624,3.164,-.523],.255,.254,steel,10)
    rod([1.624,3.121,-.523],[1.624,3.351,-.523],.381,.444,aluminum,10)
    for(const s of [-1,1]){
      for(const x of [-.889,.081]){
        rod([x,.397,s*1.038],[x,.397,s*1.313],.397,.397,black,16)
        rod([x,.397,s*1.313],[x,.397,s*1.356],.208,.207,aluminum,12)
        rod([x,.397,s*1.355],[x,.397,s*1.383],.092,.092,iron,8)
      }
      rod([-2.824,.396,.932*s],[-4.301,.409,0],.069,.069,steel,4)
      m.box(-.406,.812,1.245*s,2.071,.087,.312,aluminum,6,6)
    }
    m.box(-3.991,.027,0,.105,.635,.112,iron)
    m.box(2.723,.017,0,.138,.409,.117,steel)
    m.sign(-2.075,1.628,1.201,1.751,2.06,catrinaArt)
    m.sign(.771,2.401,1.211,3.694,.428,catrinaName)
    panes(m,.339,1.214,1.22,2.756,.978,3,aluminum,1,85)
    m.box(.333,1.173,1.442,2.992,.107,.448,aluminum,3,3,true)
    awning(m,.326,2.033,1.257,2.884,.729,.186,charcoal,.091)
    board(m,2.328,1.546,1.234,.94,1.369,tacos,iron,.048)
    m.place(shift(shift(b,...trailerPosition),3.097,0,turn))
    m.sign(0,1.567,.022,1.527,1.912,catrinaArt)
    m.place(b)
    return
  }
  for(const x of [-3.052,3.052])m.box(x,.458,1.198,.066,2.257,.059,aluminum)
  for(const u of [-.984,1.638])rod([u,1.899,1.29],[u,2.075,1.89],.018,.018,steel,4)
  for(let i=0;i<4;i++){
    const x=.981+i*.119
    rod([x,1.284,1.518],[x,1.464,1.518],.047,.043,[0xea4744,0xffba35,0xd7b669,0x7d9a42][i],7)
    rod([x,1.463,1.518],[x,1.519,1.518],.044,.009,cream,7)
  }
  m.sign(.354,.688,1.209,3.466,.29,{text:'TACOS    •    BIRRIA    •    QUESADILLAS',ink:'#ffbe4b'})
  m.place(b)
}


// The OSM Valero rectangle is the open canopy. Two paired columns flank
// the rear dispensers. The third dispenser stands forward under a T light.
const coast=0x087cb1,wave=0x1eb5ca,maize=0xffc653,blue=0x007196
const trailerPosition=[16.471,2.66,-.38]
const pumps=[[-4.689,-.069],[5.012,-.069],[.123,8.647]]
export function valero(c,w,h){
  type(c,'VALERO',w*.503,h*.558,w*.931,h*.881,'#14547b')
  type(c,'VALERO',w*.487,h*.495,w*.921,h*.884)
}
export function vee(c,w,h){
  c.fillStyle='#2199bd';c.beginPath();c.ellipse(w*.5,h*.5,w*.494,h*.494,0,0,2*Math.PI);c.fill()
  type(c,'V',w*.481,h*.5,w*.77,h*.863,'#fff','italic 900 1em Arial')
  c.strokeStyle='#fabb42';c.lineWidth=h*.066
  c.beginPath();c.moveTo(.11*w,.456*h);c.bezierCurveTo(.96*w,.012*h,.083*w,.887*h,.941*w,.461*h);c.stroke()
}
export function waveArt(c,w,h){
  c.strokeStyle='#febd47';c.lineWidth=h*.168;c.lineCap='round'
  c.beginPath();c.moveTo(w*.033,h*.337)
  c.bezierCurveTo(.771*w,-.339*h,-.306*w,1.35*h,.403*w,.633*h)
  c.quadraticCurveTo(.653*w,.256*h,.973*w,.397*h);c.stroke()
}
function pumpControls(c,w,h){
  c.fillStyle='#333943';c.fillRect(0,0,w,h)
  c.fillStyle='#b5c4c4';c.fillRect(w*.116,h*.075,w*.768,h*.323)
  type(c,'PAY  HERE',w*.496,h*.244,w*.714,h*.106,'#263340')
  for(const j of [0,1,2]){
    const x=w*(.193+j*.305)
    c.fillStyle=['#349e95','#4b8398','#39709b'][j];c.fillRect(x-w*.13,h*.499,w*.26,h*.417)
    c.fillStyle='#ffcf50';c.fillRect(x-w*.115,h*.665,w*.23,h*.21)
    type(c,['87','89','93'][j],x,h*.774,w*.192,h*.163,'#232727')
  }
}
function gasDoor(c,w,h){
  c.fillStyle='#e1e5e3';c.fillRect(0,0,w,h)
  c.fillStyle='#1189bb';c.beginPath();c.moveTo(0,0);c.lineTo(w,0);c.quadraticCurveTo(w*.648,h*1.29,0,h*.88);c.fill()
  type(c,'Valero',w*.377,h*.393,w*.629,h*.392)
}
export function dispenser(m,b,x,z,id,near){
  const {rod}=sculpture(m,x,z)
  if(!near){
    m.box(x,.012,z,3.167,.176,1.202,sand,concrete)
    m.box(x,.181,z,1.242,1.856,.672,aluminum)
    m.box(x,1.991,z,1.372,.351,.75,blue,0,0,true)
    m.box(x,1.96,z,1.373,.068,.756,maize)
    for(const s of [-1,1]){
      bollard(m,x+s*1.378,z,coast,.169)
      m.place(shift(b,x,z,s<0?Math.PI:0))
      m.sign(0,2.171,.385,1.063,.244,valero)
      m.sign(0,1.391,.354,.984,.933,pumpControls)
      m.sign(0,.557,.352,1.191,.681,gasDoor)
      m.place(b)
    }
    return
  }
  for(const s of [-1,1]){
    const line=[[.586*s,2.008,0],[.824*s,1.867,.16*s],[1.062*s,.454,.237*s],[.993*s,.292,.298*s],[.783*s,.309,.336*s],[.613*s,1.314,.351*s]]
    for(let j=1;j<line.length;j++)rod(line[j-1],line[j],.028,.028,charcoal,6)
    rod([.664*s,1.079,.352*s],[.571*s,1.343,.352*s],.056,.054,black,6)
    m.place(shift(b,x,z,s<0?Math.PI:0))
    m.sign(.531,1.814,.369,.105,.134,{text:String(id+(s<0?1:0)),paper:'#ecaf37',ink:'#1a2424'})
    m.place(b)
  }
}
function station(m,b,near){
  m.place(b)
  for(const [i,[x,z]] of pumps.entries())dispenser(m,b,x,z,1+i*2,near)
  trailer(m,b,near)
  if(!near){
    m.box(0,4.267,0,12.376,1.283,9.516,coast,0,3,true)
    m.box(0,4.267,0,12.413,.207,9.553,maize,0,0,true)
    m.box(0,4.217,0,12.312,.061,9.465,aluminum,0,0,true)
    for(const s of [-1,1]){
      const x=s*3.256
      for(const v of [-.783,.783])m.box(x,.092,v,.319,4.223,.29,aluminum)
      m.box(x,.013,0,.997,.151,2.234,sand,concrete)
      m.place(shift(b,s*6.212,0,s*turn))
      m.sign(s*3.269,4.978,.024,.947,.946,vee)
      m.place(b)
    }
    m.sign(-3.873,4.98,4.789,4.098,.901,valero)
    m.sign(.102,4.942,4.79,3.879,.693,waveArt)
    m.sign(4.983,4.979,4.787,.964,.953,vee)
    for(const s of [-1,1]){
      m.box(s*.988,.169,8.633,.111,3.648,.118,steel)
      m.box(s*1.596,3.697,8.633,1.298,.112,.158,steel)
      m.box(s*2.011,3.633,8.629,.746,.218,.408,aluminum,0,0,true)
    }
    return
  }
  for(const x of [-4.89,-1.778,1.778,4.89])for(const z of [-2.688,2.688]){
    m.box(x,4.148,z,.653,.109,.425,steel,0,0,true)
    m.box(x,4.13,z,.522,.026,.357,cream,0,0,true)
  }
  for(const s of [-1,1]){
    const x=3.246*s
    m.box(x,.089,1.511,.733,.659,.566,iron)
    m.box(x,.726,1.511,.817,.164,.629,charcoal)
    m.box(x,.773,1.832,.519,.072,.028,0x171717)
    m.sign(x,3.496,.948,.291,.392,{text:String(s<0?1:3),paper:'#efb24e',ink:'#1a3548'})
  }
}
const valeroSite={
  x:-583.94,z:-1246.67,angle:1.90517,open:true,draw:station,
  collide(solid){
    for(const [x,z] of pumps)solid(x,z,3.168,1.203)
    for(const x of [-3.256,3.256])solid(x,.361,1.002,2.982)
    const [x,z,a]=trailerPosition
    solid(x,z,6.246,2.709,a)
    const h=shift({x,z,angle:a},-3.699,0)
    solid(h.x,h.z,1.246,1.049,a)
  },
  plan({area,walk,row}){
    // Use a continuous apron over two overlapping rows of aerial stalls.
    area(-2.113,3.028,47.512,26.328,0,0x706d6b,surface.old,-.009)
    area(-15.647,18.696,13.089,10.607,0,0x736f6c)
    area(14.451,18.647,11.946,10.603,0,0x736f6c)
    area(-.054,4.297,16.362,19.681,0,0xbfb3a0,surface.stone,-.006)
    walk(15.981,3.971,8.021,4.432,-.38)
    row(-19.732,-3.427,3,.035,[1],3.003)
  }
}

// Independent service-store footprint behind the forecourt. A turquoise
// folded awning runs across its display windows.
function market(m,b,near){
  m.place(b)
  if(!near){
    flat(m,0,0,18.409,4.866,3.192,cream,63,white)
    awning(m,0,3.111,2.415,18.681,.859,.493,wave,.719)
    m.box(0,2.397,3.293,18.671,.673,.064,blue)
    for(let i=0;i<5;i++)
      panes(m,-7.771+1.412*i,1.537,2.518,1.307,1.043,1,steel,1,85)
    panes(m,2.496,.812,2.51,3.621,1.826,3,aluminum)
    entrance(m,5.427,.087,2.561,1.837,2.32,aluminum)
    m.box(5.409,2.496,3.351,2.407,.481,.072,blue)
    m.sign(5.409,2.739,3.398,2.261,.434,valero)
    m.place(shift(b,0,-2.459,Math.PI))
    entrance(m,.157,.065,.082,1.126,2.279,iron,false)
    m.place(b)
    return
  }
  for(const [i,text] of ['COLD','COFFEE','DRINKS','LOTTERY','ICE'].entries())
    m.sign(-7.771+1.412*i,1.751,2.586,1.166,.338,{text,paper:['#28323e','#4a321c','#126955','#2c6fa2','#195da2'][i]})
  m.box(-.731,.039,2.879,1.158,1.922,.721,white,6)
  m.box(-.724,1.781,3.266,1.178,.203,.104,steel)
  m.sign(-.723,1.524,3.263,.977,.346,{text:'ICE',ink:'#2170a0'})
  m.box(-8.74,.039,2.82,.451,1.563,.358,blue)
  m.sign(-8.74,1.42,3.014,.376,.146,{text:'AIR'})
  m.sign(5.407,1.97,2.696,.748,.252,{text:'1197'})
  m.sign(7.279,1.545,2.458,1.294,1.071,{text:'Speedy Mart',sub:'WELCOME',paper:'#a32e34'})
  vent(m,-1.702,3.347,-.886,1.244,1.026,.813)
}
const speedyMart={
  x:-593.48,z:-1238.7,angle:1.85044,open:true,draw:market,
  collide(solid){
    solid(0,0,18.413,4.866)
    solid(-.731,2.879,1.158,.722)
    solid(-8.74,2.82,.451,.358)
  },
  plan({walk}){walk(0,3.344,18.566,1.967)}
}


// Twelve equal display bays under a single green folded-metal roof.
// Several tenants span two bays and the north end is red painted brick.
const green=0x356247,rib=0x224732,edge=0x4c7959,pale=0xf2eee5,red=0xbe3933
const cell=90.95/12,bay=i=>(i-5.5)*cell
function smoothie(c,w,h){
  c.fillStyle='#fff8f2';c.fillRect(0,0,w,h)
  c.strokeStyle='#b14658';c.lineWidth=h*.041
  c.beginPath();c.arc(w*.5,h*.343,h*.271,0,Math.PI*2);c.stroke()
  c.fillStyle='#c24854';c.fillRect(w*.301,h*.234,w*.398,h*.235)
  type(c,'SMOOTHIE',w*.5,h*.355,w*.36,h*.118)
  type(c,'MOUNT WASHINGTON SMOOTHIE',w*.5,h*.751,w*.959,h*.14,'#ad354c')
  type(c,'TEAS  •  SHAKES',w*.5,h*.908,w*.738,h*.095,'#2a2424')
}
function dragons(c,w,h){
  c.fillStyle='#fffbfa';c.fillRect(0,0,w,h)
  type(c,'THREE  DRAGONS',w*.51,h*.246,w*.901,h*.241,'#aa2b2f','900 1em Georgia')
  type(c,'Martial Arts',w*.332,h*.537,w*.599,h*.236,'#aa2b2f','900 1em Georgia')
  type(c,'Academy',w*.281,h*.802,w*.503,h*.223,'#aa2b2f','900 1em Georgia')
  c.strokeStyle='#242424';c.lineWidth=h*.027
  c.beginPath();c.arc(w*.816,h*.629,h*.279,0,Math.PI*2);c.stroke()
  type(c,'3',w*.816,h*.63,w*.213,h*.415,'#1c1c25','italic 900 1em Georgia')
}
function martialArt(c,w,h){
  // A silhouette painted on the glass above the tournament trophies.
  c.save();c.scale(w/100,h/100)
  c.fillStyle='#e4e5d9';c.strokeStyle='#e4e5d9'
  c.beginPath();c.arc(43,24,9,0,Math.PI*2);c.fill()
  c.lineWidth=12;c.lineJoin='round'
  for(const path of [[[45,34],[52,52],[39,67],[35,88]],[[52,52],[65,46],[92,12]],[[14,38],[26,49],[44,38],[60,32],[70,19]]]){
    c.beginPath();for(const p of path)c.lineTo(...p);c.stroke()
  }
  c.fillStyle='#9f3331';c.fillRect(42,41,15,5)
  c.restore()
}
function derby(c,w,h){
  c.fillStyle='#287148';c.fillRect(0,0,w,h)
  type(c,'KENTUCKY DERBY',w*.5,h*.133,w*.935,h*.162,'#fffbcb')
  type(c,'& SPORTS',w*.5,h*.308,w*.832,h*.162,'#fffbcb')
  type(c,'MEMORABILIA',w*.5,h*.495,w*.972,h*.157,'#fffbcb')
  c.fillStyle='#202637';c.fillRect(0,h*.626,w,h*.374)
  for(let i=0;i<4;i++){
    c.fillStyle=['#c97345','#e5e0d2','#8e5243','#f0cb97'][i]
    c.beginPath();c.ellipse((.147+.23*i)*w,h*.789,.093*w,.126*h,i*.7,0,2*Math.PI);c.fill()
  }
}
function liquors(c,w,h){
  c.fillStyle='#fcf8e8';c.fillRect(0,0,w,h)
  type(c,'MT WASHINGTON',w*.5,h*.192,w*.931,h*.217,'#bd3337')
  type(c,'LIQUORS',w*.5,h*.446,w*.831,h*.243,'#bd3337')
  type(c,'LIQUOR • BEER • WINE • CIGS',w*.5,h*.724,w*.96,h*.144,'#352b27')
  type(c,'VAPES • TOBACCO • LOTTERY',w*.5,h*.896,w*.96,h*.134,'#352b27')
}
function speech(c,w,h){
  c.save();c.lineWidth=w*.078
  for(const [tint,a] of [['#ef4b2a',-1.442],['#2666cc',1.694]]){
    c.strokeStyle=tint
    c.beginPath();c.arc(w*.5,h*.5,w*.409,a,a+Math.PI*.875);c.stroke()
  }
  type(c,'S',w*.509,h*.497,w*.534,h*.659,'#c5e1ef','italic 900 1em Georgia')
  c.restore()
}
function crystal(c,w,h){
  c.save();c.scale(w/180,h/180)
  c.fillStyle='#221c1b';c.fillRect(0,0,180,180)
  c.fillStyle='#f3ad4a'
  c.beginPath();c.arc(90,86,52,Math.PI,2*Math.PI);c.fill()
  c.beginPath();c.ellipse(90,124,49,16,0,0,Math.PI*2);c.fill()
  for(let i=0;i<17;i++){
    c.fillStyle='#f9dd94';c.beginPath()
    c.ellipse(90+Math.sin(i*2.631)*(23+(i%4)*4),54+(i%5)*6,3.43,1.349,.317*i,0,Math.PI*2);c.fill()
  }
  for(let j=0;j<2;j++){
    c.fillStyle=j?'#d1643e':'#733326'
    c.fillRect(36,101+j*8,108,8)
  }
  for(const [s,text]of [[1,'CRYSTAL’S'],[-1,'COUNTRY']]){
    for(let i=0;i<text.length;i++){
      const a=(i-(text.length-1)*.5)*(s>0?.287:.369)
      c.save();c.translate(90+67*Math.sin(a),90-s*67*Math.cos(a));c.rotate(s*a)
      type(c,text[i],0,0,20,22,'#39b4e3','900 1em Georgia');c.restore()
    }
  }
  type(c,'DINER',90,91,121,27,'#45c6f4','900 1em Georgia')
  c.restore()
}
function dinerBoard(c,w,h){
  c.fillStyle='#ddd2af';c.fillRect(0,0,w,h)
  c.fillStyle='#b4a684'
  for(let i=0;i<24;i++)c.fillRect(w*i/24,0,1,h)
  for(let j=0;j<5;j++)c.fillRect(0,h*j/5,w,1)
  type(c,'CRYSTAL’S COUNTRY',w*.496,h*.202,w*.92,h*.178,'#231911')
  type(c,'DINER  OPEN',w*.499,h*.407,w*.775,h*.18,'#231911')
}
function greenRoof(m){
  const y=2.934,h=5.556,L=46.962,l=45.513,Z=10.378,z=8.823
  m.box(0,y-.085,9.432,L*2,.095,1.926,white,0,0,true)
  m.face([-L,y,Z],[L,y,Z],[l,h,z],[-l,h,z],metal,green)
  m.box(0,h-.04,z,91.16,.117,.179,edge)
  m.box(0,y-.052,Z,L*2,.106,.087,rib)
  m.box(0,h-.22,-.035,90.946,.236,17.59,steel,0,3)
  for(const s of [-1,1]){
    m.face([s*L,y,Z],[s*l,h,z],[s*l,y,z],null,0,white)
    const tri=[[s*L,y,Z],[s*L,y,-8.861],[s*l,h,-8.861],[s*l,h,z]]
    m.face(...(s>0?tri:tri.reverse()),metal,green)
    m.box(s*46.161,y-.067,.769,1.637,.079,19.223,white,0,0,true)
    m.box(s*45.727,4.112,-8.826,.472,2.408,.122,pale)
    m.face([s*L,y,-8.868],[s*l,y,-8.868],[s*l,h,-8.868],null,0,pale)
  }
  // Raised vertical ribs follow the sloping face of the mansard.
  for(let i=-144;i<=144;i++){
    const x=i*.314
    m.face([x-.012,y,Z+.021],[x+.017,y,Z+.021],[x+.017,h,z+.021],[x-.012,h,z+.021],0,i%11===0?edge:rib)
  }
}
function roofBoard(m,x,y,w,h,sign){
  const z=10.378-(y-2.934)*.593+h*.301+.086
  for(const s of [-1,1])m.box(x+w*.383*s,y+.295,z-h*.276,.033,.053,h*.578,iron)
  board(m,x,y,z,w,h,sign,steel,.126)
}
const cup=[47.814,9.813,turn-.023],dinerSign=[54.364,26.665,1.591]
function dinerPoles(m,b){
  const [x,z,a]=cup
  const {rod}=sculpture(m,x,z)
  rod([0,.017,0],[0,4.551,0],.053,.051,0x5f463c,8)
  for(const d of [a,a+Math.PI]){
    m.place(shift(b,x,z,d))
    board(m,0,3.314,.112,1.369,.676,{text:'Eat In',sub:'Carry Out',paper:'#f6dfb4',ink:'#984121'},sand,.222)
    board(m,0,4.089,.112,1.352,.626,{text:'Crystal’s',sub:'DINER',paper:'#f6dfb4',ink:'#984121'},sand,.222)
  }
  m.place(shift(b,x,z,a))
  const top=sculpture(m,0,0)
  top.rod([0,4.443,0],[0,4.51,0],.305,.344,0xf5c456,12)
  top.rod([0,4.493,0],[0,5.046,0],.228,.324,0xfac554,12)
  top.rod([0,5.044,0],[0,5.061,0],.29,.291,0x64352a,12)
  const p=i=>[.297+.183*Math.cos(i*Math.PI/8),4.806+.191*Math.sin(i*Math.PI/8),0]
  for(let i=-4;i<4;i++)top.rod(p(i),p(i+1),.041,.041,cream,5)
  const [u,v,r]=dinerSign
  m.place(shift(b,u,v,r))
  m.box(0,.019,0,4.641,.191,1.881,sand,concrete)
  for(const q of [-1,1]){
    const f=sculpture(m,1.227*q,0)
    for(const t of [-1,1])f.rod([0,.18,t*.579],[0,.875,0],.039,.039,iron,4)
  }
  for(const t of [r,r+Math.PI]){
    m.place(shift(b,u,v,t))
    board(m,0,1.45,.075,2.813,1.431,dinerBoard,iron,.153)
  }
  m.box(0,2.193,0,3.056,.099,.318,red)
  m.place(b)
}


function display(m,i,door=0,double=false){
  const x=bay(i),w=i===11?5.876:6.135,z=8.911,frame=i===11?cream:aluminum
  if(door===null){
    panes(m,x,.562,z,w,2.148,3,frame,1,i===1?83:glass)
    return
  }
  const width=double?1.94:1.106
  for(const s of [-1,1]){
    const W=w*.5-width*.5-door*s
    if(W>.041)panes(m,x+door+s*(width+W)*.5,.551,z,W,2.16,Math.max(1,Math.round(W/1.246)),frame,1,[5,6,7,8,9,10].includes(i)?81:83)
  }
  entrance(m,x+door,.062,z,width,2.162,frame,double)
  panes(m,x+door,2.226,z,width,.492,1,frame)
}
function strip(m,b,near){
  m.place(b)
  if(!near){
    m.box(0,-.053,0,90.95,5.398,17.66,pale,63)
    courses(m,-3.701,.029,8.848,83.529,2.767,pale,brick)
    courses(m,bay(11),.017,8.854,7.675,2.871,red,brick)
    greenRoof(m)
    for(const [i,door] of [-1.475,null,1.014,0,0,0,null,null,0,0,0,0].entries())display(m,i,door,i===8)
    roofBoard(m,bay(0)-1.091,4.063,2.674,1.257,smoothie)
    roofBoard(m,bay(1)+4.137,4.119,3.242,1.324,dragons)
    roofBoard(m,bay(3)+1.191,3.973,1.659,.871,{text:'DAVID BASS',sub:'C P A',font:'bold 1em Georgia',ink:'#2a2728',paper:'#f9f5e6'})
    roofBoard(m,bay(4),4.006,1.849,1.206,derby)
    roofBoard(m,bay(5)+3.741,4.159,2.704,1.296,liquors)
    for(const i of [9,10]){
      const x=bay(i)
      for(const s of [-1,1])for(const [y,tint] of [[.733,0x154a98],[.894,white],[.938,0xec622f]])
        m.box(x+s*1.805,y,9.017,2.496,y===.894?.043:.131,.03,tint)
      m.sign(x+(i===9?-1:1)*2.245,1.991,9.036,.874,.87,speech)
      m.sign(x,1.549,9.066,.881,.473,{text:i===9?'PLEASE USE':'SPEECHCO',sub:i===9?'OTHER DOOR':'THERAPY SERVICES'})
      m.sign(x,2.357,9.055,.582,.147,{text:'1123'})
    }
    // White curtains frame the two round diner window decals.
    for(const s of [-1,1]){
      const x=bay(11)+s*1.744
      m.box(x,.643,8.992,2.341,1.982,.033,white,16)
      m.sign(bay(11)+s*1.138,1.703,9.034,.991,.971,crystal)
    }
    m.sign(bay(5),2.489,9.043,1.009,.312,{text:'1123',paper:'#272320'})
    m.sign(bay(5)+1.158,2.103,9.025,1.029,.516,{text:'OPEN',ink:'#ff8e84',paper:'#26214a',border:'#554cb9'})
    m.sign(bay(4),2.307,9.027,.813,.267,{text:'OPEN',paper:'#281720',ink:'#ff6c77'})
    m.place(shift(b,0,-8.855,Math.PI))
    for(let i=0;i<12;i++){
      const x=bay(i)
      m.box(x,.027,.034,1.07,2.258,.094,steel)
      m.box(x,.088,.097,.954,2.157,.059,sand)
      m.box(x-.358,1.049,.164,.187,.041,.061,iron)
    }
    dinerPoles(m,b)
    return
  }
  // Individual shaded fixtures, small steel roof units and accessible
  // parking plaques keep the long unbroken eave at a human scale.
  for(let i=0;i<12;i++){
    const x=bay(i)
    m.box(x,2.776,9.671,.562,.088,.273,steel,0,0,true)
    m.box(x,2.761,9.671,.489,.025,.217,0xffefcf,0,0,true)
    if(i%2===1)vent(m,x,5.359,-4.839,1.401,1.211,.786)
  }
  for(const i of [0,4,8,9,10,11])board(m,bay(i)-3.444,1.496,8.884,.238,.348,{text:'P',sub:'ACCESS',paper:'#145687'},white,.044)
  for(let j=0;j<30;j++){
    const x=-44.202+j*2.948
    m.box(x,.012,12.048,1.963,.118,.184,0x403f39)
    for(const a of [-.742,-.234,.234,.742])m.box(x+a,.079,12.052,.139,.066,.197,0xdaba5b)
  }
  // Drinks, trophies and printed kicks in the windows of the two south suites.
  for(let i=0;i<4;i++){
    const x=bay(0)+.361+i*.546
    m.box(x,1.026,9.003,.399,.729,.053,[0xd98943,0xdfc74a,0xc34b65,0x91b478][i])
    m.box(x,1.751,9.008,.465,.059,.071,white)
    m.box(x+.053,1.803,9.011,.038,.193,.028,red)
  }
  m.sign(bay(0)-1.472,1.44,9.058,.911,.461,smoothie)
  for(const i of [1,2]){
    for(const side of [-1,1]){
      if(i===2&&side>0)continue
      m.sign(bay(i)+side*2.038,1.818,9.032,1.164,1.341,martialArt)
    }
    for(let j=0;j<8;j++){
      const x=bay(i)-2.771+j*.709
      if(i===2&&j>=4&&j<=6)continue
      const h=.182+.049*((j*5)%4)
      m.box(x,.616,9.026,.146,.058,.052,iron)
      m.box(x,.664,9.028,.032,h,.034,0xe1be73)
      m.box(x,.622+h,9.029,.164,.12,.054,0xf5dfae)
    }
  }
  for(const side of [-1,1]){
    for(let j=0;j<14;j++)
      m.box(bay(3)+side*(.674+j*.17),.628,8.995,.156,2.017,.026,j%2?white:0xd1d0c9)
    m.sign(bay(4)+side*1.752,1.541,9.025,1.571,1.63,derby)
  }
  m.sign(bay(5)-1.637,1.298,9.025,1.913,1.172,{text:'COLD',sub:'BEER',paper:'#204576'})
  m.sign(bay(5)+2.429,1.294,9.024,1.004,1.11,{text:'LOTTERY',paper:'#dab134',ink:'#3e291d'})
  m.sign(bay(6),1.298,9.037,4.912,1.184,{text:'EASY  TO  DRINK',paper:'#5982ae'})
  for(const s of [-1,1]){
    const x=bay(11)+s*2.008
    m.box(x,.476,9.429,1.321,.118,.452,cedar)
    m.box(x,.648,9.258,1.326,.332,.091,cedar)
    for(const d of [-1,1])m.box(x+d*.484,.034,9.422,.102,.457,.318,brown)
  }
  // A flag on each side of the cafe windows.
  for(const s of [-1,1]){
    const x=bay(11)+s*3.376
    sculpture(m,x,8.884).rod([0,1.703,0],[0,2.765,.803],.026,.026,aluminum,6)
    m.face([x,1.101,9.667],[x,1.056,9.236],[x,2.113,9.236],[x,2.753,9.667],75,white)
    m.face([x,1.056,9.236],[x,1.101,9.667],[x,2.753,9.667],[x,2.113,9.236],75,white)
  }
}
const cedar=0xbe8651,brown=0x68402a
const lakeviewShops={
  x:-554.65,z:-1130.02,angle:1.90479,draw:strip,
  collide(solid,post){
    post(cup[0],cup[1],.079)
    solid(dinerSign[0],dinerSign[1],2.873,1.121,dinerSign[2])
    for(const s of [-1,1])solid(bay(11)+s*2.008,9.429,1.321,.452)
  },
  plan({area,row,walk}){
    // Keep the existing line markings visible across the full store row.
    area(-.068,17.841,108.855,20.613,0,0x8d8a86,surface.old,-.019)
    area(-52.341,24.293,8.552,20.749,0,0x878480,surface.old,-.019)
    area(42.189,26.21,10.077,16.913,0,0x878480,surface.old,-.019)
    area(51.072,2.34,12.358,30.086,0,0x83817e)
    area(60.836,8.643,13.122,9.809,0,0x83817e)
    area(0,-12.946,100.763,8.539,0,0x8c8982)
    area(-51.13,-1.561,10.455,31.78,0,0x888782)
    walk(0,10.323,91.387,2.823)
    row(48.629,.413,5,-turn,[1,3],2.899)
  }
}
export const lakeview=[lakeviewShops,valeroSite,speedyMart]
