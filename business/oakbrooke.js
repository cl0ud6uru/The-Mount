import {sculpture} from '../sissyPatio.js'
import {turn,bollard,metal,white,black,iron,shift,courses,panes,entrance,board,shrub,vent,lantern,flat,awning,rail,pylon,pot,gable,hip,stone,brick} from './kit.js'
import {type} from './lettering.js'

const red=0xc13741,blue=0x155077,stoneColor=0xc7ad92,cream=0xede6d6,pine=0x3b564a,gray=0x696769
function domino(c,w,h){
  c.save();c.translate(w*.5,h*.5);c.rotate(.764)
  c.scale(Math.min(w,h)*.906,Math.min(w,h)*.906)
  c.fillStyle='#fffffb';c.fillRect(-.282,-.548,.564,1.096)
  c.fillStyle='#df1548';c.fillRect(-.263,-.526,.526,.515)
  c.fillStyle='#127ca8';c.fillRect(-.263,.011,.526,.515)
  c.fillStyle='#fff'
  for(const [x,y] of [[0,-.266],[-.111,.156],[.111,.38]]){
    c.beginPath();c.arc(x,y,.093,0,Math.PI*2);c.fill()
  }
  c.restore()
}
function pizza(c,w,h){
  domino(c,h,h)
  type(c,'Domino’s',(w+h)/2,h*.56,w-h,h*.66,'#154369')
  type(c,'Domino’s',(w+h)/2,h*.51,w-h,h*.61)
}
function pizzaPole(c,w,h){
  c.fillStyle='#00699c';c.fillRect(0,0,w,h)
  c.save();c.translate(w*.5-h*.228,0);domino(c,h*.456,h*.456);c.restore()
  type(c,'Domino’s',w*.5,h*.597,w*.883,h*.266)
  c.fillStyle='#cb2441';c.fillRect(0,h*.785,w,h*.215)
  type(c,'PICK-UP WINDOW',w*.5,h*.896,w*.92,h*.128)
}
// The two blue tables sit diagonally across the apron, clear of the door.
const patio=[[21.7,-1.93],[23.47,-3.75]]
const pizzaLamp=[-14.38,18.449] // grass strip outside the service lane
function pizzaTable(m,x,z){
  const {rod}=sculpture(m,x,z),paint=0x225ca4
  m.box(x,.028,z,.091,.692,.091,black)
  m.box(x,.028,z,1.55,.053,.05,black)
  m.box(x,.028,z,.05,.053,1.55,black)
  rod([0,.709,0],[0,.77,0],.473,.473,paint,12)
  for(const [u,v] of [[-.747,0],[.747,0],[0,-.747],[0,.747]]){
    m.box(x+u,.031,z+v,.056,.394,.056,black)
    rod([u,.42,v],[u,.479,v],.218,.218,paint,8)
  }
}
function pizzaStore(m,b,near){
  m.place(b)
  if(!near){
    flat(m,1.976,.109,33.567,14.98,4.936,0xe0cdb1,16,red)
    flat(m,-16.729,-2.483,4.071,6.975,3.316,0xbeaf9b,62,gray)
    m.box(1.936,-.074,.129,33.719,1.323,15.096,0x31323a,brick)
    m.box(1.983,3.524,7.671,33.756,.152,.266,white)
    m.sign(1.966,4.252,7.83,10.355,1.666,pizza)
    for(const x of [-13.28,-10.16,-7.13,-4.037,10.636,13.673,16.863])m.box(x,.534,7.664,.067,1.373,.155,0x45474a)
    for(const x of [-8.299,.85,12.013])vent(m,x,5.123,1.184,1.878,1.365,.634)
    // The stone skirt and white window trim stop at the dark tower uprights.
    m.place(shift(b,18.795,0,turn))
    m.box(0,.029,.133,14.986,4.941,.342,0xe0cdb1,16)
    m.box(0,4.903,.135,15.189,.141,.41,red)
    m.box(0,3.524,.335,14.986,.152,.137,white)
    for(const s of [-1,1]){
      m.box(s*4.82,.029,.332,5.35,1.238,.117,0xb9957a,stone)
      panes(m,s*4.03,.843,.423,2.881,1.727,2,cream,1,83)
      awning(m,s*4.03,2.921,.299,3.21,.878,.589,red,.092)
      m.box(s*1.91,.02,.785,.51,6.002,.196,0x394250,metal)
    }
    m.box(.035,.015,.374,4.341,6.009,.762,0xe0cdb1,16)
    m.box(.036,6.018,.433,4.521,.144,.996,red)
    entrance(m,0,.123,.824,1.887,2.772,cream)
    m.sign(0,4.755,.796,2.981,2.619,domino)
    awning(m,0,2.94,.751,3.276,.961,.575,red,.092)
    for(const x of [-1.305,1.305])panes(m,x,.141,.844,.674,2.722,1,cream)
    board(m,-6.464,1.905,.37,1.484,1.252,{text:'OPEN',sub:'LATE',paper:'#386994',border:'#fff'},cream)
    m.place(shift(b,0,-7.421,Math.PI))
    for(const x of [-11.672,-7.381,-3.099])panes(m,x,.509,.062,3.592,2.485,3,iron,1,83)
    awning(m,-7.486,3.142,.044,12.794,.901,.133,red)
    for(const x of [1.71,7.474,12.084])m.box(x,0,.047,1.388,2.557,.138,0x66645e)
    pylon(m,b,34.624,-8.393,-.229,2.847,1.572,.442,pizzaPole,blue,.21,.981)
    return
  }
  for(const x of [-13.166,-7.091,.239,6.574,11.745,15.352])shrub(m,x,18.373,.829,.876)
  for(const x of [32.48,33.87,35.55,36.801])shrub(m,x,-8.354,.956,.654)
  for(const [x,z] of patio)pizzaTable(m,x,z)
  lantern(m,...pizzaLamp,6.12)
}
const signColors=['#0d74b8','#4a5359','#f2eddb','#1e4e68']
function jewelry(m,b,near){
  const f=shift(b,0,0,turn)
  m.place(f)
  if(!near){
    flat(m,0,-1.721,38.13,17.76,5.038,0x905848,brick,cream)
    flat(m,0,.86,14.461,18.598,5.947,stoneColor,stone,white)
    // Set-back glazed infill alternates with projecting stone corner pavilions.
    for(const [x,z] of [[-15.479,10.57],[15.612,9.936]]){
      flat(m,x,.16,7.016,(z-.16)*2,5.972,stoneColor,stone,cream)
      courses(m,x,.132,z+.027,6.912,5.829,stoneColor,stone,2.25)
      m.box(x,5.583,z,.05+7.043,.18,.392,cream)
      m.box(x,5.953,z,7.477,.24,.61,white)
      panes(m,x,.196,z+.136,5.396,3.033,5,iron,2)
      entrance(m,x+.789,.151,z+.231,1.201,2.828,iron,false)
    }
    for(const [i,[x,z]] of [[-9.476,7.968],[9.778,7.526]].entries()){
      m.box(x,.011,z-.478,5.214,5.32,1.023,0xdac5a8,62)
      panes(m,x,.181,z+.112,4.837,3.013,4,iron,2,i?81:84)
      m.box(x,5.197,z,5.303,.178,.413,white)
      awning(m,x,3.171,z+.112,5.118,.997,.669,0x99816a,.145)
      for(let j=-11;j<=11;j++){
        const u=x+j*.222
        m.face([u-.055,3.182,z+1.11],[u+.055,3.182,z+1.11],
          [u+.055,3.85,z+.112],[u-.055,3.85,z+.112],0,0x665346)
      }
      if(!i)entrance(m,x-.865,.181,z+.23,1.215,2.708,iron,false)
    }
    for(const x of [-4.594,4.57])panes(m,x,.19,10.227,4.551,3.16,4,iron,2)
    m.box(0,.055,10.244,4.572,6.677,.682,0x9e6757,brick)
    m.box(0,6.589,10.378,4.964,.263,.631,white)
    entrance(m,0,.188,10.649,2.932,3.449,cream)
    // Shallow arched transom and central keystone below the jeweler's name.
    const curve=(t,h)=>[t*1.466,3.65+.36*(1-t*t)+h,10.747]
    for(let i=-5;i<5;i++){
      const a=i/5,b=(i+1)/5
      m.face([a*1.466,3.61,10.747],[b*1.466,3.61,10.747],curve(b,0),curve(a,0),0,0x29323c)
      m.face(curve(a,0),curve(b,0),curve(b,.141),curve(a,.141),0,cream)
    }
    m.box(0,3.979,10.744,.199,.282,.191,cream)
    m.sign(0,5.222,10.623,4.05,1.837,{text:'JAMES’',sub:'Jewel Box',font:'bold 1em Georgia',subFont:'italic 1em Georgia'})
    m.sign(-15.644,4.413,10.654,4.035,1.296,{text:'● at&t',ink:signColors[0],font:'bold 1em Arial'})
    m.sign(-9.502,4.339,8.08,4.395,1.129,{text:'Great Clips',ink:signColors[1],font:'italic bold 1em Arial'})
    m.sign(15.449,4.494,10.026,4.869,1.21,{text:'SPENCER',sub:'FAMILY DENTISTRY',ink:signColors[3],font:'bold 1em Georgia'})
    for(const x of [-11.676,1.012,13.976])vent(m,x,Math.abs(x)>10?5.253:6.17,-.652)
    return
  }
  // Pots and tiered flower displays outside the jeweler.
  for(const s of [-1,1])for(let i=0;i<5;i++){
    const x=s*(1.949+i*.755),z=11.842+i%2*.814
    m.box(x,.125,z,.657,.438,.642,0x8b5538,72)
    pot(m,x,.551,z,.278,true)
  }
  for(const x of [-25.714,20.799])lantern(m,x,27.699,7.85,true)
  for(const x of [-17.578,-5.821,5.791,17.984])shrub(m,x,33.718,.863,.811)
}
const vcolor=0xd9cdb1
const cartPiers=[-34.533,-27.667,-20.866,-14.067],pharmacyPiers=[16.713,27.398],
  annexWindows=[32.376,38.333,44.413],groceryBollards=[-7.138,-3.774,-1.847,1.044]
