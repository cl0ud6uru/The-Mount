import {turn,white,iron,steel,brick,metal,black,shift,courses,panes,entrance,
  board,pylon,bollard,awning,shrub,vent,gable} from './kit.js'
import {type} from './lettering.js'

const coffee=0x453b36,sand=0xd5bc9a,yellow=0xf1b823,aluminum=0xb8b4ac
const cabinet={text:'DOLLAR GENERAL',ink:'#1b1614',paper:'#ffca1a',border:'#e9d7a1'}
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
function sidewalk(m,x,z,wide,cartX,iceX){
  const edge=x+wide/2
  // Accessible spaces stay empty by the entrance.
  for(const u of [x-wide/2+.41,edge-.41]){
    bollard(m,u,z+1.575,0x234b75)
    m.box(u,.96,z+1.56,.045,1.048,.045,steel)
    board(m,u,1.84,z+1.577,.34,.404,{text:'P',sub:'ACCESS',paper:'#14679f',border:'#fff'},white,.061)
  }
  carts(m,cartX,z+.743,7)
  m.box(iceX,.025,z+.69,1.735,1.413,.958,white)
  for(const u of [-.39,.39])m.box(iceX+u,.154,z+1.188,.726,1.086,.067,0x87b3c4,5)
  board(m,iceX,1.4,z+1.204,1.774,.391,{text:'I C E',paper:'#f7faf8',ink:'#187bb7'},white)
  for(const u of [x-wide/2+.321,edge-.321])
    m.box(u,2.113,z+.135,.259,.148,.19,0xfff1d4,0,0,true)
  m.box(x,.045,z+1.019,2.48,.031,1.066,iron)
  for(const s of [-1,1])board(m,x+s*1.592,1.371,z+.199,.484,.812,
    {text:s<0?'DG':'$1',sub:s<0?'SAVINGS':'DEALS',paper:'#ffd735',ink:'#242118'},black,.05)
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
function north(m,b,near){
  m.place(b)
  if(!near){
    m.box(0,-.051,0,42.36,5.57,23.58,sand,brick)
    courses(m,0,0,11.802,42.34,3.041,sand,brick)
    m.box(0,3.037,11.838,42.393,2.767,.199,coffee,63)
    m.box(0,5.743,11.852,42.49,.135,.322,0x352c28)
    m.box(0,5.505,0,42.463,.113,23.623,coffee,0,2)
    glazing(m,1.737,11.801,6.248)
    awning(m,1.738,3.105,11.906,10.367,1.511,.886,coffee)
    board(m,1.733,4.842,12.033,9.854,1.302,cabinet,aluminum,.251)
    pylon(m,b,24.68,41.61,-1.312,4.823,1.984,5.441,poleSign,coffee,.289)
    return
  }
  ribs(m,42.18,3.096,2.654,11.941)
  wallLights(m,9.967,12.01,5.076)
  sidewalk(m,1.737,11.86,9.23,-6.266,-8.13)
  for(const x of [-2.479,5.952])m.box(x,.044,13.064,.111,2.984,.109,coffee)
  for(const z of [-4.994,4.988])vent(m,-8.49,5.609,z,2,1.527,.881)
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
    m.box(0,-.055,0,18.63,3.984,36.33,0x734c41,63)
    m.box(0,-.03,18.152,18.649,3.997,.19,coffee,63)
    gable(m,0,0,18.872,36.839,3.892,1.516,0x8e8681,coffee,iron,63,metal)
    glazing(m,.163,18.267,12.538)
    awning(m,.162,2.969,18.373,13.659,1.177,.325,coffee,.168)
    board(m,.174,3.877,18.577,9.391,1.175,cabinet,aluminum,.237)
    // Tall cream privacy panels separate the parking apron from the house.
    m.box(15.748,.01,26.07,.132,1.764,49.05,0xe1d9bb,63)
    return
  }
  ribs(m,18.523,2.995,.893,18.251)
  wallLights(m,7.872,18.268,3.372)
  sidewalk(m,.163,18.328,12.478,4.984,7.86)
  for(let i=0;i<=20;i++)m.box(15.763,.05,1.564+i*2.451,.172,1.898,.181,white)
  m.box(-7.323,.032,18.91,1.041,1.667,.895,0x9a2e1d)
  board(m,-7.322,1.245,19.392,.891,.561,{text:'ICE',paper:'#ffe6d0',ink:'#962819'},white)
}
function mill(m,b,near){
  m.place(b)
  if(!near){
    m.box(0,-.05,0,22.43,5.833,39.8,0xb1684d,brick)
    courses(m,0,.024,19.916,22.41,5.747,0xb2694e,brick)
    m.box(0,3.517,0,22.498,.168,39.978,0xd39773,brick)
    m.box(0,5.74,0,22.67,.179,39.982,iron,0,3)
    glazing(m,0,19.934,6.56)
    m.box(0,3.111,20.351,6.886,.19,1.344,coffee,0,0,true)
    m.sign(0,4.687,19.991,8.243,1.064,raisedLetters)
    pylon(m,b,-25.238,59.935,-.899,4.493,2.081,5.318,poleSign,coffee,.301)
    return
  }
  wallLights(m,7.665,19.962,5.086)
  sidewalk(m,0,19.971,6.412,-5.36,4.571)
  for(const x of [-12.1,-6,-3.68,-1.1,1.21,3.441,5.864,14.996]){
    shrub(m,x,44.292,1.02,.961)
  }
  for(const x of [-7,5.56])vent(m,x,5.915,1.763)
  // Two visible drainage inlets sit in the grass below the apron.
  for(const [x,z] of [[-6.54,52.47],[2.51,61.951]]){
    m.box(x,.003,z,1.778,.071,1.203,0xb1a68c,66)
    m.box(x,.077,z,.894,.016,.762,iron)
    for(let j=-4;j<=4;j++)m.box(x+j*.102,.092,z,.045,.027,.777,steel)
  }
}

