// 9180 KY 44 E. The restaurant porch faces the parking aisle, while the
// fireplace gable and the long three-board fence face the highway.
import {turn,white,black,iron,steel,stone,metal,shift,courses,panes,entrance,
  gable,board,vent,shrub,lantern,fence} from './kit.js'
import {type} from './lettering.js'
import {sculpture} from '../sissyPatio.js'
import {surface} from '../pavement.js'

const cedar=0xb26842,honey=0xbd7c52,bark=0x563021,flint=0xcaa885,
  slate=0x65744d,green=0x334f36,ridge=0x28392d,cement=0xc4b69e

function cactus(c,x,y,r){
  c.save();c.translate(x,y);c.scale(r,r)
  for(const [u,v,a,s] of [[0,.378,0,.54],[-.42,.131,-.674,.395],[0,-.18,-.125,.541],[.441,.05,.7,.412]]){
    c.save();c.translate(u,v);c.rotate(a)
    c.fillStyle='#397137';c.beginPath();c.ellipse(0,0,s*.634,s,0,0,Math.PI*2);c.fill()
    for(const [w,color]of [[.103,'#ece5b7'],[.057,'#102e15']]){
      c.strokeStyle=color;c.lineWidth=w;c.stroke()
    }
    c.fillStyle='#b2c875'
    for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)c.fillRect(i*s*.326,j*s*.505,.039,.031)
    c.fillStyle='#a7242d';c.beginPath();c.arc(-.046,-s,.078,0,Math.PI*2);c.fill()
    c.restore()
  }
  c.restore()
}
function familyLabel(c,x,y,w,h){
  c.fillStyle='#fbe078';c.beginPath()
  c.moveTo(x+h/2,y);c.lineTo(x+w-h/2,y);c.arc(x+w-h/2,y+h/2,h/2,-turn,turn)
  c.lineTo(x+h/2,y+h);c.arc(x+h/2,y+h/2,h/2,turn,3*turn);c.fill()
  type(c,'FAMILY RESTAURANT',x+w*.5,y+h*.478,w*.871,h*.57,'#3c2920','italic bold 1em Arial')
}
function logotype(c){
  for(const [dx,dy,color]of [[4,9,'#241417'],[2,4,'#791221'],[0,0,'#ec393d']]){
    type(c,'El',34+dx,38+dy,63,51,color,'900 1em Georgia')
    type(c,'Nopal',204+dx,38+dy,161,51,color,'900 1em Georgia')
  }
  cactus(c,94,38,36)
}
function onRoof(c,w,h){
  c.save();c.scale(w/478,h/83);logotype(c)
  familyLabel(c,294,36,179,28);c.restore()
}
function byChimney(c,w,h){
  c.save();c.scale(w/293,h/111);logotype(c)
  familyLabel(c,58,80,177,28);c.restore()
}
function openSign(c,w,h){
  c.fillStyle='#171522';c.strokeStyle='#5c59c6';c.lineWidth=.053*h
  c.beginPath();c.ellipse(w*.5,h*.5,w*.47,h*.451,-.04,0,Math.PI*2);c.fill();c.stroke()
  type(c,'OPEN',w*.5,h*.508,w*.705,h*.439,'#ff6262','italic bold 1em Arial')
}

