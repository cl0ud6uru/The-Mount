// Three different drive-through layouts along the divided bypass. Local +Z
// faces the highway at Shadowmeade and Brookside, and Village Lane at Arby's.
import {turn,shift,white,black,iron,steel,brick,stone,flat,vent,courses,
  panes,entrance,board,shrub,bollard,lantern,pylon,fence} from './kit.js'
import {orderStation,pickup,clearance,direction} from './driveThrough.js'
import {type} from './lettering.js'
import {sculpture} from '../sissyPatio.js'
import {surface} from '../pavement.js'

const ash=0xa29e98,cream=0xf1ede8,slate=0x3b3839,aluminum=0xbab9b3,
  amber=0xf2bf42,pink=0xd44076,orange=0xf36e25,coffee=0x43352d
const asphalt=0x827f79,garden=0x523929

// Thin suspension rods, soffit lights and a folded metal front edge.
function suspended(m,x,y,z,w,d,tint,trim,legs=3){
  const {rod}=sculpture(m,x,z)
  m.box(x,y,z+d*.5,w,.119,d,tint,0,3,true)
  m.box(x,y-.073,z+d,w+.045,.241,.091,trim)
  for(let j=0;j<legs;j++){
    const u=w*((j+.5)/legs-.5)
    rod([u,y+.864,0],[u,y+.106,d*.905],.019,.019,steel,5)
    m.box(x+u,y-.037,z+d*.597,.169,.043,.217,0xfff3d6,0,0,true)
  }
}
function arrows(m,x,z,a,count=1){
  const c=Math.cos(a),s=Math.sin(a)
  const p=(u,v)=>[x+u*c+v*s,.014,z-u*s+v*c]
  for(let j=0;j<count;j++){
    const v=j*4.164
    m.face(p(-.111,v+.831),p(.111,v+.831),p(.111,v-.263),p(-.111,v-.263),0,white)
    m.face(p(-.508,v-.206),p(.508,v-.206),p(0,v-.94),null,0,white)
  }
}
function planting(m,x,z,w,d,n,r=.563){
  m.box(x,.006,z,w,.056,d,garden)
  for(let j=0;j<n;j++){
    const tx=x+w*((j+.5)/n-.5)
    shrub(m,tx,z+.083*Math.sin(j*4),r,.624+(j%3)*.141,.053)
  }
}