function valu(c,w,h){
  c.fillStyle='#555553';c.fillRect(0,h*.386,w*.107,h*.568)
  for(let i=0;i<3;i++){
    c.fillStyle=['#ca3b32','#5f7a43','#d48c44'][i]
    c.beginPath();c.arc(w*(.021+.0347*i),h*(i===1?.23:.36),h*.161,0,Math.PI*2);c.fill()
  }
  type(c,'VALU',w*.297,h*.538,w*.349,h*.661,'#b52939','italic 900 1em Arial')
  type(c,'MARKET',w*.727,h*.535,w*.507,h*.564,'#b52939')
}
function grocery(m,b,near){
  m.place(b)
  if(!near){
    flat(m,-3.33,-4.971,64.045,60.928,8.844,vcolor,62,0x858076)
    flat(m,-17.051,26.674,36.635,6.734,8.996,0xd7c6ab,62,0xb4a78a)
    flat(m,11.17,26.169,35.627,7.42,8.722,vcolor,62,0xa2967c)
    m.box(-21.589,4.002,29.878,27.659,4.966,1.529,vcolor,62,0,true)
    m.sign(-24.21,6.628,30.696,13.318,2.655,valu)
    // The long brown fascia rests on two-tone masonry piers on the cart side.
    m.box(-24.72,3.784,30.914,21.27,.462,.88,0x897561,0,0,true)
    for(const x of cartPiers){
      m.box(x,0,30.997,.627,1.268,.647,0xa5856f,stone)
      m.box(x,1.268,30.997,.599,2.54,.619,cream,stone)
    }
    for(const x of [-30.66,-24.199,-17.667])panes(m,x,1.226,30.159,4.693,1.948,4,gray)
    // The entrance gable projects in front of the arcaded wall.
    m.box(-9.092,.071,29.981,11.235,6.954,1.316,0xb4a28c)
    panes(m,-9.104,.227,30.737,10.783,3.653,10,iron,2)
    for(const x of [-11.402,-6.811])entrance(m,x,.198,30.862,2.749,3.17,white)
    gable(m,-9.05,29.579,11.354,12.51,8.524,3.217,0x476150,0x625c52,cream,0,2)
    m.box(-9.053,8.169,35.413,11.041,.489,.668,cream,0,0,true)
    const {rod}=sculpture(m,0,0)
    for(const s of [-1,1]){
      const x=-9.05+s*5.05
      m.box(x,.068,35.104,.764,8.624,.794,cream)
      m.box(x,0,35.1,1.164,1.342,1.234,0xa78768,stone)
      hip(m,x,35.104,.912,.912,8.843,.52,pine,metal,cream)
      rod([-9.05,8.308,35.862],[-9.05+s*2.547,10.043,35.862],.247,.247,cream,4)
    }
    m.box(-9.05,8.497,35.86,.254,3.151,.28,cream)
    awning(m,5.424,4.203,29.774,19.982,2.639,1.458,pine,.209)
    for(const x of [-16.139,-1.978])hip(m,x,31.51,5.48,6.54,4.538,1.63,pine)
    for(const x of [1.297,6.028,10.765])panes(m,x,.839,29.922,4.174,2.763,4,cream)
    m.sign(21.927,5.035,30.05,8.673,1.259,{text:'PHARMACY',ink:'#b92e40',font:'italic bold 1em Arial'})
    for(const x of pharmacyPiers)m.box(x,0,30.391,.628,4.248,.597,cream)
    // Low return behind the pharmacy sign with its own two tenants.
    flat(m,38.364,17.39,19.486,23.48,5.918,vcolor,62,cream)
    awning(m,38.491,3.421,29.16,19.992,1.944,1.099,pine,.248)
    m.box(38.491,3.31,30.9,19.84,.125,.4,pine)
    for(const x of annexWindows){
      panes(m,x,.375,29.222,5.837,2.822,5,iron,1,x>42?84:83)
      m.box(x-2.958,.077,30.749,.21,3.34,.225,cream,stone)
    }
    for(const x of [34.707,43.711])entrance(m,x,.099,29.288,1.564,2.821,cream)
    m.sign(34.885,5.137,29.216,9.996,1.095,{text:'NEW CHINA BUFFET',ink:'#b92a2a',font:'bold 1em Georgia'})
    m.sign(44.111,5.139,29.216,4.725,1.179,{text:'NAILS',ink:'#b33a3b'})
    for(const x of [-24.141,-6.349,13.052])for(const z of [-23.29,-2.14,16.449])vent(m,x,9.07,z,3.628,2.527,1.176)
    m.place(shift(b,-35.382,0,-turn))
    for(const x of [-20.63,-14.087,-7.683])panelDoor(m,x,0)
    return
  }
  for(const x of [-37.008,-15.62,9.028,30.118,51.779])lantern(m,x,53.678,9.551,true)
  for(const x of groceryBollards)bollard(m,x,34.303,0xd8cfb0)
  for(let i=0;i<8;i++){
    const x=-33.71+1.159*i
    m.box(x,.419,31.552,.632,.646,.761,0x989b92,5)
    m.box(x,.129,31.742,.031,.99,.033,iron)
    m.box(x,.112,31.327,.031,.971,.032,iron)
    m.box(x,1.114,31.967,.741,.081,.066,0xb43d36)
  }
  m.place(shift(b,0,0,turn))
  for(const x of [-24.034,9.425])rail(m,x,.021,-35.642,8.824,1.068,gray)
  m.place(b)
  for(let i=0;i<23;i++)shrub(m,-58.585+1.051*i,64.21+1.794*i,1.405,1.214)
}
function panelDoor(m,x,z){
  m.box(x,.097,z+.06,4.633,4.347,.137,0xaba499,58)
  m.box(x,.003,z+.243,4.955,.556,.751,0x8f8278,66)
}
function gym(m,b,near){
  m.place(b)
  const gymSign={ink:'#f4f3ef'}
  if(!near){
    flat(m,0,15.77,46.449,15.622,5.853,0xcfc7b4,62,cream)
    m.box(-7.323,-.03,-7.652,31.79,5.566,31.779,0xddd8c9,63)
    gable(m,-7.326,-7.66,32.432,32.795,5.468,1.023,0x898782,0xdfd4c1,white,63,2)
    m.box(14.709,5.843,15.773,16.777,1.843,15.026,0xe2dbc6,63)
    m.place(shift(b,14.709,15.773,turn))
    gable(m,0,0,15.419,17.207,7.599,1.942,0xbca782,0xdcd3c5,cream,63)
    m.place(b)
    m.box(14.719,6.865,23.373,16.814,1.173,.362,pine,metal)
    for(const x of [9.72,12.448,15.116])panes(m,x,5.449,23.342,1.381,1.381)
    m.box(-.129,3.584,23.634,46.658,1.796,.563,pine,metal)
    for(const x of [-6.661,10.169]){
      const w=x<0?5.338:3.191
      m.box(x,0,23.874,w,x<0?6.239:7.984,2.067,0xe9e3d2)
      m.box(x,3.965,24.992,w-.816,1.94,.294,pine)
      entrance(m,x,.095,24.997,2.121,3.103,black)
    }
    m.sign(-15.841,4.396,23.993,9.442,1.184,{...gymSign,text:'L O U I S V I L L E'})
    m.sign(2.677,4.396,24.029,8.803,1.111,{...gymSign,text:'GYMNASTICS'})
    m.sign(17.471,4.396,24.009,5.493,1.309,{text:'SPINE & JOINT',sub:'CHIROPRACTIC',ink:'#95d2fa',second:'#ffc887',paper:'#193851'})
    m.sign(-8.316,4.914,25.167,1.825,1.643,{text:'LG',ink:'#2a7ea6',font:'italic 900 1em Arial'})
    return
  }
  for(let i=0;i<33;i++)if(Math.abs(i-11)>2&&Math.abs(i-23)>2)shrub(m,-22.18+i*1.377,24.674,.601,.779)
  m.box(-28.196,.059,64.134,2.189,2.255,1.544,0x285ca7)
  m.box(-28.957,.445,64.939,.435,1.46,.339,black)
  m.sign(-27.929,1.48,64.932,1.283,.715,{text:'ICE',sub:'VENDING'})
  for(const x of [-22.545,-.291,23.347])lantern(m,x,61.221,7.829)
}
export const oakbrooke=[
  {x:549.17,z:-256.11,angle:-2.63621,draw:pizzaStore,
    collide(solid,post){
      solid(19.344,0,.673,4.344)
      for(const [x,z] of patio)post(x,z,.965)
      solid(34.624,-8.393,2.847,.247,-.229);post(...pizzaLamp,.257)
    },
    plan({area,walk,lawn,row}){
      area(1.163,.15,54.189,35.448)
      area(32.347,-5.667,15.089,19.559)
      walk(21.119,.21,7.322,15.58)
      walk(1.838,8.426,34.821,1.987)
      lawn(34.771,-8.474,6.731,2.218,-.229)
      lawn(1.114,18.449,30.237,1.153)
      row(-1.672,-16.221,9,0,[0,3,7])
      row(-29.61,1.21,7,turn,[1,5])
    }},
  {x:610.09,z:-312.25,angle:2.06668,draw:jewelry,
    collide(solid,post){post(27.699,25.714,.272);post(27.699,-20.799,.272)},
    plan({area,walk,lawn,row,tree}){
      area(8.271,0,69.87,46.513)
      area(1.751,-30.562,38.2,16.452)
      walk(11.098,0,3.191,39.757)
      lawn(29.449,25.568,10.194,3.046)
      lawn(29.449,-21.468,10.036,3.047)
      row(15.053,.103,12,turn,[0,2,4,7,9,11],2.84,5)
      row(25.487,-.24,12,turn,[2,3,8,11])
      row(31.57,-.247,12,turn,[1,6,9])
      tree(27.771,-21.106,6.6);tree(30.71,25.42,7.76)
    }},
  {x:438.16,z:-300.72,angle:2.05657,open:true,draw:grocery,
    collide(solid,post){
      // The survey includes the open gable over the two entrance doors.
      // Follow the actual storefront and keep the walk under it open.
      solid(-3.33,-4.971,64.045,60.928)
      solid(-17.051,26.674,36.635,6.734)
      solid(11.17,26.169,35.627,7.42)
      solid(-9.092,29.981,11.235,1.316)
      solid(38.364,17.39,19.486,23.48)
      for(const x of [-14.1,-4])solid(x,35.1,1.164,1.234)
      for(const x of cartPiers)solid(x,30.997,.627,.647)
      for(const x of pharmacyPiers)solid(x,30.391,.628,.597)
      for(const x of annexWindows)solid(x-2.958,30.749,.21,.225)
      for(const x of groceryBollards)post(x,34.303,.098)
      solid(-29.654,31.552,8.854,.842)
      for(const x of [-37.008,-15.62,9.028,30.118,51.779])post(x,53.678,.299)
    },
    plan({area,walk,row,tree}){
      area(5.45,48.72,104.48,36.274)
      area(-.459,79.414,81.291,34.039)
      area(-42.793,4.007,14.885,58.318)
      walk(5.948,32.36,84.378,5.161)
      for(const x of [-24.1,-3.97,15.839,35.783])row(x+4.329,68.874,11,-1.018,[0,1,5,9])
      for(const x of [-18.34,1.707,21.811])row(x+4.329,68.874,11,-1.018,[0,4,8,10])
      tree(49.86,34.028,5.638)
    }},
  {x:449.02,z:-162.57,angle:.94655,draw:gym,
    collide(solid,post){solid(-28.196,64.134,2.189,1.544);for(const x of [-22.545,-.291,23.347])post(x,61.221,.256)},
    plan({area,walk,lawn,row}){
      area(1.801,47.277,64.495,46.021)
      walk(-.008,25.175,46.739,2.686)
      row(2.994,38.61,15,0,[3,14])
      row(2.941,44.562,15,0,[])
      row(1.63,56.71,15,0,[12])
      lawn(4.242,63.768,43.76,2.055)
    }}
]