// Broad shoulders in fieldstone taper into the chimney stack. The gable
// runs right through it, leaving the flue visible on both sides of the roof.
function chimney(m){
  const x=1.297,z=20.191
  m.box(x,-.024,z,3.827,3.761,1.053,flint,stone)
  courses(m,x,.012,z+.546,3.828,3.722,flint,stone,1.949)
  const layer=(w,y)=>[[-w,.523],[w,.523],[w,-.523],[-w,-.523]].map(([u,v])=>[x+u,y,z+v])
  const A=layer(1.913,3.732),B=layer(.978,5.476)
  for(let i=0;i<4;i++){
    const j=(i+1)%4
    m.face(A[i],A[j],B[j],B[i],stone,flint)
  }
  m.box(x,5.469,z,1.955,3.279,1.045,flint,stone)
  courses(m,x,5.477,z+.538,1.953,3.271,flint,stone,1.679)
  m.box(x,8.706,z,2.064,.115,1.138,cement)
  const {rod}=sculpture(m,x,z)
  rod([0,8.794,0],[0,9.359,0],.194,.194,steel,9)
  for(const y of [9.194,9.282,9.37])rod([0,y,0],[0,y+.038,0],.287,.287,iron,9)
  rod([0,9.388,0],[0,9.548,0],.328,.05,black,9)
}
function porch(m){
  m.box(-9.903,-.04,1.781,20.401,3.511,12.813,cedar,16)
  m.box(-9.243,-.031,-5.741,18.419,3.446,3.066,cedar,16)
  m.box(-9.893,.008,1.796,20.546,.943,12.903,flint,stone)
  courses(m,-9.893,.046,8.274,20.559,.894,flint,stone,1.591)
  m.box(-9.895,.907,8.207,20.577,.074,.284,cement)
  for(const x of [-18.727,-15.973,-13.213,-7.251,-4.264,-1.274]){
    panes(m,x,1.007,8.197,1.875,1.319,1,bark,1,83)
    m.box(x,.964,8.226,1.944,.081,.191,bark)
  }
  entrance(m,-10.263,.053,8.347,2.068,2.168,black)
  m.sign(-13.21,1.696,8.276,.94,.441,openSign)
  m.box(-9.909,3.168,9.48,21.099,.242,2.761,bark,0,0,true)
  for(const x of posts){
    m.box(x,.05,10.537,.247,3.257,.241,honey)
    m.box(x,.049,10.537,.321,.205,.321,bark)
    m.box(x,3.003,10.536,.334,.181,.318,cedar)
  }
  for(const x of [-14.212,-11.326,-8.591,-6.464])
    m.box(x,3.491,10.48,.052,.71,.048,black)
  m.sign(-10.29,4.124,10.575,8.746,1.351,onRoof)
}
const posts=[-19.878,-11.526,-9.291,.317]
function restaurant(m,b){
  porch(m)
  m.place(shift(b,0,0,-turn))
  gable(m,1.605,9.802,18.76,21.311,3.319,3.878,slate,cedar,green,16,metal)
  m.box(1.616,7.235,9.802,.249,.134,21.42,ridge)
  chimney(m)
  m.sign(5.594,4.122,20.361,5.066,1.695,byChimney)
  courses(m,1.762,.052,20.175,12.855,.891,flint,stone,1.731)
  for(const x of [-7.028,10.297])m.box(x,.017,19.946,.191,3.304,.183,honey)
  m.place(b)
}