// 140 Shadowmeade Lane. The two letter sets sit at different levels.
function coffeeName(c,w,h){
  const label='DUNKIN'
  c.font='900 100px "Arial Black", Arial, sans-serif'
  c.textAlign='left';c.textBaseline='middle';c.lineJoin='round'
  c.save()
  c.translate(.04*w,.52*h)
  c.scale(.886*w/c.measureText(label).width,h*.0114)
  for(const [x,y,tint] of [[1,4,'#8e3324'],[0,0,'#ff6419']]){
    c.lineWidth=4;c.strokeStyle=tint;c.fillStyle=tint
    c.strokeText(label,x,y);c.fillText(label,x,y)
  }
  c.restore()
  c.fillStyle='#eb287a'
  c.beginPath();c.ellipse(w*.956,h*.226,w*.039,h*.171,0,0,Math.PI*2);c.fill()
  c.beginPath();c.moveTo(w*.916,h*.236);c.lineTo(w*.942,h*.456)
  c.lineTo(w*.978,h*.337);c.fill()
}
function doubleD(c,w,h){
  for(const [j,tint] of ['#ff641f','#e52776'].entries()){
    const x=w*(.266+j*.459)
    type(c,'D',x+w*.013,h*.551,w*.5,h*.981,'#752322')
    type(c,'D',x,h*.51,w*.5,h*.981,tint)
  }
}
function coffeeRoad(c,w,h){
  c.fillStyle='#faf9f2';c.fillRect(0,0,w,h)
  c.save();c.translate(w*.087,h*.141)
  coffeeName(c,w*.844,h*.384);c.restore()
  type(c,'DRIVE THRU',w*.497,h*.729,w*.877,h*.221,'#df2163')
}
function coffeeMenu(c,w,h){
  c.fillStyle='#fff8eb';c.fillRect(0,0,w,h)
  c.fillStyle='#ec6836';c.fillRect(0,0,w,h*.154)
  type(c,'COFFEE  &  DONUTS',w*.5,h*.078,w*.914,h*.079)
  for(let i=0;i<3;i++){
    const y=h*(.297+.281*i)
    c.fillStyle=['#deae69','#9c5434','#d27890'][i]
    c.beginPath();c.ellipse(w*.784,y,w*.121,h*.058,0,0,Math.PI*2)
    c.ellipse(w*.784,y,w*.041,h*.019,0,0,Math.PI*2,true);c.fill()
    c.fillStyle='#975233';c.fillRect(w*.095,y-h*.087,w*.143,h*.151)
    c.fillStyle='#dfa577';c.fillRect(w*.084,y-h*.087,w*.166,h*.023)
    for(let j=0;j<4;j++){
      c.fillStyle=j===0?'#d73164':'#a78a74'
      c.fillRect(w*.297,y+h*(j*.032-.063),w*(.324-.019*j),h*.015)
    }
  }
}
function coffeeStation(m,b){
  m.place(shift(b,-6.911,-16.144,-2.338))
  m.box(0,.021,0,3.227,.146,1.039,ash,66)
  for(const u of [-1.03,0,1.03]){
    m.box(u,.151,0,.116,1.116,.152,iron)
    board(m,u,1.629,.022,1.019,1.609,coffeeMenu,iron,.12)
  }
  m.box(0,2.422,.049,3.167,.11,.301,slate)
  m.box(.994,.161,.385,.302,1.259,.32,black)
  m.box(.994,1.158,.561,.226,.198,.036,steel,5)
  m.box(.994,1.405,.384,.35,.067,.35,orange)
  m.place(b)
}
const driveMarker=[11.843,29.443,-1.462]
function dunkin(m,b,near){
  m.place(b)
  if(!near){
    // Keep the kitchen roof cap behind the DD panel.
    flat(m,0,-.09,11.804,15.894,5.232,cream,0,slate)
    // The short DD section steps up to a slatted wood corner tower.
    flat(m,-3.272,6.418,5.354,3.388,6.272,cream,0,slate)
    flat(m,2.661,5.309,6.579,5.639,7.753,cream,0,slate)
    m.box(.006,.012,0,11.948,.313,16.292,0x75604e,brick)
    m.box(0,3.984,8.189,11.972,.363,.189,slate)
    for(const [x,y,z,w] of [[-3.261,4.394,8.118,5.354],[2.661,6.317,8.132,6.583]]){
      for(let j=0;j<3;j++)m.box(x,y+j*.627,z,w,.023,.026,0xc4bfb9)
    }
    m.sign(-4.036,5.299,8.162,2.381,1.346,doubleD)
    m.sign(2.634,7.025,8.166,4.596,.838,coffeeName)
    for(let j=0;j<11;j++)m.box(2.666,4.36+j*.176,8.166,6.537,.171,.078,[0xb08055,0xdaae79,0xe7c189,0xbc905d][j%4])
    for(const x of [-.61,5.91])m.box(x,4.347,8.168,.125,3.406,.155,slate)
    for(const [j,x,w,tint] of [[2,.63,2.353,pink],[2,3.83,4.005,cream],[5,1.69,4.37,cream],[8,.03,1.146,pink],[8,3.239,5.204,cream]])
      m.box(x,4.41+j*.176,8.217,w,.066,.036,tint)
    panes(m,1.882,.162,8.191,7.549,3.563,7,aluminum,1,83)
    m.box(1.883,.911,8.261,7.544,.053,.071,aluminum)
    suspended(m,.417,3.817,8.209,12.582,1.036,slate,orange,4)
    m.place(shift(b,5.966,0,turn))
    panes(m,-5.173,.172,.061,5.566,3.488,5,aluminum,1,83)
    m.box(-5.183,.911,.131,5.547,.055,.07,aluminum)
    entrance(m,-1.276,.101,.078,2.042,2.81,aluminum)
    panes(m,-1.276,2.922,.081,2.071,.728,2,aluminum)
    suspended(m,-4.017,3.812,.097,9.086,1.037,slate,orange,4)
    m.box(-5.377,4.299,.051,5.463,1.988,.089,0xc38e57,16)
    m.sign(-5.331,7.023,.106,4.083,.846,coffeeName)
    m.box(-.235,.081,.014,.118,4.07,.136,iron)
    m.place(shift(b,-5.951,0,-turn))
    pickup(m,2.422,.112,1.616,slate,coffee)
    m.box(2.425,2.694,.538,2.223,.089,.761,orange)
    m.sign(3.012,4.561,.111,4.239,.861,coffeeName)
    m.place(shift(b,0,-8.058,Math.PI))
    entrance(m,-2.031,.066,.076,1.382,2.409,steel,false)
    m.place(b)
    pylon(m,b,...driveMarker,2.521,1.177,.284,coffeeRoad,steel,.147,1.029)
    fence(m,20.435,31.917,19.074,1.139,0x322726)
    m.box(22.991,.003,-22.715,5.845,2.064,.309,coffee,63)
    m.box(25.788,.002,-20.629,.275,2.061,4.411,coffee,63)
    return
  }
  board(m,3.374,2.338,8.285,.778,1.06,{text:'DUNKIN’',sub:'COFFEE',paper:'#392921'},cream,.026)
  m.sign(4.642,2.271,8.279,.821,.524,{text:'MOBILE',sub:'PICK UP'})
  m.place(shift(b,5.966,0,turn))
  m.sign(-1.271,2.514,.218,.667,.283,{text:'140'})
  for(const j of [0,3,6,9])m.box(-5.329,4.389+j*.19,.112,5.421,.08,.035,j===6?pink:0xe5ca9d)
  m.place(b)
  // Low shrubs in a mulched island leave the walk from the side lot clear.
  planting(m,-.291,10.24,11.654,1.751,11,.644)
  planting(m,10.677,9.421,5.423,1.941,4,.698)
  shrub(m,-4.187,9.096,.482,1.85)
  m.place(shift(b,7.935,0,turn))
  for(const z of [-.62,2.498]){
    m.box(-z,.052,0,.059,1.886,.058,steel)
    board(m,-z,1.725,.055,.358,.538,{text:'P',sub:'ACCESSIBLE',paper:'#276a94'},white,.058)
  }
  m.place(b)
  for(const i of [0,1,2,4,6])m.box(8.433,.012,-13.092+i*3.118,.191,.105,1.847,ash,66,66)
  for(const x of [-3.141,1.221])vent(m,x,5.381,-2.316,1.819,1.472,.71)
  lantern(m,23.82,-16.703,7.442,true)
  clearance(m,b,-8.066,-21.613,Math.PI,orange)
  coffeeStation(m,b)
  // Single orange return bracket on the small white exit marker.
  m.place(shift(b,-5.614,9.427,.212))
  m.box(.716,.012,0,.154,1.454,.173,orange)
  m.box(0,1.377,0,1.59,.103,.177,orange)
  m.box(-.078,.772,0,1.433,.605,.145,white)
  m.sign(-.393,1.075,.083,.666,.359,doubleD)
  m.sign(.287,1.075,.083,.604,.272,{text:'EXIT',ink:'#b73d21'})
  m.place(b)
  arrows(m,16.725,1.213,0,2)
  arrows(m,-9.069,6.118,Math.PI)
  const {rod}=sculpture(m,10.269,29.348)
  rod([0,0,0],[0,.753,0],.102,.092,0xcc4226)
  rod([0,.703,0],[0,.844,0],.137,.048,0xe6532d)
  rod([-.208,.523,0],[.208,.523,0],.082,.082,0xd94726)
}
const shadowmeadeCoffee={
  x:249.19,z:-962.03,angle:-.83244,open:true,draw:dunkin,
  collide(solid,post){
    solid(0,0,11.932,16.266)
    solid(22.991,-22.715,5.845,.309)
    solid(25.788,-20.629,.275,4.411)
    solid(-6.911,-16.144,3.227,1.163,-2.338)
    solid(-5.614,9.427,1.59,.214,.212)
    solid(driveMarker[0],driveMarker[1],2.521,.414,driveMarker[2])
    solid(20.435,31.917,19.074,.155)
    for(const z of [-.62,2.498])post(7.935,z,.057)
    post(-6.394,1.365,.098);post(-6.394,3.476,.098)
    post(23.82,-16.703,.269);post(-8.066,-21.613,.097)
    post(10.269,29.348,.151)
  },
  plan({area,row,walk,lawn}){
    area(6.787,-3.132,34.029,39.381,0,asphalt)
    area(-8.797,-4.041,9.151,40.434,.028,asphalt)
    area(3.835,-24.386,27.684,11.402,0,asphalt)
    area(1.644,18.806,46.506,9.448,-.039,asphalt)
    area(-3.826,37.369,8.264,32.453,-.035,asphalt)
    area(25.893,-.135,12.095,33.289,0,asphalt)
    walk(6.986,-.521,1.852,24.551)
    walk(1.638,8.747,8.811,1.149)
    lawn(-.279,10.255,11.873,1.799)
    lawn(10.675,9.415,5.502,2.102)
    // Two standard bays at indices 1 and 2 are reserved for the marked
    // cruisers in policeSites.js. The blue access aisle is one bay farther on.
    row(10.641,-3.738,7,-turn,[6],3.118,3)
    row(23.474,-1.828,9,turn,[1,4,6],3.032)
    lawn(-4.224,-16.588,7.171,10.334)
  }
}


