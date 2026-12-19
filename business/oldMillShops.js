// Old Mill Road. Positive Z points out of each shop towards KY 44.
// Keep the forecourts in the same frame as the buildings and their signs.
import {turn,shift,white,black,iron,brick,metal,stone,shingle,steel,glass,concrete,
  courses,panes,panel,entrance,hip,gable,board,pylon,awning,shrub,fence,
  lantern,bollard,vent,flat,rail} from './kit.js'
import {type} from './lettering.js'
import {carts} from './generalStores.js'
import {sculpture} from '../sissyPatio.js'

const chalk=0xf8f5eb,putty=0xd6c8ab,coffee=0x443831,cedar=0x7b5443,
  pine=0x1f4b3a, charcoal=0x514e4c,glassTrim=0x202124,asphalt=0x747171
const pitch=76.69/15

function accessible(m,x,z){
  m.box(x,.043,z,.054,1.728,.067,steel)
  board(m,x,1.696,z,.379,.509,{text:'♿',ink:'#fff',paper:'#254b86',border:'#fff'},steel,.049)
}
function backDoor(m,x,z){
  m.box(x,.005,z,1.128,2.291,.124,iron)
  m.box(x,.026,z+.071,1.037,2.225,.066,0xb7b4ae)
  m.box(x,.995,z+.147,.173,.068,.078,steel)
  m.box(x,2.473,z+.057,.314,.163,.217,0x635d56)
  m.box(x,2.426,z+.113,.247,.057,.171,0xffedc1,0,0,true)
}
function bin(m,x,z){
  m.box(x,.06,z,.653,1.118,.649,0x7a736b,5)
  m.box(x,1.142,z,.692,.108,.703,iron)
  m.box(x,.882,z+.341,.467,.168,.052,black)
}

function sandwich(c,w,h){
  c.fillStyle='#207346';c.fillRect(0,0,w,h)
  type(c,'SUB',w*.261,h*.518,w*.431,h*.652,'#ffdd31','italic 900 1em Arial')
  type(c,'WAY',w*.713,h*.518,w*.485,h*.652,'#fff','italic 900 1em Arial')
}
function scoops(c,w,h){
  c.fillStyle='#fff9ed';c.fillRect(0,0,w,h)
  type(c,'Scoops',w*.499,h*.347,w*.762,h*.482,'#be3868','italic bold 1em Georgia')
  type(c,'N SUCH',w*.5,h*.804,w*.616,h*.22,'#388a89')
}
function cone(c,w,h){
  c.fillStyle='#ce8b45';c.beginPath();c.moveTo(.19*w,.46*h)
  c.lineTo(.81*w,.46*h);c.lineTo(.5*w,.971*h);c.fill()
  for(const [x,y,col] of [[.33,.428,'#f6a2c9'],[.67,.428,'#6fbcb9'],[.5,.24,'#fff0b4']]){
    c.fillStyle=col;c.beginPath();c.arc(w*x,h*y,w*.265,0,Math.PI*2);c.fill()
  }
}
const signs=[
  [-7,3.588,.951,sandwich],
  [-5,3.227,1.125,{text:'Salon NuVo',paper:'#fff6e6',ink:'#211924',font:'italic 1em Georgia'}],
  [-3,2.828,1.147,{text:'NAILS',sub:'MT WASHINGTON',paper:'#fff5e8',ink:'#b7333b'}],
  [-2,2.922,1.093,scoops],
  [0,3.882,1.153,{text:'EL CATRIN',sub:'MEXICAN GRILL',paper:'#ece044',ink:'#9c302b',font:'bold 1em Georgia'}],
  [3.5,3.896,1.024,{text:'House of Glass',sub:'SMOKE SHOP',paper:'#ddedec',ink:'#20466c',font:'italic bold 1em Georgia'}],
  [5,2.251,1.065,{text:'eastside',sub:'B L E N D S',paper:'#fffcf5',ink:'#262238',font:'italic bold 1em Georgia'}],
  [6,2.912,.738,{text:'DONUT KING',paper:'#fff2e2',ink:'#ba2732'}],
  [7,3.934,.727,{text:'SHAG 2 CHIC',sub:'PET SALON & SPA',paper:'#372329',ink:'#ff928b'}]
]

