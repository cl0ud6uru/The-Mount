import {turn,white,iron,steel,brick,metal,black,shift,courses,panes,entrance,
  board,pylon,bollard,awning,shrub,vent,gable} from './kit.js'
import {type} from './lettering.js'
import {sculpture} from '../sissyPatio.js'
import {surface} from '../pavement.js'

const coffee=0x453b36,yellow=0xf1b823,aluminum=0xb8b4ac
// The two Bardstown storefronts use split yellow faces in a silver housing.
function cabinet(c,w,h){
  c.fillStyle='#ada99d';c.fillRect(0,0,w,h)
  c.fillStyle='#ffc321';c.beginPath()
  c.roundRect(.019*w,.092*h,.962*w,.816*h,.082*h);c.fill()
  type(c,'DOLLAR GENERAL',w*.5,h*.5,w*.856,h*.592,'#231a14')
  c.fillStyle='#5e49186b';c.fillRect(w*.5,.073*h,1,.854*h)
}
function poleSign(c,w,h){
  c.fillStyle='#fac329';c.fillRect(0,0,w,h)
  for(const [i,t] of ['DOLLAR','GENERAL'].entries())type(c,t,w*.5,h*(.294+.441*i),w*.925,h*.431,'#211615')
}
function raisedLetters(c,w,h){
  type(c,'DOLLAR GENERAL',w*.5,h*.57,w*.97,h*.81,'#4a281c')
  type(c,'DOLLAR GENERAL',w*.49,h*.466,w*.97,h*.81,'#ffdc5c')
}

