import {turn,shift,white,black,iron,steel,brick,concrete,metal,flat,panes,courses,
  entrance,gable,board,vent,bollard,shrub,lantern} from './kit.js'
import {type} from './lettering.js'
import {carts} from './generalStores.js'
import {sculpture} from '../sissyPatio.js'
import {surface} from '../pavement.js'

const crimson=0xb91e31,yellow=0xe9ac2b,orange=0xe46123,rubber=0x232224,
  cream=0xe1d3b9,stone=0xb6a896,tan=0xa18464,silver=0xb2b4ae,
  carbon=0x2b2929,umber=0x71513e,ivory=0xf5f3ea,oxide=0x983c34

// A single tile of welded mesh repeats between the posts. Both faces
// stay transparent so the contents of the yard are visible from the lot.
function wire(c,w,h){
  c.fillStyle='#262529'
  for(let i=0;i<23;i++)c.fillRect(w*i/23,0,w*.008,h)
  for(let i=0;i<10;i++)c.fillRect(0,h*i/10,w,h*.006)
  for(const y of [.064,.591,.916])c.fillRect(0,h*y,w,h*.011)
}
export function enclosure(m,b,x,z,w,a=0,h=2.628){
  m.place(shift(b,x,z,a))
  const n=Math.ceil(w/3.078),span=w/n
  for(let i=0;i<=n;i++)m.box(i*span-w/2,.025,0,.077,h+.109,.076,carbon)
  m.box(0,h-.014,0,w,.074,.072,carbon)
  m.box(0,.075,0,w,.048,.061,carbon)
  for(const side of [0,Math.PI]){
    m.place(shift(b,x,z,a+side))
    for(let i=0;i<n;i++)m.sign((i+.5)*span-w/2,h*.505,.012,span,h-.072,wire)
  }
  m.place(b)
}

function wheels(m,z,gauge,r,hub){
  const {rod}=sculpture(m,0,z)
  for(const s of [-1,1]){
    const u=s*gauge/2
    rod([u-.315*r,r+.019,0],[u+.315*r,r+.019,0],r,r,rubber,9)
    rod([u+s*.309*r,r+.019,0],[u+s*.346*r,r+.019,0],r*.58,r*.58,hub,8)
  }
}
export function mower(m,b,x,z,a,tint){
  m.place(shift(b,x,z,a))
  wheels(m,-.454,1.035,.269,silver)
  wheels(m,.632,.997,.142,silver)
  m.box(0,.171,.148,1.447,.154,.769,tint)
  m.box(0,.334,-.101,.853,.192,1.344,carbon)
  m.box(0,.517,-.567,.734,.323,.431,iron,5)
  m.box(0,.602,-.162,.428,.126,.451,black)
  m.box(0,.691,-.346,.424,.483,.092,black)
  for(const s of [-1,1]){
    m.box(s*.447,.516,-.31,.321,.207,.817,tint)
    m.box(s*.348,.675,.154,.038,.288,.044,iron)
    m.box(s*.257,.947,.155,.202,.043,.045,carbon)
    m.box(.477*s,.278,.625,.077,.144,.312,black)
  }
  m.place(b)
}
function trailer(m,b,x,z,a){
  m.place(shift(b,x,z,a))
  wheels(m,-.196,1.853,.306,silver)
  m.box(0,.45,0,1.802,.145,3.487,black)
  m.box(0,.589,0,1.724,.055,3.419,0x977351,0,72)
  const {rod}=sculpture(m,0,0)
  for(const s of [-1,1]){
    m.box(.878*s,1.039,0,.053,.056,3.48,iron)
    for(const u of [-1.691,0,1.709])m.box(.878*s,.604,u,.053,.473,.063,iron)
    m.box(1.014*s,.658,-.189,.298,.089,.815,iron)
    rod([.697*s,.508,1.73],[0,.508,2.582],.062,.062,iron,4)
    m.box(s*.733,.474,-1.765,.19,.098,.062,crimson)
    m.box(.852*s,.616,-1.707,.072,1.312,.057,iron)
  }
  m.box(0,1.888,-1.704,1.712,.056,.06,iron)
  m.sign(0,1.249,-1.695,1.703,1.263,wire)
  m.box(0,.447,2.629,.148,.112,.456,steel)
  m.box(0,.021,2.436,.082,.499,.09,steel)
  m.place(shift(b,x,z,a+Math.PI))
  m.sign(0,1.249,1.731,1.703,1.263,wire)
  m.place(b)
}
function propane(m,x,z){
  const {round,rod}=sculpture(m,x,z)
  rod([-1.796,1.055,0],[1.796,1.055,0],.693,.693,ivory,12)
  for(const s of [-1,1]){
    round(1.771*s,1.055,0,.419,.693,.693,ivory,9,4)
    m.box(x+1.116*s,.015,z,.401,.478,.894,silver,concrete)
  }
  m.box(x,1.73,z,.523,.145,.482,steel)
  m.box(x+2.897,.071,z,.647,1.653,.633,steel,5)
  m.box(x+2.897,1.743,z,.781,.062,.714,white)
  board(m,x,.951,z+.706,1.336,.342,{text:'P R O P A N E',ink:'#bc2a36',paper:'#fffbef'},ivory,.049)
  for(const u of [-2.428,2.323,3.479])bollard(m,x+u,z+.804,yellow)
}
function pallet(m,x,z,tint){
  m.box(x,.036,z,1.263,.158,1.024,0x98663b,72)
  for(let j=0;j<5;j++){
    const d=(j%2)*.036
    m.box(x+d,.196+j*.182,z,1.271-d,.169,1.041,j===4?ivory:tint,5)
  }
}