// The pitched roof has two little cream storefront gables. A slightly
// higher section bridges the dining terrace in the middle of the row.
function arcadeRoof(m,b){
  m.place(shift(b,0,.327,turn))
  gable(m,0,0,21.948,77.081,3.577,3.861,charcoal,cedar,pine,67)
  m.place(shift(b,0,1.083,turn))
  gable(m,0,0,23.216,25.991,4.063,3.845,charcoal,cedar,pine,67)
  m.place(b)
  for(const s of [-1,1]){
    const x=s*5*pitch
    gable(m,x,9.672,7.818,4.328,3.607,2.403,charcoal,0xfff2cc,pine,16)
    m.box(x,3.427,11.688,7.809,.213,.202,pine)
    m.box(x,5.057,11.701,.52,.515,.073,putty,5)
    m.box(s*25.684,3.394,11.254,25.661,.229,.181,pine)
    m.box(s*25.684,3.528,10.531,25.661,.101,1.531,coffee,0,0,true)
  }
  gable(m,0,10.91,7.519,3.963,4.07,2.521,charcoal,0xfff2cc,pine,16)
  m.box(0,3.933,12.639,25.985,.201,.228,pine)
  m.box(0,3.922,11.505,25.955,.097,2.261,coffee,0,0,true)
}
function crossroads(m,b,near){
  m.place(b)
  if(!near){
    m.box(0,-.036,-.103,76.69,3.614,20.394,0xc58762,brick)
    m.box(0,3.567,0,25.602,.503,20.202,0xba805a,brick)
    courses(m,0,.053,10.111,76.694,3.492,white,67)
    for(const s of [-1,1]){
      m.place(shift(b,s*38.356,0,s*turn))
      courses(m,0,.05,.011,20.22,3.508,white,67)
      m.box(0,.043,.023,20.22,.769,.041,0x948171,stone)
    }
    m.place(b)
    arcadeRoof(m,b)
    // Each opening has a plate-glass transom and an offset glazed door.
    // The two double-width stores use adjacent window bays.
    for(let i=-7;i<=7;i++){
      const x=i*pitch,shop=i<-5||Math.abs(i)<=2||i===5||i===6
      const door=i===-6||i===3||Math.abs(i)===1||i===2?0:i%2===0?-1:1
      const skin=shop?83:i===-5||i===-3?84:82
      panes(m,x,.073,10.187,4.188,2.847,3,glassTrim,1,skin)
      m.box(x,2.289,10.261,4.187,.068,.052,glassTrim)
      if(door)entrance(m,x+door*1.319,.081,10.308,1.127,2.819,glassTrim,false)
    }
    for(let i=0;i<=15;i++){
      const x=(i-7.5)*pitch,w=i===0||i===15?.667:.934
      const column=i===2||i===3||i===12||i===13||i===5||i===10
      const z=column?10.721:10.231,d=column?1.292:.227
      if(column||i>0&&i<15){
        m.box(x,.032,z,w,3.424,d,0xc18463,brick)
        courses(m,x,.088,z+d*.5+.009,w,3.335,white,67)
        m.box(x,.031,z,w+.037,.719,d+.044,0x917c6b,stone)
      }
      if(i===5||i===7||i===8||i===10){
        m.box(x,.041,12.271,.831,3.914,.79,0xc08663,brick)
        courses(m,x,.1,12.679,.837,3.832,white,67)
        m.box(x,.04,12.292,.88,.817,.852,0x927668,stone)
      }
    }
    for(const [bay,w,h,art] of signs){
      const peaked=Math.abs(bay)===5,mid=Math.abs(bay)<=2
      const z=mid?12.891:peaked?11.832:11.294
      const y=mid?4.704:peaked?4.286:4.194
      board(m,bay*pitch,y,z,w,h,art,iron)
      if(!peaked)for(const s of [-1,1])m.box(bay*pitch+s*w*.344,y-.631,z-.146,.056,.615,.139,iron)
    }
    m.place(shift(b,0,-10.319,Math.PI))
    courses(m,0,.023,.001,76.631,3.506,0xd4bb9e)
    for(let i=-7;i<=7;i++)backDoor(m,pitch*i+1.156,.043)
    return
  }
  for(const n of [-5.312,-2.687,-1.695,-.294,1.028,3.796,5.334]){
    const x=n*pitch
    m.box(x,2.994,10.913,.132,.581,.14,black)
    m.box(x,2.878,10.965,.256,.193,.207,0xffecd0)
  }
  // The ice cream shop has a decal to each side of its entrance.
  for(const x of [-10.35,-8.911])m.sign(x,1.319,10.284,.893,1.197,cone)
  for(const i of [4,6,7])m.sign(i*pitch+.406,2.062,10.28,.692,.272,
    {text:'OPEN',paper:'#21234a',ink:'#fc7187',border:'#636ffe'})
  for(const i of [3,4])for(let j=0;j<3;j++){
    const x=i*pitch+(j-1)*1.359
    m.box(x,.221,10.27,.779,.699,.026,0xddd9d2)
    m.box(x,.367,10.296,.529,.287,.025,0x4f5964)
  }
  for(const x of [-27.192,-25.628,-24.441,-22.767,-20.883,-18.664,-16.181])bollard(m,x,12.151,0xddae42)
  for(const x of [-26.94,20.627,26.631])accessible(m,x,11.747)
  for(const x of [-35.661,34.376])bin(m,x,10.991)
  for(const [x,z] of [[-31.305,29.069],[10.616,28.836],[32.695,27.918]])lantern(m,x,z,8.049,true)
  for(const x of [-32.477,-31.371,-30.011,9.724,10.712,11.666,31.665,32.703,33.386])
    shrub(m,x,x>20?28.131:28.918,.926,2.207)
}
const plaza={
  x:437.07,z:102.04,angle:-2.10517,draw:crossroads,
  collide(solid,post){
    for(const i of [2,3,5,7,8,10,12,13]){
      const x=(i-7.5)*pitch
      if(i!==7&&i!==8)solid(x,10.721,.972,1.329)
      if(i===5||i===7||i===8||i===10)solid(x,12.284,.895,.857)
    }
    for(const x of [-27.192,-25.628,-24.441,-22.767,-20.883,-18.664,-16.181])post(x,12.151,.104)
    for(const x of [-26.94,20.627,26.631])post(x,11.747,.062)
    for(const x of [-35.661,34.376])solid(x,10.991,.674,.674)
    for(const [x,z] of [[-31.305,29.069],[10.616,28.836],[32.695,27.918]])post(x,z,.279)
  },
  plan({area,walk,lawn,row}){
    area(-.136,19.559,80.875,18.353,0,asphalt)
    area(-12.655,35.754,52.952,19.792,0,asphalt)
    area(-41.991,.359,6.953,33.311,-.092,asphalt)
    area(1.351,-13.786,90.081,7.613,-.019,asphalt)
    area(53.44,22.922,23.98,6.561,-.067,asphalt)
    area(17.518,35.582,10.831,23.306,0,asphalt)
    area(13.65,50.113,5.219,20.293,.069,asphalt)
    area(21.743,50.429,4.858,20.31,.181,asphalt)
    walk(0,11.416,76.969,2.613)
    row(-22.926,15.501,10,0,[0,1,4,6,8],2.945,3)
    row(.26,15.536,5,0,[],2.942)
    row(22.941,15.534,10,0,[0,2,7],2.945,5)
    for(const [x,z] of [[-31.305,29.069],[10.616,28.836],[32.695,27.918]])lawn(x,z,4.943,6.661)
    row(-10.366,25.822,12,0,[1,4,7,9])
    row(-10.366,31.312,12,Math.PI,[2,4,8,9,11])
    row(-11.979,42.929,15,0,[0,2,4,6,9,12])
  }
}