// The two blue diamonds stand in for the O's on the pool store gable.
function pools(c,w,h){
  c.save();c.scale(w/234,h/101)
  for(const [d,color]of [[3,'#17263d'],[0,'#faf9f2']]){
    type(c,'Dale’s',116+d,21+d,134,33,color,'900 1em Georgia')
    for(const [x,s]of [[21,'P'],[159,'L'],[201,'S']])type(c,s,x+d,65+d,44,52,color)
    c.fillStyle=d?color:'#76bddb'
    for(const x of [66,113]){
      c.beginPath();c.moveTo(x+d,39+d);c.lineTo(x+24+d,65+d)
      c.lineTo(x+d,91+d);c.lineTo(x-24+d,65+d);c.fill()
    }
  }
  c.restore()
}
function poolPoster(c,w,h){
  c.fillStyle='#9fcaec';c.fillRect(0,0,w,h)
  c.fillStyle='#e8dfbd';c.beginPath();c.moveTo(0,h*.44);c.lineTo(w,h*.34)
  c.lineTo(w,h);c.lineTo(0,h);c.fill()
  c.fillStyle='#438fbd';c.beginPath();c.ellipse(w*.46,h*.747,w*.46,h*.189,-.108,0,2*Math.PI);c.fill()
  c.strokeStyle='#f6ecd1';c.lineWidth=4;c.stroke()
  type(c,'POOLS',w*.5,h*.221,w*.686,h*.211,'#203960')
}
function utilityDoor(m,x,z,tint){
  m.box(x,.015,z,1.146,2.229,.095,bark)
  m.box(x,.047,z+.049,1.043,2.158,.077,tint)
  m.box(x+.401,1.018,z+.089,.161,.047,.089,steel)
  m.box(x,2.391,z+.12,.268,.161,.287,black)
  m.box(x,2.37,z+.14,.213,.031,.202,white,0,0,true)
}
function poolWindow(m,x,z){
  panes(m,x,1.061,z,1.687,1.359,1,cement)
  m.sign(x,1.739,z+.069,1.536,1.226,poolPoster)
}
function poolShop(m,b){
  // Short timber return at the inside corner between the two roof lines.
  m.box(2.657,.001,-1.041,5.027,3.362,16.476,cedar,16)
  m.box(2.664,.006,7.219,5.019,.957,.086,flint,stone)
  m.place(shift(b,0,0,-turn))
  gable(m,-.976,-2.503,17.336,6.457,3.283,3.421,slate,cedar,green,16)
  m.place(b)
  m.box(11.104,-.044,2.011,15.272,3.315,30.264,flint,stone)
  courses(m,11.104,.021,17.159,15.274,3.195,flint,stone,1.939)
  gable(m,11.106,2.058,15.988,31.172,3.181,2.553,slate,bark,green,16,metal)
  m.box(11.112,5.778,2.055,.189,.128,31.239,ridge)
  m.sign(11.219,4.112,17.565,4.273,1.739,pools)
  for(const [i,text]of ['INGROUND','ABOVEGROUND','SERVICE','SUPPLIES'].entries())
    board(m,5.452+i*3.698,3.261,17.556,2.453,.419,
      {text:'•  '+text+'  •',ink:'#19304c',paper:'#f6f5eb'},white,.071)
  for(const x of [5.314,16.557])poolWindow(m,x,17.227)
  m.box(11.762,.008,17.194,.217,3.251,.183,bark)
  m.box(11.273,.011,17.887,15.537,.368,.984,0x907a62,stone)
  vent(m,11.311,.108,18.218,.847,.793,.847)
  m.place(shift(b,3.468,0,-turn))
  courses(m,12.158,.026,.013,9.91,3.223,flint,stone,1.98)
  for(const x of [10.883,15.531])poolWindow(m,x,.092)
  // The entry doors face the school, around the corner from the sign.
  m.place(shift(b,18.743,0,turn))
  courses(m,-2.096,.016,.012,30.047,3.219,flint,stone,1.736)
  poolWindow(m,-14.882,.086)
  m.box(1.705,2.836,1.086,23.321,.266,2.254,bark,0,3,true)
  for(const x of [-9.59,-3.601,2.831,8.233,12.721])m.box(x,.063,1.516,.169,2.861,.169,bark)
  panes(m,-7.286,.18,.082,3.43,2.292,3,black,1,85)
  entrance(m,-7.766,.053,.21,1.082,2.366,black,false)
  m.sign(-6.398,1.916,.154,.652,.228,{text:'OPEN',paper:'#172132',ink:'#f16356'})
  for(const x of [-1.641,4.541,9.758]){
    panes(m,x,.35,.082,1.729,2.132,2,black,1,81)
    m.box(x,1.916,.153,1.741,.043,.045,black)
  }
  entrance(m,.45,.054,.082,1.108,2.339,black,false)
  m.place(b)
  m.box(15.293,-.013,-15.289,5.963,3.163,4.795,bark,16)
  gable(m,15.288,-15.294,6.271,5.303,3.082,1.329,slate,cedar,green,16)
  m.place(shift(b,0,-17.728,Math.PI))
  utilityDoor(m,-15.234,.031,0x826955)
  m.place(b)
}