const storefront=(edge,x,w)=>(solid,post)=>{
  for(const u of [x-w/2+.41,x+w/2-.41])post(u,edge+1.575,.113)
}
export const generalStores=[
  {
    x:-478.87,z:-863.31,angle:.35315,rotation:turn,draw:north,
    collide(solid,post){
      storefront(11.86,1.737,9.23)(solid,post)
      post(24.68,41.61,.22)
      solid(-21.751,3.353,1.054,6.372)
      solid(-7.052,12.574,4.023,1.032)
    },
    plan({area,row,walk}){
      area(-.43,25.146,56.428,26.82)
      area(-27.224,4.94,12.05,29.975)
      area(18.177,41.442,8.835,13.63)
      area(-38.282,20.566,26.89,10.455,-.09)
      walk(0,12.913,42.947,2.367)
      row(-11.774,16.954,7,0,[1,4],3.03)
      row(12.053,16.954,7,0,[1,5],3.03,0)
      row(-5.064,35.063,13,Math.PI,[2,6,11],3.04)
    }
  },{
    x:518.63,z:383.45,angle:-.57286,rotation:Math.PI,draw:south,
    collide(solid,post){
      storefront(18.328,.163,12.478)(solid,post)
      solid(15.748,26.07,.153,49.05)
      solid(6.711,19.055,3.936,1.05)
    },
    plan({area,row,walk}){
      area(-1.979,33.261,34.963,30.277,0,0xa8a197,undefined,-.002)
      area(1.077,51.29,28.187,13.398,0,0xa8a197,undefined,-.002)
      area(-12.709,11.59,7.745,14.178)
      walk(.056,19.121,18.831,2.12)
      row(-3.42,22.996,4,0,[0],3,2)
      row(-4.661,39.414,5,turn,[1,2],3.06)
      row(-15.851,34.058,7,-turn,[0,4],3.09)
      row(11.677,31.613,6,turn,[1,4],3.108)
    }
  },{
    x:-1797.54,z:1305.82,angle:.25193,draw:mill,
    collide(solid,post){
      storefront(19.971,0,6.412)(solid,post)
      post(-25.238,59.935,.214)
      solid(-5.051,20.794,2.421,.895)
      solid(4.56,20.71,1.741,1.024)
    },
    plan({area,row,walk,tree}){
      area(-4.137,31.061,44.117,22.61)
      area(-19.175,6.278,13.802,31.799)
      walk(0,21.063,22.858,2.591)
      // The row against the storefront is part of the aerial parking data.
      row(-4.486,39.02,10,Math.PI,[1,3,7],3.025)
      row(-14.933,6.074,7,-turn,[2,3],3.08)
      tree(-8.123,45.495,5,1)
      tree(8.975,44.485,5.422,1)
    }
  }
]