// The long axis runs away from KY 44. The smaller projecting gable marks
// the side entrance off the connecting drive, not the wall of picture windows.
const pizzaTint=0xffdb8c, darkGreen=0x174d3e
function hometownName(c,w,h){
  c.fillStyle='#275137';c.fillRect(0,0,w,h)
  type(c,'Hometown',w*.5,h*.32,w*.923,h*.45,'#fff5cb','italic bold 1em Georgia')
  type(c,'P I Z Z A',w*.5,h*.784,w*.633,h*.296,'#ffd482')
}
function hometown(m,b,near){
  m.place(b)
  if(!near){
    m.box(-.677,-.057,0,14.363,3.314,26.33,pizzaTint,62)
    m.box(-.677,.017,0,14.43,1.153,26.411,darkGreen,62)
    m.box(-.677,1.111,0,14.472,.131,26.453,coffee)
    m.box(7.153,-.017,3.459,1.447,3.217,7.987,pizzaTint,62)
    m.box(7.164,.002,3.459,1.492,1.147,8.098,darkGreen,62)
    m.place(shift(b,-.673,0,turn))
    hip(m,0,0,28.06,15.958,3.386,2.491,0x544f48,shingle,putty)
    m.place(b)
    // Plain service door and three paired dark glass windows.
    m.box(-5.624,.027,13.241,1.098,2.421,.114,pizzaTint,62)
    m.box(-5.624,.033,13.311,1.046,1.071,.068,darkGreen)
    panel(m,-5.624,1.399,13.31,.619,.771,glass)
    for(const x of [-2.074,1.753,4.455])panes(m,x,1.034,13.291,2.727,1.836,2,putty)
    m.box(1.21,2.899,13.308,10.142,.296,.138,putty,63)
    m.box(6.197,.014,13.357,.121,3.282,.121,chalk)
    m.box(6.198,.071,13.359,.139,.161,.139,coffee)
    m.place(shift(b,6.503,0,turn))
    for(const x of [-10.168,2.291,5.137,8.212])panes(m,x,1.059,.096,2.671,1.813,2,putty)
    gable(m,-3.466,-.309,9.149,6.012,3.247,1.712,0x59524b,pizzaTint,putty,16)
    panes(m,-3.461,.079,1.463,5.796,2.724,6,darkGreen)
    entrance(m,-3.461,.08,1.595,2.09,2.674,putty)
    board(m,-3.466,3.643,2.718,3.831,1.119,hometownName,iron)
    for(const x of [-7.526,-.623]){
      m.box(x,.034,2.177,.204,3.228,.206,chalk)
      m.box(x,.03,2.184,.358,.611,.367,darkGreen)
    }
    m.place(shift(b,-.688,-13.216,Math.PI))
    backDoor(m,3.935,0)
    m.place(shift(b,-7.88,0,-turn))
    for(const x of [-3.54,2.391,5.466])panes(m,x,1.038,.083,2.583,1.833,2,putty)
    return
  }
  accessible(m,5.927,13.496)
  bin(m,8.546,6.45)
  for(const z of [-8.288,-10.118]){
    m.box(-8.473,.061,z,1.114,.934,1.239,steel,5,6)
    m.box(-8.473,.016,z,1.202,.125,1.301,putty)
  }
  for(let i=0;i<10;i++)shrub(m,-6.627+1.069*i,27.039,.789,.837)
  for(const x of [-5.872,-4.223,.448,1.916,3.342,4.928])shrub(m,x,28.344,.746,.521)
  for(const x of [-5.48,-1.24,2.446,5.039])m.box(x,3.112,13.549,.277,.125,.316,0xfff2cb)
}
const pizza={
  x:929.07,z:-299.01,angle:-2.58964,draw:hometown,
  collide(solid,post){
    for(const z of [7.526,.623])post(8.68,z,.197)
    post(5.927,13.496,.056);solid(8.546,6.45,.687,.687)
    for(const z of [-8.288,-10.118])solid(-8.473,z,1.126,1.266)
  },
  plan({area,walk,lawn,row}){
    area(5.389,19.675,27.241,12.341,0,asphalt)
    area(14.218,-1.748,12.231,38.263,0,asphalt)
    area(5.146,-33.414,23.029,37.58,0,asphalt)
    area(8.468,30.097,6.456,13.739,-.179,asphalt)
    area(27.953,18.729,19.292,7.225,-.042,asphalt)
    walk(-.371,13.924,15.657,1.523)
    walk(7.636,.534,2.158,26.844)
    walk(9.029,3.451,1.496,8.424)
    row(-.161,17.283,5,0,[])
    row(11.914,-1.243,10,turn,[1,6,8],2.919,3)
    row(7.887,-16.632,6,0,[3])
    row(-3.457,-35.576,8,turn,[0,3,4,7])
    row(6.684,-36.024,7,turn,[1,5])
    lawn(-.757,27.878,14.225,2.636)
  }
}