function tenants(c,w,h){
  c.save();c.scale(w/216,h/320)
  c.fillStyle='#29262b';c.fillRect(0,0,216,320)
  c.fillStyle='#fffdf5';c.fillRect(5,6,206,70)
  c.fillStyle='#682727';c.fillRect(5,76,206,31)
  c.fillStyle='#ebd995';c.fillRect(5,113,206,86)
  c.fillStyle='#fffcf4';c.fillRect(5,205,206,75);c.fillRect(5,287,206,28)
  for(const [i,l]of [...'Hillside'].entries()){
    const a=(i-3.5)*.143
    c.save();c.translate(108+Math.sin(a)*163,30+(1-Math.cos(a))*127)
    c.rotate(a);type(c,l,0,0,25,34,'#281715','900 1em Georgia');c.restore()
  }
  type(c,'HEARTH SHOP',108,59,96,13,'#ae3426')
  type(c,'FIREPLACES  •  STONE  •  ACCESSORIES',108,91,197,12,'#fff2d2')
  c.save();c.translate(29,119);pools(c,158,76);c.restore()
  c.strokeStyle='#303f58';c.lineWidth=5
  c.beginPath();c.moveTo(67,238);c.lineTo(102,213);c.lineTo(128,237);c.lineTo(147,236);c.lineTo(122,216);c.lineTo(108,224);c.stroke()
  type(c,'JAMES JEWELL',108,249,138,15,'#39425b','bold 1em Georgia')
  type(c,'CUSTOM HOMES & REMODELING',108,267,164,10,'#343131')
  c.restore()
}
function opening(c,w,h){
  c.fillStyle='#fff0ab';c.fillRect(0,0,w,h)
  c.save();c.translate(w*.369,h*.044);c.scale(w*.00093,h*.00222);logotype(c);c.restore()
  type(c,'Welcome Amigos!',w*.5,h*.357,w*.818,h*.165,'#51874b','italic bold 1em Georgia')
  type(c,'NOW OPEN!',w*.5,h*.714,w*.926,h*.364,'#221c1c','italic 900 1em Arial')
}
const directory=[10.993,53.138,.855]
function streetSign(m,b){
  const [x,z,a]=directory
  m.place(shift(b,x,z,a))
  for(const t of [-1.046,1.046])m.box(t,.019,0,.163,5.922,.198,black)
  m.box(0,2.547,0,2.222,3.426,.239,black,0,0,true)
  for(const s of [0,Math.PI]){
    m.place(shift(b,x,z,a+s))
    m.sign(0,4.264,.125,2.201,3.389,tenants)
  }
  m.place(b)
}
function between(x,z,u,v){
  return [(x+u)*.5,(z+v)*.5,Math.hypot(u-x,v-z),Math.atan2(z-v,u-x)]
}
const curbRuns=[
  between(-43.939,7.442,-4.081,42.862),
  between(-4.081,42.862,5.259,46.287),
  between(8.343,53.817,12.933,49.079),
  between(8.343,53.817,37.083,76.269),
  between(39.427,72.871,39.367,-29.277)
]
function boundary(m,b){
  for(const [i,[x,z,w,a]]of curbRuns.entries()){
    m.place(shift(b,x,z,a))
    if(i===0){
      m.box(0,.005,0,w+.032,.242,.27,0x98836d,stone)
      m.box(0,.224,0,w+.047,.069,.296,cement)
      fence(m,0,0,w,1.219,0xb16b4b)
      board(m,12.806,.732,.137,2.165,.932,opening,bark,.06)
    }else fence(m,0,0,w,1.069,0xa7684a)
  }
  m.place(b)
  for(const [x,z]of [[5.259,46.287],[12.933,49.079]]){
    m.box(x,.004,z,.579,1.287,.572,flint,stone)
    m.box(x,1.289,z,.672,.113,.674,cement)
  }
}

// A cedar service enclosure separates the two lots, clear of the fork.
const screen=[3.103,39.011],lamp=[2.407,36.584]
function complex(m,b,near){
  m.place(b)
  if(!near){
    restaurant(m,b)
    poolShop(m,b)
    streetSign(m,b)
    boundary(m,b)
    m.place(shift(b,...screen,-.43))
    for(const s of [-1,1]){
      m.box(0,.039,s*1.439,4.952,2.493,.137,bark,2)
      m.box(s*2.42,.043,0,.142,2.487,2.87,0x794732,2)
    }
    m.place(b)
    lantern(m,...lamp,6.473)
    return
  }
  for(const [x,count,z,step]of [[-19.203,6,11.483,1.221],[-8.071,7,11.496,1.17],
    [4.128,6,17.962,1.127],[12.644,5,17.948,1.164]]){
    for(let i=0;i<count;i++){
      const pool=x>0
      shrub(m,x+i*step,z,pool?.521:.315,pool?.635:.402,pool?.37:.032)
    }
  }
  for(const x of [-18.193,-11.566,-9.301,-1.554]){
    m.box(x,3.089,9.876,.251,.083,.259,bark)
    m.box(x,3.063,9.876,.213,.031,.217,white,0,0,true)
  }
  const {rod}=sculpture(m,0,0)
  for(const [x,y,z]of [[11.067,5.927,-5.951],[11.055,5.926,11.473],[-6.228,7.361,1.611]]){
    rod([x,y-.13,z],[x,y+.198,z],.126,.126,steel,8)
    rod([x,y+.201,z],[x,y+.314,z],.197,.116,cement,8)
  }
  for(const x of [-13.008,-8.356]){
    m.box(x,.264,-7.496,1.037,.971,.528,steel,5)
    m.box(x,.032,-7.316,.065,1.881,.063,bark)
  }
  m.place(shift(b,0,-7.318,Math.PI))
  utilityDoor(m,16.206,.019,bark)
  m.place(shift(b,8.234,54.038,-.693))
  for(const x of [-.581,0,.581]){
    m.box(x,.033,0,.061,1.083,.064,black)
    m.box(x,1.017,0,.248,.214,.483,black)
    m.box(x+.129,1.122,-.018,.018,.168,.028,0xcf3d24)
  }
  m.place(b)
}