// A row of nested wire shopping carts. The wheels are grouped in pairs and
// each basket slides into the previous one, leaving the handles exposed.
export function carts(m,x,z,n,color=yellow){
  for(let i=0;i<n;i++){
    const u=x+i*.309
    for(const side of [-1,1]){
      const v=z+.252*side
      m.box(u,.114,v,.396,.048,.052,steel)
      m.box(u,.174,v,.038,.809,.035,steel)
      m.box(u,.036,v,.132,.114,.056,black)
      m.box(u-.088,.443,v,.327,.349,.025,color)
      m.box(u-.088,.79,v,.326,.037,.04,black)
      m.box(u-.126,.52,v+.024*side,.02,.289,.02,coffee)
    }
    m.box(u,.952,z,.057,.067,.563,color)
  }
  m.box(x-.49,.443,z,.43,.349,.516,color)
  m.box(x-.49,.787,z,.43,.039,.531,black)
  m.box(x+.309*(n-1),.451,z,.046,.327,.506,steel)
}
function iceChest(m,x,z){
  m.box(x,.024,z-.037,1.93,1.39,.826,white)
  for(const s of [-1,1]){
    m.box(x+s*.451,.653,z+.397,.854,.681,.043,aluminum)
    m.box(x+s*.451,.68,z+.421,.796,.627,.024,0xe3e3df)
    m.box(x+s*.092,.733,z+.446,.056,.249,.035,steel)
  }
  m.sign(x,.346,z+.39,1.082,.481,{text:'ICE',paper:'#2276b2',border:'#e4f2fc'})
}
function propaneCase(m,x,z){
  m.box(x,.023,z-.036,1.24,1.82,.848,white)
  for(const s of [-1,1])m.box(x+s*.285,.119,z+.418,.518,1.566,.079,0xb6bcb8,5)
  m.box(x,.872,z+.437,1.162,.058,.054,white)
  m.sign(x,1.225,z+.474,.92,.471,{text:'PROPANE',sub:'EXCHANGE',paper:'#2c5986'})
}
function glazing(m,x,z,w){
  panes(m,x,.055,z+.072,w,2.769,Math.round(w/1.17),iron,1,85)
  m.box(x,2.091,z+.133,w,.072,.075,aluminum)
  entrance(m,x,.053,z+.165,2.438,2.766,aluminum)
  m.box(x,2.812,z+.099,w+.19,.127,.322,coffee)
}
function wallLights(m,u,z,y){
  for(const x of [-u,u]){
    m.box(x,y,z,.398,.279,.203,iron)
    m.box(x,y+.008,z+.08,.328,.155,.101,0xffebbe,0,0,true)
  }
}
function ribs(m,w,y,h,z){
  const count=Math.round(w/.34)
  for(let i=0;i<count;i++)m.box((i+.5-count/2)*w/count,y,z,.036,h,.052,0x362e2b)
}
// The sign stands on the parking side of the Bardstown entrance.
const northPole=[15.48,36.35],northUnits=[1.214,4.827,8.316,11.836]
// Behind the tall sign fascia a single metal roof falls toward the four
// ground-mounted units. The stock cages and service door face Appollo.
function northShell(m){
  const roof=z=>4.808+.042*z
  const back=-11.932,front=11.826,side=21.279
  const skin=0xeadfc9,cap=0xd6cbbd
  m.box(0,-.051,0,42.36,4.248,23.58,skin,metal)
  for(let i=0;i<12;i++){
    const a=-side+i*side/6,c=a+side/6
    m.face([a,roof(front),front],[c,roof(front),front],[c,roof(back),back],[a,roof(back),back],
      metal,i%3===1?0xd9d9d8:0xd4d5d4)
    const l=-21.18+i*3.53,r=l+3.53
    m.face([r,-.028,-11.802],[l,-.028,-11.802],[l,4.254,-11.802],[r,4.254,-11.802],metal,skin)
  }
  for(const s of [-1,1]){
    const x=s*21.204
    for(let i=0;i<6;i++){
      const a=11.79*s*(1-i/3),c=a-3.93*s
      m.face([x,-.026,a],[x,-.026,c],[x,roof(c)-.063,c],[x,roof(a)-.063,a],metal,skin)
      const u=side*s
      m.face([u,roof(a)-.167,a],[u,roof(c)-.167,c],[u,roof(c),c],[u,roof(a),a],0,cap)
      m.face([u,roof(a)-.167,a],[x,roof(a)-.167,a],
        [x,roof(c)-.167,c],[u,roof(c)-.167,c],0,cap)
    }
  }
  m.box(0,4.112,-11.882,42.595,.202,.163,cap)
  m.box(0,5.234,11.708,42.351,.576,.131,coffee)
}
function north(m,b,near){
  m.place(b)
  if(!near){
    northShell(m)
    courses(m,0,0,11.802,42.34,3.041,0xecd8b7,brick)
    m.box(0,3.037,11.838,42.393,2.767,.199,0x60524a,63)
    m.box(0,5.743,11.852,42.49,.135,.322,0x352c28)
    glazing(m,1.737,11.801,6.248)
    awning(m,1.738,3.105,11.906,10.367,1.511,.886,0x766256)
    board(m,1.733,4.842,12.033,9.854,1.302,cabinet,aluminum,.251)
    pylon(m,b,...northPole,-turn,4.823,1.984,5.441,poleSign,coffee,.289)
    // The split block stops at the corner. The Apollo side is pale sheet metal.
    m.place(shift(b,-21.18,0,-turn))
    m.box(-9.47,.016,.078,2.195,2.538,.097,0xb9ae9e)
    for(const s of [-1,1])m.box(-9.47+s*.518,.022,.13,1.012,2.452,.067,white)
    m.place(b)
    return
  }
  ribs(m,42.18,3.096,2.654,11.941)
  m.place(shift(b,1.737,0))
  wallLights(m,11.147,12.01,5.076)
  m.place(b)
  for(const x of [-20.02,1.737,20.02]){
    m.box(x,5.873,11.867,.798,.052,.062,iron)
    for(const s of [-1,1]){
      m.box(x+s*.382,5.897,11.867,.055,.248,.062,iron)
      m.box(x+s*.382,6.122,11.906,.246,.105,.217,iron)
      m.box(x+s*.382,6.116,12.019,.208,.067,.027,0xffebbe)
    }
    m.box(x,5.846,11.867,.084,.083,.081,iron)
  }
  for(const x of [-1.393,4.867]){
    m.box(x,.03,13.435,.049,2.231,.049,steel)
    board(m,x,2.093,13.47,.34,.466,{text:'P',sub:'ACCESS',paper:'#14679f',border:'#fff'},white,.063)
  }
  for(const x of [.769,2.705,4.867])bollard(m,x,13.435,0x234b75)
  carts(m,-6.385,12.603,7)
  iceChest(m,-8.13,12.55)
  // Downpipes return to the block wall behind the accessible parking signs.
  for(const x of [-2.479,5.952]){
    m.box(x,.044,11.906,.111,2.907,.153,coffee)
    m.box(x,2.887,12.632,.112,.097,1.531,coffee)
  }
  // Propane exchange to the right of the doors, behind two yellow guards.
  propaneCase(m,8.13,12.387)
  for(const x of [7.57,8.69])bollard(m,x,13.44)
  m.box(-2.979,.826,11.897,.286,.764,.19,white)
  m.box(-2.979,.882,12.002,.202,.653,.046,0xa83225)
  for(const z of [-8.93,.178]){
    const y=4.335+.042*z
    m.box(-21.289,y,z,.193,.205,.344,iron)
    m.box(-21.363,y-.01,z,.078,.112,.288,0xffebbe)
  }
  // The metal roof carries a dish. Four condensers sit against the rear wall.
  m.box(-18.109,5.051,6.338,.092,.927,.092,steel)
  sculpture(m,-18.109,6.338).rod([0,5.847,0],[0,6.022,.112],.173,.581,aluminum,10)
  for(const x of northUnits){
    vent(m,x,.031,-13.298,1.91,1.687,1.324)
    m.box(x,1.192,-12.168,1.096,2.105,.849,aluminum,metal)
  }
  // Rolling stock cages along the side visible from Apollo.
  for(let i=0;i<5;i++){
    const z=.884+i*1.252
    m.box(-21.757,.136,z,.967,1.149,1.056,i%2?0x716961:0x5a6c72,5)
    for(const a of [-.49,.49])m.box(-22.254,.11,z+a,.056,1.863,.063,steel)
    m.box(-22.254,1.951,z,.061,.055,1.067,steel)
  }
}
function south(m,b,near){
  m.place(b)
  if(!near){
    const siding=0x635951
    m.box(0,-.055,0,18.63,3.984,36.33,0x734c41,63)
    m.box(0,-.03,18.152,18.649,3.997,.19,siding)
    m.box(-8.923,.01,18.239,.772,3.889,.055,0x844942)
    gable(m,0,0,18.872,36.839,3.892,1.516,0x8e8681,siding,iron,0,metal)
    // Four display panes either side of the narrower pair of entrance doors.
    for(const s of [-1,1]){
      const x=.163+s*3.56
      panes(m,x,.055,18.295,5.12,2.46,4,aluminum,1,85)
      m.box(x,.629,18.366,5.12,.058,.044,aluminum)
    }
    entrance(m,.163,.055,18.295,2,2.46,aluminum)
    awning(m,.162,2.732,18.24,13.659,1.177,.126,coffee,.151)
    board(m,.174,3.877,18.356,9.391,1.175,cabinet,aluminum,.237)
    // Tall cream privacy panels separate the parking apron from the house.
    m.box(15.748,.01,26.07,.132,1.764,49.05,0xe1d9bb,63)
    return
  }
  // Standing seams continue to the rakes, past the window heads.
  for(let i=-29;i<=29;i++){
    const x=i*.315,y=Math.abs(x-.163)<6.12?2.468:.012
    m.box(x,y,18.267,.042,5.408-Math.abs(x)*.161-y,.069,coffee)
  }
  // Small dish just above the left rake.
  m.box(-4.8,4.621,17.622,.076,.624,.084,steel)
  const rim=t=>[-4.8+.512*Math.cos(t),5.231+.47*Math.sin(t),17.84-.16*Math.sin(t)]
  for(let i=0;i<16;i++){
    const a=rim(i*Math.PI/8),d=rim((i+1)*Math.PI/8),hub=[-4.8,5.231,17.622]
    m.face(hub,a,d,null,0,i%2?0xb7b2a1:0xa9a596)
    m.face(hub,d,a,null,0,steel)
  }
  wallLights(m,7.872,18.268,3.372)
  m.box(-5.18,1.189,18.363,.762,.685,.019,0xa13327)
  m.box(1.667,1.617,18.363,.563,.675,.019,aluminum)
  m.box(1.667,1.668,18.377,.457,.563,.019,black)
  for(const [x,tint] of [[-.44,white],[.47,yellow]])m.box(x,1.171,18.363,.26,.297,.019,tint)
  iceChest(m,-5.26,18.93)
  propaneCase(m,7.85,18.88)
  for(const x of [7.18,8.52])bollard(m,x,19.49)
  for(const x of [-7.44,-6.79]){
    m.box(x,.03,18.76,.58,.732,.55,black)
    m.box(x,.752,18.76,.625,.086,.597,iron)
  }
  // Stock racks against the glazing. The cart handles face the doors.
  for(const [x,n] of [[-2.93,4],[4.93,6]]){
    m.box(x,.023,18.765,.46*n,1.128,.514,black)
    for(let j=0;j<2;j++)for(let i=0;i<n;i++)
      m.box(x+(i+.5-n/2)*.46,.163+j*.52,18.833,.42,.448+.06*(i%2),.54,
        [0x693b37,0x3e464d,0x9d815b][(i+2*j)%3])
  }
  m.place(shift(b,6.34,19.42,Math.PI))
  carts(m,0,0,7)
  m.place(b)
  for(let i=0;i<=20;i++)m.box(15.763,.05,1.564+i*2.451,.172,1.898,.181,white)
}
function millLight(m,x,z){
  m.box(x,4.524,z,.172,.183,.119,iron)
  sculpture(m,x,z).rod([0,4.61,0],[0,5.24,.762],.034,.034,iron,5)
  m.box(x,5.209,z+.884,.427,.114,.487,iron)
  m.box(x,5.19,z+.884,.34,.032,.388,0xffefca,0,0,true)
}
// The drive shared with Lambright's runs diagonally to the front aisle.
const millDrive=[-35.55,48.9,-.495]
function mill(m,b,near){
  m.place(b)
  if(!near){
    m.box(0,-.05,0,22.43,5.833,39.8,0xb1684d,brick)
    courses(m,0,.024,19.916,22.41,5.747,0xb2694e,brick)
    // The buff brick base and narrow belt course turn the corner together.
    m.place(shift(b,-11.233,0,-turn))
    courses(m,0,.024,0,39.8,5.747,0xb2694e,brick)
    m.place(b)
    m.box(0,-.021,0,22.512,1.087,39.957,0xc89771,brick)
    m.box(0,3.326,0,22.512,.211,39.978,0xd39773,brick)
    m.box(0,5.74,0,22.67,.179,39.982,iron,0,3)
    glazing(m,0,19.934,6.56)
    panes(m,0,2.925,20.007,6.56,.391,6,iron)
    m.sign(0,4.687,19.991,8.243,1.064,raisedLetters)
    pylon(m,b,-25.238,59.935,-.899,4.493,2.081,5.318,poleSign,coffee,.301)
    return
  }
  for(const x of [-7.46,7.46])millLight(m,x,19.959)
  m.place(shift(b,-11.233,0,-turn))
  for(const x of [-11.2,8.6])millLight(m,x,.039)
  m.place(b)
  board(m,-3.942,2.743,19.951,.486,.217,{text:'9092',paper:'#262421'},iron,.077)
  for(const s of [-1,1]){
    const x=s*2.796
    bollard(m,x,21.546)
    bollard(m,s*.968,21.546)
    m.box(x,.947,21.536,.043,1.868,.043,steel)
    board(m,x,2.716,21.571,.34,.466,{text:'P',sub:'ACCESS',paper:'#14679f',border:'#fff'},white,.063)
    m.box(s*1.82,1.677,20.084,.942,.112,.046,0xf0c633)
  }
  carts(m,-5.1,20.71,6)
  iceChest(m,-6.89,20.71)
  iceChest(m,4.31,20.71)
  propaneCase(m,9.47,20.71)
  for(const x of [-12.1,-6,-3.68,-1.1,1.21,3.441,5.864,14.996]){
    shrub(m,x,44.292,1.02,.961)
  }
  for(const x of [-7,5.56])vent(m,x,5.915,1.763)
  // Raised round cover and white marker uphill from the rectangular grate.
  const {rod}=sculpture(m,-6.54,52.47)
  rod([0,0,0],[0,.253,0],.631,.631,0xb1a68c,12)
  rod([0,.253,0],[0,.323,0],.379,.379,coffee,12)
  rod([-.222,0,.64],[-.222,.829,.64],.028,.028,white)
  m.box(2.51,.003,61.951,1.778,.071,1.203,0xb1a68c,66)
  m.box(2.51,.077,61.951,.894,.016,.762,iron)
  for(let j=-4;j<=4;j++)m.box(2.51+j*.102,.092,61.951,.045,.027,.777,steel)
  const drive=shift(b,...millDrive)
  for(const s of [-1,1]){
    m.place(shift(drive,s*1.83,9.4,s>0?Math.PI:0))
    m.face([-.14,.016,.217],[.14,.016,.217],[.14,.016,-1.14],[-.14,.016,-1.14],0,white)
    m.face([-.574,.016,.217],[0,.016,1.09],[.574,.016,.217],null,0,white)
  }
  m.place(b)
}