// 127 Brookside Court. This location has the older tilted blue-ring badge,
// a red drive-through corner and a second, narrower tower on the side door.
const tomato=0xd83936,buff=0xd6be9f,honey=0x9b7154,burgundy=0x943830
function kingBadge(c,w,h){
  c.save()
  c.translate(w*.5,h*.5)
  c.scale(w*.00499,h*.00499)
  c.rotate(-.229)
  c.fillStyle='#fff8e9'
  c.beginPath();c.arc(0,0,99,0,Math.PI*2);c.fill()
  c.fillStyle='#17418b'
  c.beginPath()
  c.arc(0,0,94,.174,Math.PI*1.792)
  c.bezierCurveTo(-121,-140,-127,78,-2,78)
  c.quadraticCurveTo(53,78,89,24);c.fill()
  c.fillStyle='#f8a436'
  c.beginPath();c.moveTo(-64,-35);c.bezierCurveTo(-54,-89,50,-91,64,-35)
  c.lineTo(-64,-35);c.fill()
  c.beginPath();c.moveTo(-63,40);c.bezierCurveTo(-47,79,48,79,63,40);c.fill()
  for(const [name,y,W,H] of [['BURGER',-16,138,30],['KING',19,143,36]]){
    type(c,name,0,y,W,H,'#a82322','italic 900 1em Arial')
    type(c,name,0,y-1.6,W,H,'#c72d26','italic 900 1em Arial')
  }
  c.restore()
}
function badge(m,x,y,z,d){
  sculpture(m,x,z).rod([0,y,0],[0,y,.175],d*.499,d*.5,white,24)
  m.sign(x,y,z+.185,d,d,kingBadge)
}
function kingTower(m,x,z,w){
  m.box(x,.007,z-.316,w,6.198,.631,honey)
  for(let i=0;i<23;i++)m.box(x,6.116-i*.265,z,w,.014,.025,0x7b573d)
  m.box(x,6.177,z-.236,w+.092,.095,.702,coffee)
  badge(m,x,4.917,z+.019,1.833)
}
function kingStone(m,x,z,w){
  courses(m,x,.019,z,w,.758,0xd9b997,stone,2.322)
  m.box(x,.745,z,w,.093,.153,0xc2a68a)
}
function kingFacade(m,x,z,w){
  m.box(x,5.016,z,w,.316,.117,tomato)
  for(const y of [1.831,2.991,4.151])m.box(x,y,z,w,.023,.036,0xba9e7b)
}
function kingLamp(m,x,z){
  m.box(x,2.538,z,.36,.179,.177,steel)
  m.box(x,2.483,z+.035,.247,.071,.162,cream)
}
const kingPole=[-11.862,24.683,1.442]
function kingRestaurant(m,b,near){
  m.place(b)
  if(!near){
    // The 1.8 m jog on the dining room follows the surveyed outline.
    flat(m,0,-3.231,12.8,18.218,5.356,buff,0,slate)
    flat(m,-.904,9.099,10.992,6.482,5.365,buff,0,slate)
    kingFacade(m,1.697,12.351,5.851)
    kingStone(m,1.614,12.382,6.054)
    // Project the wood cladding past the flat roof's metal drip edge.
    kingTower(m,-4.128,12.468,4.581)
    m.box(-4.137,.006,12.451,4.581,3.071,.103,tomato)
    for(const y of [.796,1.544,2.292])m.box(-5.856,y,12.507,1.124,.018,.024,burgundy)
    panes(m,-4.657,.831,12.578,1.36,1.98,1,burgundy)
    panes(m,-2.612,.033,12.577,2.621,2.774,2,burgundy)
    m.box(-2.617,2.278,12.642,2.617,.052,.062,burgundy)
    panes(m,1.665,.838,12.441,4.249,1.982,4,iron)
    suspended(m,-1.226,3.149,12.475,10.842,.911,aluminum,aluminum,5)
    m.place(shift(b,6.411,0,turn))
    kingFacade(m,3.087,.008,18.442)
    kingStone(m,6.081,.029,12.576)
    kingTower(m,-4.447,.211,3.137)
    courses(m,-.791,.807,.023,4.151,2.818,0xcfaa82,stone)
    entrance(m,-4.422,.057,.278,2.598,2.817,iron)
    panes(m,-1.86,.839,.118,1.914,1.926,2,iron)
    suspended(m,-2.649,3.142,.207,7.488,1.122,aluminum,aluminum,4)
    board(m,-.82,3.286,1.334,3.753,.483,{text:'BURGER KING',ink:'#575552',paper:'#eae9e3'},aluminum,.152)
    m.place(shift(b,4.628,0,turn))
    kingFacade(m,-9.167,.01,6.312)
    kingStone(m,-9.178,.036,6.336)
    panes(m,-10.649,.824,.113,2.373,1.979,2,iron)
    panes(m,-7.45,.827,.113,2.132,1.972,2,iron)
    suspended(m,-9.434,3.161,.096,5.837,1.083,aluminum,aluminum,3)
    m.place(shift(b,-6.416,0,-turn))
    kingFacade(m,-.153,.021,24.348)
    m.box(10.279,.014,.069,4.309,3.05,.124,tomato)
    panes(m,10.212,.78,.181,2.563,2.028,2,burgundy)
    pickup(m,-5.667,.092,1.757,slate,burgundy)
    pickup(m,4.124,.092,1.757,slate,burgundy)
    m.place(shift(b,0,-12.342,Math.PI))
    entrance(m,1.107,.038,.064,1.161,2.281,iron,false)
    m.place(b)
    // A brick enclosure and timber gates screen the waste bins.
    m.box(4.103,.006,-16.752,4.625,2.332,3.61,0xbb8e6e,brick,3)
    m.box(6.439,.036,-16.749,.123,2.318,3.057,coffee,16)
    m.box(4.097,2.313,-16.751,4.704,.092,3.711,white)
    const [x,z,a]=kingPole
    sculpture(m,x,z).rod([0,0,0],[0,5.354,0],.171,.142,iron,10)
    for(const angle of [a,a+Math.PI]){
      m.place(shift(b,x,z,angle))
      badge(m,0,6.361,0,2.931)
    }
    m.place(b)
    fence(m,1.341,27.848,51.88,1.203,0x2e2825)
    return
  }
  m.place(shift(b,6.411,0,turn))
  kingLamp(m,4.37,.102);kingLamp(m,9.751,.102)
  m.sign(-4.425,2.58,.441,.58,.221,{text:'127'})
  m.place(b)
  for(const x of [-2.348,2.431])vent(m,x,5.517,-5.22,1.964,1.836,.673)
  for(const z of [2.613,6.5])bollard(m,8.176,z,amber)
  // Leave the blue access aisle and the route to the side doors clear.
  for(let i=0;i<8;i++)if(i!==4)m.box(9.78,.012,-.167+(i-3.5)*3.023,.189,.107,1.762,ash,66,66)
  planting(m,-.692,14.574,10.699,1.05,8,.633)
  planting(m,12.546,14.256,6.335,2.518,5,.673)
  planting(m,28.904,11.621,8.423,2.731,6,.722)
  lantern(m,5.395,14.764,8.294)
  lantern(m,29.267,10.632,7.684,true)
  lantern(m,29.274,-19.56,7.717,true)
  orderStation(m,b,-5.713,-19.211,-2.361,tomato)
  clearance(m,b,-7.618,-25.393,Math.PI,amber)
  direction(m,b,-4.019,-25.234,Math.PI,'BURGER KING','#ac2922')
  arrows(m,-9.552,-1.057,Math.PI)
  arrows(m,-2.617,19.726,-turn,2)
}
const brooksideKing={
  x:441.44,z:-743.61,angle:-.88537,open:true,draw:kingRestaurant,
  collide(solid,post){
    solid(0,-3.231,12.8,18.218)
    solid(-.904,9.116,10.992,6.562)
    solid(6.411,4.447,.427,3.137)
    solid(4.103,-16.752,4.672,3.622)
    solid(-5.713,-19.211,2.42,1.461,-2.361)
    solid(-4.019,-25.234,1.59,.218)
    solid(1.341,27.848,51.882,.156)
    for(const z of [-5.667,4.124])for(const s of [-1,1])post(-6.848,z+s*1.119,.103)
    for(const z of [2.613,6.5])post(8.176,z,.101)
    post(-7.618,-25.393,.103)
    post(kingPole[0],kingPole[1],.189)
    post(5.395,14.764,.267)
    post(29.267,10.632,.267);post(29.274,-19.56,.267)
  },
  plan({area,row,walk,lawn,tree}){
    area(14.269,.321,43.872,47.521,0,asphalt)
    area(-8.977,-7.773,9.88,61.806,.003,asphalt)
    area(9.415,-28.642,32.369,13.28,.045,asphalt)
    area(1.728,-35.96,20.417,7.619,0,asphalt)
    area(28.926,-5.317,25.198,31.17,0,asphalt)
    area(28.585,-20.924,15.936,12.684,.012,asphalt)
    area(28.773,-31.17,8.738,15.648,0,asphalt)
    walk(7.91,-3.369,2.88,18.971)
    walk(6.956,9.134,4.688,6.476)
    walk(-.322,13.273,12.823,1.62)
    row(12.291,-.167,8,-turn,[1,6],3.023,4)
    row(28.631,-4.184,9,turn,[0,2,5,8],3.001)
    lawn(12.546,14.256,6.565,2.85)
    lawn(28.903,11.62,8.522,3.11)
    lawn(-3.71,-20.792,6.135,10.312)
    tree(2.38,32.36,5.17)
  }
}