const storefronts={
  x:-1731.64,z:1317.51,angle:.96186,draw:complex,open:true,
  collide(solid,post){
    solid(-9.903,1.781,20.401,12.813)
    solid(-9.243,-5.741,18.419,3.066)
    solid(-20.191,1.297,1.053,3.827)
    solid(2.657,-1.041,5.027,16.476)
    solid(11.104,2.011,15.272,30.264)
    solid(15.293,-15.289,5.963,4.795)
    solid(11.273,17.914,15.537,1.039)
    for(const x of posts)solid(x,10.537,.263,.257)
    for(const z of [9.59,3.601,-2.831,-8.233,-12.721])post(20.259,z,.126)
    for(const [x,z,w,a]of curbRuns)solid(x,z,w,.178,a)
    for(const [x,z]of [[5.259,46.287],[12.933,49.079]])post(x,z,.355)
    solid(...screen,4.959,2.994,-.43)
    post(...lamp,.279)
    solid(8.234,54.038,1.444,.491,-.693)
    solid(directory[0],directory[1],2.249,.257,directory[2])
  },
  plan({area,row,walk,lawn}){
    area(-.554,14.432,41.547,24.475,0,0x9b9386)
    area(-3.612,29.946,31.673,7.724,0,0x978e80)
    area(1.54,37.536,18.797,9.682,0,0x988e80)
    area(1.82,43.015,7.354,3.522,0,0x978e80)
    area(-26.983,1.724,13.414,29.831,0,0x9a9185)
    area(-33.736,-4.516,12.416,22.651,0,0x9a9185)
    area(-23.196,17.758,8.337,8.982,0,0x9a9185)
    area(-10.324,-13.126,41.392,12.183)
    area(10.327,-19.163,26.967,4.969)
    area(29.191,8.412,19.715,81.613,0,0x706d69)
    area(23.442,44.254,26.483,9.592,0,0x706d69)
    area(15.002,31.539,8.574,24.55,0,0x817a71)
    area(26.119,49.904,25.904,12.447,0,0x706d69)
    area(30.891,58.738,16.269,10.234,0,0x706d69)
    area(33.879,66.574,9.658,7.291,0,0x706d69)
    area(5.242,49.537,7.665,18.693,-.813,0x817a71)
    // The original survey lines here represent spaces, including the
    // accessible aisle directly ahead of the recessed restaurant door.
    row(-2.951,23.706,13,0,[1,5,7,8,11],2.945,3)
    row(-4.413,36.687,2,0,[0,1],2.942)
    row(23.434,1.986,8,-turn,[2,3,6,7],2.885)
    row(35.773,22.773,12,turn,[2,7,9],2.889)
    row(36.248,-14.983,10,turn,[2,3,8],2.87)
    row(-23.847,3.607,6,turn,[2],2.914)
    walk(-9.718,9.658,22.475,3.193)
    walk(-10.268,16.116,2.657,9.993)
    walk(1.959,10.091,3.186,5.492)
    walk(19.713,2.045,2.674,30.862)
    walk(11.791,19.378,18.978,1.754)
    lawn(3.092,38.889,5.39,3.49,-.43)
    lawn(10.908,53.121,4.133,3.239,-.637)
  }
}

// Unmarked metal workshop at the back of the property. The survey has a
// notch at its southeast corner, separated from the store by the rear lane.
function workshop(m,b,near){
  m.place(b)
  if(!near){
    const panel=0xe5dcc1,trim=0xada695
    m.box(0,-.009,-2.467,17.169,3.724,11.28,panel,2)
    m.box(-2.238,-.019,5.607,12.673,3.76,5.007,panel,2)
    m.box(-2.236,.013,5.607,12.757,1.237,5.104,flint,stone)
    gable(m,-2.242,-.032,13.31,17.268,3.697,1.843,0xd6cebb,panel,trim,2)
    m.place(shift(b,0,0,turn))
    gable(m,2.509,5.273,11.888,7.561,3.628,1.486,0xcfc5af,panel,trim,2)
    m.place(b)
    utilityDoor(m,2.966,8.163,trim)
    m.box(-3.871,.044,8.207,5.344,3.099,.167,iron)
    m.box(-3.871,.078,8.299,5.138,2.999,.112,0xb6b2a8,58)
    return
  }
  m.place(shift(b,8.61,0,turn))
  m.box(2.233,.041,.075,6.919,3.113,.112,0xb9b3a7,58)
  for(const x of [-2.905,7.833])m.box(x,.046,.123,.134,3.677,.155,steel)
  m.place(b)
}
export const westMill=[storefronts,{x:-1748.18,z:1288.3,angle:.90064,draw:workshop}]