// On the outside edge of the side entrance’s covered walkway.
export const hometownPizzaEncounter=shift(pizza,9.4,3.461)

// The drugstore faces both highways, with a diagonal entrance between the
// two rows of shaded windows. The pharmacy lane is behind the main wall.
const walBrick=0xc97751,limestone=0xe5d7c0,walGreen=0x254734
const entryAngle=Math.atan2(5.68,5.96),entryX=16.151,entryZ=14.644
const pharmacyPosts=[-9.819,1.672]
function walName(c,w,h){
  const face='italic bold 1em Georgia'
  type(c,'Walgreens',.508*w,.541*h,.956*w,.752*h,'#783b31',face)
  type(c,'Walgreens',.497*w,.505*h,.957*w,.754*h,'#c12130',face)
}
function walWindows(m,width,n){
  m.box(0,.051,0,width,7.577,.181,limestone,stone)
  m.box(0,.013,.051,width,.691,.224,0xb6a488,concrete)
  m.box(0,7.431,.033,width+.122,.205,.282,putty)
  const span=width/n
  for(let i=0;i<n;i++){
    const x=(i+.5-n/2)*span
    m.box(x,.698,.095,span-.922,1.516,.064,walBrick,brick)
    panes(m,x,2.226,.137,span-.883,2.754,3,walGreen)
    m.box(x,4.963,.234,span-.617,.233,.365,walGreen)
    awning(m,x,3.863,.286,span-.771,1.259,1.085,walGreen,.136)
    for(const s of [-1,1])m.box(x+s*(span-.92)*.491,3.694,.841,.059,.072,1.345,walGreen)
    const lamp=x-span*.5
    m.box(lamp,2.623,.133,.295,.756,.193,black)
    m.box(lamp,2.706,.232,.219,.601,.102,0xf3ece0)
  }
  m.sign(0,6.513,.179,9.622,1.724,walName)
  for(const s of [-1,1])m.sign(s*(width-span)/2,5.641,.169,s<0?2.638:4.101,.693,
    {text:s<0?'PHOTO':'PHARMACY',ink:'#b9222e'})
}
function walPickup(m,b,near){
  m.place(shift(b,-4.073,-17.297,Math.PI))
  if(!near){
    panes(m,0,.938,.184,2.293,1.424,2,walGreen)
    m.box(0,.811,.217,2.536,.155,.805,ashStone)
    board(m,0,2.848,.167,3.986,.603,{text:'PHARMACY  PICKUP',paper:'#274337'},walGreen)
    m.box(0,3.287,3.114,12.665,.387,6.431,limestone,0,0,true)
    m.box(0,3.597,3.117,12.821,.212,6.553,walGreen,0,3)
    for(const x of [-5.746,5.746]){
      m.box(x,.011,4.318,.713,3.323,.761,limestone,stone)
      m.box(x,.035,4.318,.869,.956,.869,walBrick,brick)
    }
    m.box(0,.009,4.318,12.395,.167,.687,ashStone)
  }else{
    m.box(0,.148,4.318,1.377,1.761,.518,walGreen)
    m.box(0,.925,4.318,1.469,.765,.801,steel)
    m.box(0,1.083,4.727,1.052,.351,.056,black)
    m.box(0,1.849,4.318,.277,1.526,.311,white)
    for(const x of [-4.923,4.923])bollard(m,x,4.318,0xf4b534,.176)
    for(const x of [-3.153,2.317])m.box(x,3.213,1.899,1.222,.087,.388,white,0,0,true)
  }
  m.place(b)
}
const ashStone=0xbeb6a4
function walgreens(m,b,near){
  m.place(b)
  if(!near){
    flat(m,-.624,-2.731,39.522,29.069,7.092,walBrick,brick,0x92735b)
    flat(m,-3.605,14.628,33.555,5.707,7.094,walBrick,brick,0x92735b)
    courses(m,-14.638,.015,17.503,11.429,6.985,walBrick)
    m.box(-14.636,.012,17.518,11.595,.762,.116,ashStone,concrete)
    m.box(-14.616,5.161,17.511,11.552,.314,.116,putty)
    m.place(shift(b,2.087,17.527))
    walWindows(m,22.233,4)
    m.place(shift(b,19.164,.755,turn))
    walWindows(m,22.187,4)
    courses(m,14.511,.017,.013,6.838,7.019,walBrick)
    m.box(14.506,5.17,.062,6.834,.318,.171,putty)
    m.place(shift(b,-20.413,.109,-turn))
    courses(m,0,.028,.008,34.624,6.996,walBrick)
    m.box(0,5.137,.065,34.772,.363,.119,putty)
    backDoor(m,-9.042,.089)
    m.place(shift(b,-.61,-17.278,Math.PI))
    courses(m,0,.021,.012,39.531,7.053,walBrick)
    backDoor(m,-11.455,.084)
    // Fill the triangular roof behind the chamfered corner.
    m.place(b)
    m.face([13.059,7.225,17.548],[19.223,7.225,11.719],[13.018,7.225,11.674],null,3,ashStone)
    m.place(shift(b,entryX,entryZ,entryAngle))
    m.box(0,-.014,-.059,8.406,8.624,.337,limestone,stone)
    m.box(0,8.516,-.111,8.61,.253,.555,putty)
    m.box(0,3.311,.11,6.861,.483,2.669,walGreen,0,3,true)
    panes(m,0,.088,.187,6.191,3.131,6,iron)
    entrance(m,0,.092,.318,2.985,2.92,steel)
    m.sign(0,6.177,.156,6.852,1.625,walName)
    m.sign(0,4.696,.164,3.831,.628,{text:'PHARMACY',ink:'#a92835'})
    for(const x of [-3.717,3.717]){
      m.box(x,.012,.22,.706,8.515,.497,putty,stone)
      m.box(x,.021,.211,.877,1.154,.697,walBrick,brick)
    }
    m.place(b)
    fence(m,10.655,43.856,64.766,1.317,0x1f1e1c,4)
    m.place(shift(b,45.038,-.934,turn))
    fence(m,0,0,86.736,1.317,0x1f1e1c,4)
  }else{
    for(const x of [-11.741,3.133,12.216]){
      for(const z of [-7.226,6.115])vent(m,x,7.217,z,2.631,1.992,1.123)
    }
    bin(m,.638,18.308)
    carts(m,7.616,18.283,6,0xb52629)
    accessible(m,10.889,20.196)
    lantern(m,-1.496,40.237,9.882,true)
    lantern(m,38.761,13.174,9.819,true)
    m.place(shift(b,entryX,entryZ,entryAngle))
    for(const x of [-3.096,-1.976,1.976,3.096])bollard(m,x,2.319,0xaca38b)
  }
  walPickup(m,b,near)
}
const pharmacy={
  x:819.67,z:-213.66,angle:-2.60284,draw:walgreens,open:true,
  collide(solid,post){
    solid(-.624,-2.731,39.57,29.13)
    solid(-3.605,14.628,33.589,5.872)
    solid(entryX,entryZ,8.501,.541,entryAngle)
    for(const x of [-3.096,-1.976,1.976,3.096]){
      const u=shift({x:entryX,z:entryZ,angle:entryAngle},x,2.319)
      post(u.x,u.z,.106)
    }
    solid(.638,18.308,.683,.683);solid(8.028,18.283,2.469,.566)
    solid(10.655,43.856,64.866,.152)
    solid(45.038,-.934,.155,86.855)
    post(10.889,20.196,.072);post(-1.496,40.237,.291);post(38.761,13.174,.291)
    solid(-4.073,-21.615,12.399,.716)
    for(const x of pharmacyPosts)solid(x,-21.615,.893,.893)
  },
  plan({area,row,walk,tree}){
    area(-.227,28.988,66.999,21.761,0,asphalt)
    area(30.214,.135,21.898,55.35,0,asphalt)
    area(-2.987,-24.791,62.932,14.618,0,asphalt)
    area(-29.484,1.049,17.742,56.63,0,asphalt)
    area(-33.841,46.113,8.303,23.688,.077,asphalt)
    walk(-3.562,19.119,33.727,3.211)
    walk(20.925,-2.52,3.463,28.741)
    walk(17.396,15.961,9.033,3.96,entryAngle)
    row(-.013,23.508,7,0,[1,4],2.966,6)
    row(-.282,36.865,15,Math.PI,[0,5,9,13])
    row(25.347,-2.052,8,turn,[1,5],2.939,0)
    row(37.039,-.096,13,turn,[1,4,6,10])
    for(let i=0;i<6;i++)tree(-16.949+i*9.685,47.756,6.472+.721*(i%3))
    for(let i=0;i<6;i++)tree(48.047,-24.121+i*11.743,6.377+.489*(i%2))
  }
}