// The tower corners and wall lights are triangulated from the two Eastwood
// cameras. The module coordinates below start at the main wall. Positive
// Z runs out toward the frontage and X increases toward the parkway.
const half=19.15,project=3.314
function brand(c,w,h){
  c.save()
  c.scale(w/600,h/225)
  c.fillStyle='#fcf9eb';c.fillRect(0,0,600,225)
  c.fillStyle='#bd2436';c.beginPath()
  c.moveTo(8,27);c.lineTo(181,27);c.lineTo(149,164);c.lineTo(64,199);c.fill()
  for(const [i,t] of ['T','S','C'].entries())
    type(c,t,54+42*i,76+13*i,41,85,'#fffdf1','900 1em Georgia')
  for(const [t,y] of [['TRACTOR',65],['SUPPLY CO',155]]){
    type(c,t,387,y,411,86,'#252328','900 1em Georgia')
    type(c,t,390,y,411,86,'#252328','900 1em Georgia')
  }
  c.fillStyle='#29262a';c.fillRect(543,201,49,8)
  c.restore()
}
function postLight(m,x){
  const {rod}=sculpture(m,x,project)
  rod([0,6.571,.086],[0,6.842,.441],.031,.031,oxide,5)
  rod([0,6.848,.441],[0,6.842,.792],.036,.036,oxide,5)
  rod([0,6.763,.799],[0,6.858,.788],.033,.033,oxide,5)
  rod([0,6.628,.791],[0,6.779,.791],.237,.062,oxide,8)
  rod([0,6.601,.794],[0,6.635,.794],.19,.21,0xfdf4d7,8)
}
function entry(m){
  const w=8.193
  m.box(0,.019,project*.5,w,7.156,project,cream,62)
  gable(m,0,.812,8.947,5.347,7.071,2.236,white,cream,crimson,0,metal)
  // Cream lap boards continue up the triangular sign gable.
  for(let j=0;j<31;j++){
    const y=3.466+j*.183
    const span=y<7.071?w:(9.307-y)*3.974
    m.box(0,y,y<7.071?3.336:3.348,span,.017,.032,0xb39f86)
  }
  m.box(0,3.221,project+.04,w+.089,.195,.197,crimson)
  for(const s of [-1,1]){
    m.box(s*4.091,3.221,project*.5,.115,.194,project,crimson)
    m.box(s*3.775,.022,project+.067,.542,3.194,.223,tan,brick)
  }
  board(m,0,5.027,project+.149,7.323,2.613,brand,carbon,.185)
  for(const x of [-1.836,0,1.836])postLight(m,x)
  panes(m,0,.032,project+.095,6.581,3.156,6,white,1,85)
  m.box(0,2.435,project+.201,6.592,.084,.107,white)
  entrance(m,0,.036,project+.254,3.967,2.339,white)
  m.box(0,1.391,project+.325,3.942,.076,.056,white)
  for(const x of [-1.017,1.017])m.box(x,.134,project+.321,.057,2.012,.103,white)
  m.sign(0,2.319,project+.36,.672,.171,{text:'130',paper:'#e9e2d3',ink:'#2d2522'})
  m.box(0,.022,4.219,4.097,.022,1.182,carbon)
}
// Continuous pale metal hoods span both sets of outside display racks.
function hood(m,l,r){
  const n=Math.ceil((r-l)/2.22)
  for(let i=0;i<n;i++){
    const a=l+(r-l)*i/n,b=l+(r-l)*(i+1)/n
    m.face([a,2.97,2.394],[b,2.97,2.394],[b,4.213,.136],[a,4.213,.136],metal,ivory)
    m.face([a,4.202,.136],[b,4.202,.136],[b,2.957,2.394],[a,2.957,2.394],0,silver)
    m.box(a+.088,2.908,2.392,.06,.082,.058,steel)
  }
  m.box((r+l)/2,2.925,2.393,r-l,.062,.071,ivory)
  m.box((r+l)/2,4.193,.171,r-l,.129,.192,silver)
}
function fascia(m){
  m.box(0,.012,-.104,half*2,6.214,.358,cream,62)
  for(const s of [-1,1]){
    const x=s*11.619
    courses(m,x,.023,.082,15.053,1.178,tan)
    m.box(x,1.147,.093,15.064,.078,.153,stone)
    courses(m,x,4.147,.093,15.053,2.062,s<0?0xfffefa:0xfceecd,brick,2.231)
    m.box(x,6.161,.093,15.114,.234,.186,crimson)
    for(const v of [7.796,15.046]){
      m.box(s*v,5.013,.156,.317,.343,.146,0x8c8170)
      m.box(s*v,5.341,.239,.396,.122,.353,0x635548)
      m.box(s*v,5.292,.29,.293,.049,.187,0xfff7dc,0,0,true)
    }
    hood(m,s<0?-19.18:4.042,s<0?-4.042:19.18)
  }
  entry(m)
}
function sideWall(m,b,s){
  m.place(shift(b,s*half,-depth/2,s*turn))
  courses(m,0,.016,.022,depth,1.156,tan)
  m.box(0,1.152,.046,depth,.068,.139,0xae957b)
  m.box(0,3.017,.049,depth,.182,.048,0xb94a48)
  m.box(0,5.414,.013,depth,.299,.164,cream)
  for(const d of [7.658,22.881,38.17]){
    const u=s*(d-depth/2)
    m.box(u,3.976,.096,.493,.113,.299,iron)
    m.box(u,3.941,.136,.371,.047,.206,ivory,0,0,true)
  }
  m.place(b)
}
function loading(m,b){
  m.place(shift(b,0,-depth,Math.PI))
  m.box(0,.019,.032,2*half,1.147,.059,tan,brick)
  m.box(0,3.025,.027,2*half,.171,.048,0xb94a48)
  for(const u of [-13.951,14.832]){
    m.box(u,.046,.119,1.246,2.298,.144,iron)
    m.box(u,.083,.208,1.137,2.221,.067,silver)
    m.box(u+.413,1.066,.242,.172,.084,.086,steel)
    m.box(u,2.681,.168,.412,.184,.387,iron)
  }
  m.box(5.864,.018,.125,4.464,4.168,.216,iron)
  m.box(5.864,.134,.236,4.074,3.918,.074,silver,58)
  for(const x of [3.359,8.376])bollard(m,x,.779,yellow)
  for(const x of [-16.633,-7.171,2.671,11.714,17.988]){
    m.box(x,.024,.114,.123,5.567,.151,stone)
    m.box(x,.014,.202,.122,.118,.328,steel)
  }
  m.place(b)
}