export const generalStores=[
  {
    x:-478.87,z:-863.31,angle:.35315,rotation:turn,draw:north,
    revision:{height:5.878,roofColor:0xd4d5d4},
    collide(solid,post){
      for(const x of [-1.393,.769,2.705,4.867])post(x,13.435,.113)
      for(const x of [-2.479,5.952])post(x,11.906,.084)
      post(...northPole,.22)
      for(const x of northUnits)solid(x,-12.989,2.051,2.432)
      solid(-21.751,3.353,1.054,6.372)
      solid(-6.71,12.574,4.814,1.032)
      solid(8.13,12.42,1.24,.999)
      for(const x of [7.57,8.69])post(x,13.44,.1)
    },
    plan({area,row,walk,lawn}){
      const apron=0xb8ae9d
      lawn(...northPole,.917,4.418)
      area(-.43,25.146,56.428,26.82,0,apron,surface.stone,-.003)
      area(-27.224,4.94,12.05,29.975,0,apron,surface.stone,-.003)
      area(18.177,41.442,8.835,13.63,0,apron,surface.stone,-.003)
      area(-38.282,20.566,26.89,10.455,-.09,apron,surface.stone,-.003)
      for(let i=-4;i<=4;i++)area(i*6.06,26.33,.029,24.31,0,0x8b847a,surface.stone,.002)
      for(const z of [20.26,26.33,32.4])area(-.43,z,56.42,.029,0,0x8b847a,surface.stone,.003)
      walk(0,12.913,42.947,2.367)
      row(-11.774,16.954,7,0,[1,4],3.03,6)
      row(12.053,16.954,7,0,[1,5],3.03,0)
      row(-5.064,35.063,13,Math.PI,[2,6,11],3.04)
    }
  },{
    x:518.63,z:383.45,angle:-.57286,rotation:Math.PI,draw:south,
    collide(solid,post){
      solid(15.748,26.07,.153,49.05)
      solid(-7.115,18.76,1.267,.597)
      solid(-5.26,18.93,1.93,.9)
      solid(-2.93,18.805,1.84,.596)
      solid(4.93,18.805,2.76,.596)
      solid(5.752,19.42,2.59,.571)
      solid(7.85,18.88,1.24,.92)
      for(const x of [7.18,8.52])post(x,19.49,.098)
    },
    plan({area,row,walk}){
      area(-1.979,33.261,34.963,30.277,0,0xa8a197,undefined,-.002)
      area(1.077,51.29,28.187,13.398,0,0xa8a197,undefined,-.002)
      area(-12.709,11.59,7.745,14.178)
      walk(.056,19.121,18.831,2.12)
      row(-3.42,22.996,4,0,[0],3,2)
      row(-7,39.414,5,turn,[1,2],3.06)
      row(-15.851,34.058,7,-turn,[0,4],3.09)
      row(11.677,31.613,6,turn,[1,4],3.108)
    }
  },{
    x:-1797.54,z:1305.82,angle:.25193,draw:mill,
    collide(solid,post){
      for(const x of [-2.796,-.968,.968,2.796])post(x,21.546,.113)
      post(-25.238,59.935,.214)
      solid(-4.614,20.71,2.407,.617)
      for(const x of [-6.89,4.31])solid(x,20.71,1.93,.9)
      solid(9.47,20.71,1.24,.92)
    },
    plan({area,row,walk,tree}){
      area(-4.137,31.061,44.117,22.61,0,0xb7afa1,surface.stone,-.004)
      area(-19.175,6.278,13.802,31.799,0,0xb7afa1,surface.stone,-.005)
      const [x,z,a]=millDrive
      area(x,z,7.46,32.11,a,0xb7afa1,surface.stone,-.003)
      const drive={x,z,angle:a}
      for(const [u,v,w,d] of [[0,8.75,.121,9],[-1.81,13.25,3.74,.214]]){
        const p=shift(drive,u,v)
        area(p.x,p.z,w,d,a,white,surface.paint,.008)
      }
      walk(0,21.063,22.858,2.591)
      // Repaint the surveyed spaces on the concrete, leaving the access aisle open.
      row(0,25.9,9,0,[],2.946,4)
      row(-4.486,39.02,10,Math.PI,[1,3,7],3.025)
      row(-14.933,6.074,7,-turn,[2,3],3.08)
      area(.93,44.95,32.1,4.96,0,0x788849,surface.grass,.003)
      tree(-8.123,45.495,5)
      tree(8.975,44.485,5.422)
    }
  }
]