// FiveStar. The eight pump islands across the forecourt are already part of
// eastBrooke.js. This is the matching shop and the verge along Highway 44.
const cherry=0xb83732,biscuit=0xcaaf8f
function fiveName(c,w,h){
  c.fillStyle='#f8bc3b';c.fillRect(0,0,w,h)
  type(c,'★ ★ ★ ★ ★',w*.5,h*.203,w*.883,h*.213,'#953336')
  type(c,'FIVESTAR',w*.493,h*.649,w*.946,h*.508,'#ab3334','italic 900 1em Arial')
}
function fuel(c,w,h){
  c.fillStyle='#eff1e7';c.fillRect(0,0,w,h)
  for(const [color,offset,r] of [['#278547',0,.335],['#80ae3b',.151,.269],['#f8d538',.251,.172]]){
    c.fillStyle=color
    c.beginPath()
    for(let i=0;i<36;i++){
      const a=i*Math.PI/18+offset,R=w*r*(i%2?.648:1)
      c.lineTo(.5*w+R*Math.sin(a),.279*h+R*Math.cos(a))
    }
    c.fill()
  }
  c.fillStyle='#116447';c.fillRect(0,.551*h,w,.449*h)
  type(c,'UNLEADED',.5*w,.68*h,.879*w,.15*h,'#e4f0ab')
  type(c,'DIESEL',.5*w,.874*h,.857*w,.132*h)
}
const bpMarker={x:-20.087,z:29.707,angle:1.366}
function forecourtTable(m,x,z){
  const {rod}=sculpture(m,x,z)
  rod([0,.022,0],[0,.784,0],.065,.064,iron)
  rod([0,.768,0],[0,.835,0],.658,.657,iron,12)
  for(const [u,v] of [[.831,0],[-.831,0],[0,.831],[0,-.831]]){
    rod([0,.147,0],[u,.147,v],.045,.047,iron)
    rod([u,.023,v],[u,.478,v],.047,.042,iron)
    rod([u,.446,v],[u,.507,v],.241,.241,iron,8)
  }
}
function market(m,b,near){
  m.place(b)
  if(!near){
    flat(m,.986,-1.865,27.163,17.477,5.957,biscuit,brick,ashStone)
    courses(m,.198,.018,6.899,24.617,5.879,biscuit)
    // The counters at each end are turned 45 degrees towards the two
    // approaches. Brick cheeks project just above the steep red metal roof.
    for(const s of [-1,1]){
      m.place(shift(b,s*13.36,8.772,s*.7854))
      m.box(0,-.019,-2.361,4.914,4.489,4.811,biscuit,brick)
      courses(m,0,.016,.062,4.867,4.362,biscuit)
      awning(m,0,4.447,-4.711,4.958,4.788,2.556,cherry,.439)
      for(const side of [-1,1]){
        const x=side*2.438
        const a=[x,4.149,.088],p=[x,4.149,-4.731],q=[x,7.339,-4.731],r=[x,4.862,.088]
        if(side>0)m.face(a,p,q,r,brick,biscuit);else m.face(r,q,p,a,brick,biscuit)
        const {rod}=sculpture(m,0,0)
        rod([x,4.847,.091],[x,7.343,-4.731],.103,.103,cherry,4)
        m.box(x,4.038,.068,.145,.822,.156,cherry)
      }
      board(m,0,3.028,.163,2.592,1.188,fiveName,0x7f2724,.149)
    }
    m.place(b)
    for(const x of [-5.689,0,5.689]){
      panes(m,x,.075,6.994,5.372,3.003,4,black,1,85)
      m.box(x,2.477,7.062,5.414,.079,.071,black)
      panes(m,x,4.187,7.021,5.462,.847,5,black)
    }
    entrance(m,0,.073,7.132,2.369,2.876,black)
    awning(m,0,3.488,7.078,19.848,3.219,.665,cherry,.479)
    awning(m,0,5.516,6.946,21.034,.62,.527,cherry,.469)
    for(const s of [-1,1]){
      for(const x of [2.918,8.278])m.box(x*s,.043,9.449,.48,3.219,.479,putty)
      m.box(s*8.548,.046,9.528,.133,3.051,.139,cherry)
    }
    m.place(shift(b,14.584,-1.794,turn))
    courses(m,0,.021,0,17.318,5.886,biscuit)
    panes(m,-.011,.711,.079,10.181,2.715,7,black,1,85)
    awning(m,0,3.671,.008,13.482,1.174,.588,cherry,.366)
    m.place(shift(b,1.024,-10.639,Math.PI))
    courses(m,0,.069,0,26.941,5.802,biscuit)
    backDoor(m,-6.528,.021);backDoor(m,8.624,.021)
    for(const s of [-1,1]){
      m.place(shift(b,bpMarker.x,bpMarker.z,bpMarker.angle+(s<0?Math.PI:0)))
      if(s<0){
        m.box(0,.005,0,2.406,.955,.431,biscuit,brick)
        m.box(0,.948,0,2.279,2.97,.406,white,0,0,true)
        m.box(0,3.907,0,2.048,.101,.367,white)
      }
      m.sign(0,2.433,.215,2.248,2.886,fuel)
    }
    return
  }
  for(const x of [-7.601,-1.875,6.461])vent(m,x,6.075,-3.541,2.172,1.743,.882)
  for(const x of [-9.242,-3.984,3.985,9.243])bollard(m,x,10.393,iron)
  forecourtTable(m,-12.581,11.477)
  bin(m,11.151,11.124)
  m.box(-18.493,.031,6.874,3.453,1.353,1.896,0x353733)
  m.box(-18.493,1.362,6.874,3.633,.113,1.991,black)
  for(const s of [-1,1])m.box(-18.502+s*2.216,.043,6.644,.149,1.967,4.643,biscuit,63)
  m.box(-18.494,.096,4.371,4.484,1.913,.13,ashStone,63)
  lantern(m,-17.561,28.891,8.351)
  lantern(m,18.122,29.741,8.287)
  for(let i=0;i<7;i++)shrub(m,-26.433+i*1.469,27.221,.853,.588)
}
const fiveStar={
  x:888.14,z:-271.99,angle:-2.6398,draw:market,
  collide(solid,post){
    for(const x of [-9.242,-3.984,3.985,9.243])post(x,10.393,.107)
    for(const s of [-1,1])for(const x of [2.918,8.278])solid(s*x,9.449,.498,.492)
    post(-12.581,11.477,1.058)
    solid(11.151,11.124,.691,.691)
    solid(-18.491,6.618,4.594,4.693)
    post(-17.561,28.891,.283);post(18.122,29.741,.28)
    solid(bpMarker.x,bpMarker.z,2.409,.453,bpMarker.angle)
  },
  plan({area,row,walk,lawn}){
    area(.854,17.576,60.314,16.343,0,asphalt)
    area(20.147,-3.601,11.226,30.134,0,asphalt)
    area(-21.438,-2.363,17.593,27.626,0,asphalt)
    area(-10.797,32.647,7.366,15.766,.062,asphalt)
    area(36.196,5.943,27.619,46.557,0,asphalt)
    walk(-.457,9.136,23.244,4.363)
    walk(-12.585,11.422,4.971,2.764)
    walk(15.717,-1.57,2.294,16.494)
    row(.106,14.089,8,0,[1,2,6],2.936,4)
    row(18.243,-2.916,4,turn,[1,3])
    lawn(-21.524,29.319,12.549,5.11)
  }
}
export const oldMillShops=[plaza,pizza,pharmacy,fiveStar]