const depth=45.72,front=depth*.5
const gateX=-50.024,gateZ=.211,backZ=-38.61
function yard(m,b){
  const mid=(gateX-half)*.5,w=-gateX-half
  enclosure(m,b,mid,gateZ,w)
  enclosure(m,b,mid,backZ,w)
  enclosure(m,b,gateX,(gateZ+backZ)/2,gateZ-backZ,turn)
  // Sliding pickup gate and the red and green banners hung on the bars.
  for(const x of [-39.171,-36.328,-33.485])m.box(x,.039,.281,.101,2.673,.102,black)
  for(const y of [.106,2.602])m.box(-36.332,y,.328,5.77,.098,.071,black)
  for(const [x,y,w,h,text,paper,ink] of [
    [-42.215,2.093,2.342,.981,'PICKUP','#b52938','#fff'],
    [-38.63,2.249,2.341,.65,'GARDEN','#458145','#fffcdd'],
    [-36.077,2.248,1.554,.564,'PROPANE','#f8f0e0','#342d2a'],
    [-32.159,2.154,2.208,.778,'WE FILL PROPANE','#fffcf0','#af2530'],
    [-29.382,1.647,1.959,1.417,'Chicks','#818944','#fff6d3']
  ])m.sign(x,y,.386,w,h,{text,paper,ink})
  // Display chicken coops, kennel and run in front of the yard.
  enclosure(m,b,-48.264,4.479,3.433,0,1.698)
  enclosure(m,b,-48.264,1.293,3.433,0,1.698)
  for(const x of [-49.954,-46.569])enclosure(m,b,x,2.887,3.174,turn,1.698)
  for(const x of [-49.026,-47.562]){
    const {round}=sculpture(m,x,3.029)
    round(0,.343,0,.647,.583,.756,0xa39584,8,4)
    m.box(x,.027,3.697,.482,.363,.103,carbon)
  }
  m.box(-45.073,.264,4.636,1.136,.799,.832,oxide,72)
  for(const s of [-1,1])m.box(-45.073+s*.459,.047,4.838,.078,.643,.075,umber)
  gable(m,-45.073,4.626,1.384,1.214,1.034,.417,carbon,oxide,iron)
  m.box(-45.068,.567,5.058,.36,.413,.053,black)
  m.box(-43.468,.602,4.432,1.704,1.469,1.47,ivory,62)
  m.box(-43.468,.087,4.542,1.633,.555,1.277,silver)
  gable(m,-43.469,4.432,2.079,1.842,2.038,.406,steel,white,iron)
  panes(m,-43.474,1.363,5.196,1.289,.532,3,white)
  // Field stock behind the mesh, with enough clear space to skirt the
  // outside of the compound and enter the rear aisle from Eastwood.
  propane(m,-43.434,-4.019)
  for(const [x,z] of [[-39.84,-9.103],[-27.144,-14.6],[-29.374,-30.975]]){
    m.box(x,.017,z,5.321,2.771,3.852,0xeee5d6,62)
    gable(m,x,z,5.586,4.111,2.729,1.047,white,cream,steel)
    m.box(x,.042,z+1.942,2.138,2.398,.062,silver,58)
  }
  for(let j=0;j<9;j++)
    pallet(m,-33.129+1.454*j,-1.312,j%3?0xccb282:ivory)
  for(let j=0;j<7;j++)pallet(m,-51.027,-4.091-1.177*j,ivory)
}
function rear(m,b){
  // Park the white box trailer parallel to the loading wall, clear of
  // the surveyed rear drive. The end facing the parkway has a small plate.
  const x=5.861,z=-47.413
  m.box(x,1.183,z,13.031,2.866,2.46,ivory,62,3,true)
  m.box(x,.937,z,12.994,.275,2.479,steel,0,0,true)
  for(const u of [-6.453,6.453])
    m.box(x+u,1.201,z,.087,2.889,2.506,silver)
  m.box(x,4.029,z,13.064,.104,2.527,silver,0,3)
  m.place(shift(b,x,z,turn))
  for(const z of [-5.071,-3.955])wheels(m,z,1.94,.48,silver)
  m.sign(0,3.257,6.537,1.22,.384,{text:'TSC',ink:'#35425c'})
  for(const u of [-.856,.856]){
    m.box(u,.051,3.046,.126,1.039,.124,iron)
    m.box(u,.017,3.043,.369,.082,.287,steel)
  }
  m.place(b)
  m.box(-5.813,.012,-47.11,8.511,1.234,2.571,stone,concrete)
  m.box(-5.829,1.222,-47.141,8.622,.164,2.736,silver)
  for(let i=0;i<6;i++)m.box(-10.214-.253*i,.011,-47.072,.256,1.247-.201*i,1.612,stone)
  for(const x of [14.263,15.571]){
    m.box(x,.469,-45.99,.844,1.399,.387,steel,5)
    m.box(x,.034,-45.971,.141,.716,.159,iron)
  }
  for(const [x,z] of [[13.124,-46.791],[16.213,-46.791]])bollard(m,x,z,yellow)
  for(const x of [-15.408,-8.219,1.542,9.616])vent(m,x,5.747,-36.031,2.749,1.993,1.016)
  for(const x of [-6.272,9.758])vent(m,x,5.748,-10.352,2.316,2.603,.813)
}
function rack(m,x,z,w){
  for(const y of [.147,1.132])m.box(x,y,z,w,.071,1.067,silver)
  for(let i=-1;i<=1;i++)for(const s of [-1,1])
    m.box(x+i*(w*.5-.061),.029,z+s*.512,.079,1.181,.086,steel)
  const n=Math.floor(w/.778)
  for(let i=0;i<n;i++){
    const u=x+((i+.5)/n-.5)*w
    const tint=i%2?0x45644c:iron
    for(const s of [-1,1]){
      m.box(u+s*.26,1.209,z,.061,.315,.071,black)
      m.box(u+s*.293,1.239,z+.041,.092,.202,.184,rubber)
    }
    m.box(u,1.432,z,.639,.209,.561,tint)
    m.box(u,1.611,z,.697,.072,.634,carbon)
    m.box(u,.264,z,.678,.799,.637,i%2?black:iron,5)
    m.box(u,.659,z+.33,.235,.148,.033,white)
  }
}
function harvest(m){
  // Stacked bales sit under the right awning, behind the nursery pots.
  m.box(5.454,.025,1.379,1.586,.156,1.237,umber,72)
  for(const s of [-1,1]){
    const x=5.454+s*.391
    for(let j=0;j<5;j++)
      m.box(x,.181+j*.392,1.379,.769,.392,1.184,j%2?0xfff0b5:0xffdc88,72)
    for(const u of [-.208,.208])m.box(x+u,.181,1.379,.021,1.967,1.207,0x925d2a)
  }
  // Pumpkins, mums and nursery pots flank a clear walk to the sliding doors.
  for(let i=0;i<3;i++){
    const x=-5.169+i*1.086
    m.box(x,.043,4.781,1.058,.284,1.466,0xb88b53,72)
    const {round}=sculpture(m,x,4.784)
    for(let k=0;k<11;k++){
      const u=(k%3-1)*.308,v=(Math.floor(k/3)-1.5)*.328,r=.157+.034*Math.sin(i+4*k)
      round(u,.361+r,v,r,r*.895,r,i?orange:[0xeb923f,0xda6719][k%2],6,3)
      m.box(x+u,.343+1.806*r,4.779+v,.033,.094,.042,0x534f23)
    }
  }
  for(let i=0;i<8;i++){
    const x=6.301+i*.569,h=1.221+.539*Math.cos(i*.712)
    m.box(x,.057,3.137,.522,.442,.459,black)
    m.box(x,.451,3.141,.058,h,.055,umber)
    shrub(m,x,3.139,.427,h*.805,h*.631)
  }
  for(let i=0;i<11;i++){
    const x=10.921+.653*i,{round}=sculpture(m,x,3.346)
    m.box(x,.024,3.345,.329,.262,.327,black)
    round(0,.386,0,.371,.251,.37,
      (u,v)=>v<2?0x455c2c:[0xf0c139,0xec9f1a,0xfeeb8f,0x8b4539][i%4],6,4)
  }
}