// 360 Village Lane. The white kitchen on the left shares a continuous red
// band with the dining room, which turns 45 degrees at the bypass corner.
const roastRed=0xc62836,oak=0x7f614e,vanilla=0xf9f7f1
function roastName(c,w,h){
  type(c,'Arby’s',w*.514,h*.559,w*.923,h*.881,'#922026','900 1em Georgia')
  type(c,'Arby’s',w*.494,h*.483,w*.923,h*.881,'#ffffff','900 1em Georgia')
}
function roastHat(c,w,h){
  c.save()
  c.scale(w/200,h/200)
  c.lineWidth=10;c.lineJoin='round';c.fillStyle='#fffaf1';c.strokeStyle='#d21f32'
  c.beginPath()
  c.moveTo(62,108)
  c.bezierCurveTo(46,79,43,8,68,8)
  c.bezierCurveTo(78,7,96,26,100,27)
  c.bezierCurveTo(110,22,123,8,135,8)
  c.bezierCurveTo(158,8,151,77,138,108)
  c.bezierCurveTo(180,104,194,132,194,151)
  c.bezierCurveTo(193,171,164,192,100,192)
  c.bezierCurveTo(39,192,6,171,6,151)
  c.bezierCurveTo(6,126,28,104,62,108)
  c.fill();c.stroke()
  type(c,'Arby’s',100,144,153,46,'#d21f32','900 1em Georgia')
  c.restore()
}
function marquee(c,w,h){
  c.fillStyle='#fcfbf6';c.fillRect(0,0,w,h)
  c.fillStyle='#d1cdc6'
  for(let j=1;j<10;j++)c.fillRect(0,h*.1*j,w,.011*h)
  type(c,'ROAST  BEEF',.5*w,.34*h,.851*w,.201*h,'#2e2928')
  type(c,'CURLY  FRIES',.5*w,.641*h,.834*w,.201*h,'#2e2928')
}
function roastMeal(c,w,h){
  c.fillStyle='#312821';c.fillRect(0,0,w,h)
  type(c,'ROAST  BEEF',.5*w,.173*h,w*.912,.147*h)
  for(let i=0;i<7;i++){
    const x=w*(.5+.019*Math.sin(i*4.36)),y=h*(.663-.045*i)
    c.fillStyle=['#d88639','#9b3f2e','#d06039','#873924','#ed9f4b','#994a3d','#ffb24e'][i]
    c.beginPath()
    c.ellipse(x,y,w*(i===6?.346:.368),h*(i===6?.122:.066),0,0,Math.PI*2);c.fill()
  }
  c.fillStyle='#be2636';c.fillRect(0,.831*h,w,.169*h)
  type(c,'Arby’s',w*.5,h*.909,w*.712,h*.114,'#ffffff','900 1em Georgia')
}
const roastPole=[31.681,20.876,.023],bevel=[12.676,5.338,turn*.5]
function roastPylon(m,b){
  const [x,z,a]=roastPole
  m.place(b)
  const {rod}=sculpture(m,x,z)
  rod([0,0,0],[0,8.756,0],.247,.229,iron,12)
  rod([0,.129,0],[0,.339,0],.343,.313,steel,12)
  for(const angle of [a,Math.PI+a]){
    m.place(shift(b,x,z,angle))
    board(m,0,5.557,.273,3.601,1.813,marquee,iron,.216)
    // A shallow, rounded bottom cabinet carries the hat-shaped upper sign.
    sculpture(m,0,0).round(0,9.579,.142,1.788,.846,.188,roastRed,16,6)
    m.sign(0,10.467,.345,3.837,3.771,roastHat)
  }
  m.place(b)
}
function roastWood(m,x,z,w,y,h){
  m.box(x,y,z-.077,w,h,.199,oak)
  const n=Math.round(h/.228)
  for(let j=1;j<n;j++)m.box(x,y+j*h/n,z+.025,w,.015,.025,0x594636)
  m.box(x,y+h-.026,z-.102,w+.092,.083,.293,0x584536)
}
function roastWindow(m,x,z,w,n){
  panes(m,x,.072,z,w,2.499,n,roastRed)
  m.box(x,.789,z+.073,w,.063,.055,roastRed)
}
function roastBand(m,x,z,w,overhang=.193){
  m.box(x,2.945,z+overhang*.5,w,.568,overhang,roastRed,0,0,true)
  m.box(x,3.432,z+overhang,w+.038,.111,.123,0xdd3541)
}
// The two driveway markers are legible from both Village Lane and the bypass.
function roastDirection(m,b,x,z,a,label){
  m.place(shift(b,x,z,a))
  for(const u of [-.611,.611])m.box(u,.02,0,.088,.614,.089,iron)
  m.box(0,.55,0,1.59,.827,.158,roastRed,0,0,true)
  for(const angle of [a,a+Math.PI]){
    m.place(shift(b,x,z,angle))
    m.sign(-.417,.963,.089,.608,.603,roastHat)
    m.sign(.318,.963,.089,.837,.337,{text:label})
  }
  m.place(b)
}
function roastRestaurant(m,b,near){
  m.place(b)
  if(!near){
    // Build the chamfer as two wings and an inset rotated wall, with the
    // top triangle closing the roof behind it.
    flat(m,-1.29,0,25.35,13.23,5.291,vanilla,0,vanilla)
    flat(m,12.621,-1.292,2.677,10.646,5.287,vanilla,0,vanilla)
    m.face([11.26,5.405,6.743],[14.072,5.405,3.933],[11.26,5.405,3.933],null,3,0xb7b3af)
    m.box(-1.336,.011,6.665,3.559,5.882,.628,oak)
    roastWood(m,-1.336,6.995,3.569,.049,5.861)
    entrance(m,-1.344,.077,7.093,2.147,2.586,roastRed)
    roastBand(m,-1.334,6.957,2.537,1.242)
    m.sign(-1.339,3.197,8.213,.723,.327,{text:'360'})
    roastBand(m,-8.551,6.618,10.918)
    roastBand(m,5.996,6.606,11.107,.864)
    for(const [x,w,n] of [[1.359,1.772,2],[5.688,2.37,3],[9.347,3.135,3]])
      roastWindow(m,x,6.687,w,n)
    for(const [x,w] of [[2.679,.876],[4.146,.722],[7.352,.929],[11.148,.524]]){
      m.box(x,.027,6.889,w,2.964,.718,vanilla)
      roastWood(m,x,7.251,w+.026,.036,.718)
    }
    m.place(shift(b,...bevel))
    m.box(0,.006,-.122,3.68,5.441,.306,vanilla)
    roastWindow(m,0,.099,2.873,3)
    roastWood(m,0,.187,3.729,3.499,1.949)
    roastBand(m,0,.067,4.406,.794)
    m.sign(0,3.224,.934,1.816,.511,roastName)
    m.place(shift(b,13.969,0,turn))
    roastBand(m,1.357,.016,11.021,.859)
    roastWindow(m,-1.261,.077,4.749,4)
    roastWood(m,4.094,.078,5.242,.032,.772)
    m.place(shift(b,0,-6.624,Math.PI))
    roastBand(m,0,.023,27.943,.158)
    pickup(m,6.355,.122,1.919,roastRed,roastRed)
    m.place(shift(b,-13.969,0,-turn))
    entrance(m,-2.553,.045,.084,1.141,2.283,steel,false)
    roastBand(m,0,.016,13.303)
    m.place(shift(b,34.687,-1.025,turn))
    fence(m,0,0,38.262,1.234,0x2b2623)
    roastPylon(m,b)
    return
  }
  m.sign(10.373,1.688,6.769,.804,1.151,roastMeal)
  m.sign(5.634,1.632,6.768,.751,1.014,{text:'Arby’s',sub:'CURLY FRIES',paper:'#8c222b'})
  m.place(shift(b,...bevel))
  m.sign(.965,1.659,.176,.843,1.218,roastMeal)
  m.place(shift(b,13.969,0,turn))
  m.sign(-2.997,1.669,.152,.957,1.227,roastMeal)
  m.place(b)
  for(const x of [-11.726,-6.207]){
    kingLamp(m,x,6.689)
    m.box(x,2.567,6.772,.14,.127,.083,vanilla)
  }
  for(const x of [-8.321,1.47,7.32])vent(m,x,5.447,-.251,2.111,1.937,.769)
  // Three bent hoops on a common rail at the bicycle stand.
  const {rod}=sculpture(m,3.452,7.591)
  for(const u of [-.192,0,.192]){
    for(const v of [-.341,.341])rod([u,.031,v],[u,.944,v],.025,.025,roastRed,6)
    rod([u,.946,-.357],[u,.946,.357],.026,.026,roastRed,6)
  }
  m.box(3.455,.021,7.591,.615,.044,.836,steel)
  planting(m,-8.749,7.342,10.329,1.026,4,.468)
  planting(m,26.559,22.482,11.762,1.423,7,.611)
  roastDirection(m,b,22.148,24.205,-.682,'Enter')
  roastDirection(m,b,10.687,25.836,.692,'Exit')
  clearance(m,b,16.803,-5.139,.051,roastRed)
  orderStation(m,b,11.126,-7.616,2.202,roastRed)
  lantern(m,29.57,-14.733,7.621)
  lantern(m,-21.146,23.646,7.476,true)
  arrows(m,18.491,5.883,.257)
  arrows(m,3.735,-10.351,turn,2)
  arrows(m,-18.646,-7.413,Math.PI-.593)
}
const villageRoast={
  x:-106.75,z:-1202.49,angle:.528,open:true,draw:roastRestaurant,
  collide(solid,post){
    solid(-1.29,0,25.35,13.23)
    solid(12.621,-1.292,2.677,10.646)
    solid(11.889,4.551,3.687,2.282,bevel[2])
    solid(-1.336,6.822,3.571,.446)
    for(const [x,w] of [[2.679,.876],[4.146,.722],[7.352,.929],[11.148,.524]])solid(x,6.889,w,.718)
    solid(3.455,7.591,.581,.836)
    solid(34.687,-1.025,.16,38.262)
    solid(22.148,24.205,1.59,.211,-.682)
    solid(10.687,25.836,1.59,.211,.692)
    solid(11.126,-7.616,2.42,1.464,2.202)
    for(const s of [-1,1])post(-6.355+s*1.201,-7.086,.113)
    post(16.803,-5.139,.105)
    post(roastPole[0],roastPole[1],.336)
    post(29.57,-14.733,.269);post(-21.146,23.646,.269)
  },
  plan({area,row,walk,lawn,tree}){
    // The game already has surveyed bays along Village Lane and west of
    // the exit. Lay the pavement under their existing lines.
    area(-4.025,2.352,70.693,44.739,0,asphalt,surface.old,-.019)
    area(-11.739,25.752,33.496,6.734,0,asphalt,surface.old,-.019)
    area(-29.665,27.644,8.582,16.684,-.059,asphalt,surface.old,-.019)
    area(17.389,27.328,8.713,17.456,.065,asphalt,surface.old,-.019)
    walk(-.627,7.888,27.357,2.496)
    walk(14.662,.843,1.408,9.097)
    walk(13.251,6.135,4.167,2.414,bevel[2])
    row(3.127,19.313,6,0,[2,5],3.011,1)
    row(28.346,-.686,8,turn,[0,2,6],3.051)
    lawn(27.553,23.271,12.653,4.631)
    lawn(9.086,25.023,6.799,3.739)
    tree(6.747,25.864,5.267,1)
    tree(8.688,25.37,5.953,1)
    tree(35.927,1.493,6.478)
  }
}
export const bypassRestaurants=[shadowmeadeCoffee,brooksideKing,villageRoast]