const notices=[[-13.652,'PICKUP'],[-10.168,'PICKUP'],[-7.079,'P'],
  [-3.252,'P'],[4.151,'P'],[9.611,'P'],[12.569,'P'],[15.576,'P']]
const lights=[[-48.675,-11.622],[36.594,-35.799],[16.872,27.621],[-33.906,28.616]]
function stock(m,b){
  rack(m,-9.336,1.341,8.015)
  rack(m,14.477,1.353,6.998)
  carts(m,-17.88,2.615,7,crimson)
  carts(m,7.089,1.383,7,crimson)
  harvest(m)
  for(const [x,t] of notices){
    const color=t==='P'?0x325789:yellow
    m.box(x,.029,5.505,.089,2.506,.086,steel)
    m.box(x,.01,5.506,.184,.984,.191,color)
    board(m,x,2.485,5.594,.451,.599,{text:t,ink:t==='P'?'#fff':'#222',
      paper:t==='P'?'#235898':'#ebd272',border:'#fff'},white,.069)
  }
  for(const x of [-2.416,2.442]){
    board(m,x,.678,4.36,.66,.838,{text:x<0?'PET WASH':'PICKUP',sub:x<0?'SELF SERVICE':'ORDER ONLINE',
      paper:x<0?'#2f547c':'#a72b38'},white,.113)
    for(const s of [-1,1])m.box(x+.261*s,.044,4.343,.048,.354,.086,carbon)
  }
  for(const [i,x] of [-29.469,-27.58,-25.692,-22.656,-20.752].entries())
    mower(m,b,x,3.577,-.577+.124*i,i===0?crimson:i===2?orange:yellow)
  trailer(m,b,-40.313,4.502,turn)
  trailer(m,b,-34.292,4.502,turn)
  for(let j=0;j<4;j++)pallet(m,-17.716+1.352*j,.986,j===2?0x816344:umber)
  for(let j=0;j<4;j++)pallet(m,13.593+1.38*j,2.399,0x759571)
}
function utilities(m,b){
  for(const [i,[x,z]] of lights.entries())lantern(m,x,z,i===2?8.373:8.713,i!==2)
  m.box(36.146,.027,-37.791,2.382,1.286,1.331,0x616042)
  m.box(36.151,1.295,-37.795,2.421,.145,1.375,0x706d56)
  m.box(36.749,.015,-40.733,1.417,.887,1.153,0x546452,5)
  for(const z of [-36.623,-39.915,-41.621])bollard(m,35.256,z,yellow)
  m.box(13.087,.021,29.219,1.453,.678,.963,0x969787)
  m.box(13.079,.686,29.221,1.487,.061,.992,0x878e7f)
  for(let i=0;i<13;i++)m.box(19.859,.023,-4.121-2.929*i,.237,.113,1.953,stone,concrete)
  m.place(shift(b,-32.476,-55.146,0))
  propane(m,0,0)
  m.place(b)
}

const center={x:645.55,z:-997.32,angle:-.293934,
  newFootprint:{name:'Tractor Supply Co.',type:'shop',w:half*2,d:depth,height:9.433,roofColor:0xb5b4ad},
  draw(m,site,near){
    const b=shift(site,0,front)
    m.place(b)
    if(near){
      stock(m,b)
      utilities(m,b)
      return
    }
    flat(m,0,-front,half*2,depth,5.607,cream,62,cream)
    fascia(m)
    for(const s of [-1,1])sideWall(m,b,s)
    loading(m,b)
    rear(m,b)
    yard(m,b)
  },
  plan({area,walk,row,lawn,tree}){
    const lot=(x,z,w,d)=>area(x,z+front,w,d,0,0x858382)
    lot(-11.821,14.314,91.062,25.991)
    lot(-13.767,-.562,74.672,6.742)
    lot(-53.931,-18.01,15.566,70.028)
    lot(26.58,-12.014,15.188,86.957)
    lot(-11.863,-51.457,91.696,12.432)
    lot(41.644,-51.337,18.524,7.237)
    lot(41.471,16.797,18.067,7.177)
    walk(-.05,front+2.865,38.529,5.827)
    walk(-35.001,front+3.257,31.551,6.551)
    walk(-34.411,front-19.176,31.778,38.667)
    walk(19.624,front-22.487,1.087,45.048)
    // The side row is parallel to the parkway. Leave the outer end clear
    // where the rear approach turns the corner into the loading lane.
    row(22.791,front-21.694,13,turn,[2,9],2.929)
    row(-10.787,front+23.699,21,Math.PI,[1,2,4,8,11,14,18],2.894,6)
    row(12.986,front+8.487,4,0,[],2.99,2)
    row(-12.884,front+8.487,4,0,[],3.146,3)
    row(-40.27,front+8.487,7,0,[],3.146)
    // White hatch marks between the kennel display and the side drive.
    area(-52.867,front+3.862,.105,14.512,0,ivory,surface.paint,.006)
    area(-51.281,front+1.231,.105,9.25,0,ivory,surface.paint,.006)
    for(let i=0;i<16;i++)area(-52.074,front-2.916+i*.898,1.75,.091,.44,ivory,surface.paint,.007)
    for(let i=0;i<6;i++)area(-.017,front+7.266+i*1.453,2.824,.53,0,ivory,surface.paint,.009)
    lawn(-11.537,front+28.654,75.824,3.527)
    lawn(38.728,front-16.917,7.159,51.993)
    walk(45.53,front-16.702,1.489,55.798)
    walk(-9.997,front+33.473,87.515,1.619,-.102)
    for(const [x,z,h] of [[-48.374,27.934,4.736],[-24.592,29.001,4.84],[-62.653,-21.822,5.494],
      [-62.72,-26.034,6.638],[-61.538,-40.633,5.419],[-17.614,-59.666,4.462]])tree(x,z+front,h)
  },
  collide(solid,post){
    const box=(x,z,w,d)=>solid(x,z+front,w,d)
    const pin=(x,z,r)=>post(x,z+front,r)
    box(0,project/2,8.194,project)
    box(-34.588,-19.188,30.897,38.893)
    box(-51.032,-7.623,1.328,8.119)
    box(-46.336,3.279,7.344,4.163)
    for(const x of [-40.313,-34.292])box(x+.494,4.502,4.414,2.361)
    for(const x of [-29.469,-27.58,-25.692,-22.656,-20.752])box(x,3.577,1.563,1.689)
    box(-11.457,1.682,14.479,3.296)
    box(-4.084,4.778,3.228,1.449)
    box(11.609,2.087,13.983,3.559)
    for(const [x] of notices)pin(x,5.506,.119)
    for(const x of [-2.416,2.442])box(x,4.343,.667,.161)
    box(-6.501,-47.146,10.19,2.768)
    box(5.861,-47.413,13.067,2.563)
    for(const x of [13.124,16.213])pin(x,-46.791,.107)
    box(-32.469,-55.134,5.944,1.893)
    box(36.157,-37.791,2.421,1.375)
    box(36.749,-40.733,1.419,1.162)
    box(13.079,29.221,1.492,.994)
    for(const z of [-36.623,-39.915,-41.621])pin(35.256,z,.101)
    for(const [x,z] of lights)pin(x,z,.291)
  }
}

export const tractorSupply=[center]
