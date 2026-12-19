// 10180 Highway 44 E. The long storefront looks across the pumps, not
// onto Old Mill. In the shop frame +X faces Louise Way and +Z the highway.
import {turn,shift,white,black,iron,steel,concrete,shingle,gable,hip,panes,entrance,
  courses,board,vent,shrub} from './kit.js'
import {type} from './lettering.js'
import {valero,vee,waveArt,dispenser} from './lakeview.js'
import {sculpture} from '../sissyPatio.js'
import {surface} from '../pavement.js'

const cream=0xebe4ce,paving=0xc9c3b7,roof=0x996e57,aluminum=0xaba99f,
  blue=0x0877a4,gold=0xffc243,clay=67

// Both versions of the arched wordmark use the same seven letters.
function pearlsLogo(c,x,y,w,h){
  c.save();c.translate(x,y);c.scale(w/200,h/100)
  for(const [i,letter] of [...'PEARL’S'].entries()){
    const a=[-.393,-.263,-.125,.013,.143,.226,.314][i]
    c.save();c.translate(100,234);c.rotate(a)
    type(c,letter,0,-204,25,42,'#43344e','bold 1em Georgia')
    c.restore()
  }
  c.fillStyle='#884439';c.fillRect(39,66,118,21)
  type(c,'FOOD MART',98,77,103,14,'#f8d390')
  c.restore()
}
function martSign(c,w,h){
  c.fillStyle='#e9e3d1';c.fillRect(0,0,w,h)
  pearlsLogo(c,.185*w,.077*h,.649*w,.862*h)
}
function gableSign(c,w,h){
  c.fillStyle='#e5ddc1';c.fillRect(0,0,w,h)
  pearlsLogo(c,.159*w,.103*h,.366*w,.881*h)
  type(c,'K',w*.807,h*.307,w*.137,h*.394,'#b33850','italic 900 1em Arial')
  type(c,'K E N T U C K Y',w*.807,h*.562,w*.177,h*.134,'#393538')
  type(c,'LOTTERY',w*.807,h*.785,w*.169,h*.275,'#242229')
}
function roadsideBoard(m,b,near){
  // The old changeable-letter board hangs beneath a much wider light box.
  const p=shift(b,-11.83,18.2,-turn+.07)
  m.place(p)
  if(!near){
    m.box(0,.012,0,.389,4.225,.389,0x9a4d3d)
    m.box(0,.024,0,.585,.349,.585,paving,concrete)
    m.box(0,4.096,0,4.012,1.993,.327,aluminum,0,0,true)
    m.box(0,1.067,0,2.16,2.807,.269,white,0,0,true)
    for(const a of [0,Math.PI]){
      m.place(shift(p,0,0,a))
      m.sign(0,5.097,.173,3.926,1.894,martSign)
      m.sign(0,1.749,.147,2.061,1.232,{text:'FRESH HOT',sub:'FOOD TO GO',paper:'#eee9de',ink:'#3c3836'})
    }
  }else{
    const {rod}=sculpture(m,0,0)
    for(const s of [-1,1]){
      rod([0,3.814,0],[1.111*s,4.212,0],.048,.048,steel,4)
      m.box(s*.986,2.406,0,.076,1.484,.38,aluminum)
      for(let i=0;i<6;i++)m.box((i+.5)*.303-.909,2.412,s*.146,.273,1.327,.033,i%2?cream:aluminum)
    }
  }
  m.place(b)
}

const columns=[-14.92,-8.25,-3.58,4.95,11.36,15.09]
function porch(m,b,near){
  m.place(shift(b,-7.96,0,-turn))
  if(!near){
    const a=[-15.56,2.973,2.312],d=[-15.56,3.408,-.101],
      c=[15.56,3.408,-.101],e=[15.56,2.973,2.312]
    m.face(a,e,c,d,shingle,roof)
    m.face(d,c,e,a,0,cream)
    m.box(0,2.767,2.239,31.134,.239,.193,cream,0,0,true)
    m.box(0,2.815,1.107,30.817,.127,2.185,cream,0,0,true)
    for(const s of [-1,1])
      m.face([s*15.53,2.84,s<0?0:2.31],[s*15.53,2.84,s<0?2.31:0],
        [s*15.53,s<0?2.973:3.408,s<0?2.31:0],[s*15.53,s<0?3.408:2.973,s<0?0:2.31],0,cream)
    for(const u of columns)m.box(u,.167,2.109,.176,2.714,.176,cream)
    courses(m,0,.02,.006,30.716,3.257,0xfff7ef,clay,2.57)
    for(const [x,w,n] of [[-12.74,3.36,3],[-7.057,2.638,2],[-2.109,2.742,2],[2.691,2.838,2],[12.178,1.733,1]])
      panes(m,x,.665,.068,w,1.934,n,aluminum,1,85)
    entrance(m,.31,.196,.088,2.016,2.413,aluminum)
    entrance(m,-4.631,.196,.086,1.084,2.398,aluminum,false)
    // One wide window poster, then the ice case by the end of the walk.
    board(m,7.739,1.592,.086,5.369,1.884,martSign,aluminum,.079)
    m.box(11.984,.196,.588,1.307,1.899,.786,white)
    m.box(11.991,.291,1.013,1.153,1.347,.107,aluminum,5)
    m.sign(11.983,1.844,.999,1.107,.343,{text:'ICE',ink:'#126ca3'})
    m.box(13.132,.196,.589,.681,1.069,.739,0x184885)
    m.box(13.132,.926,.947,.533,.212,.063,black)
  }else{
    m.sign(.293,2.383,.219,.713,.213,{text:'10180'})
    m.sign(-1.231,1.643,.148,.675,.267,{text:'OPEN',ink:'#ff7667',border:'#6278cb',paper:'#201d26'})
    for(const [x,color] of [[-12.102,'#832c29'],[-6.22,'#3b6096'],[3.282,'#155d6d']])
      m.sign(x,1.172,.145,.791,.436,{text:x< -10?'HOT FOOD':x<0?'COLD DRINKS':'LOTTERY',paper:color})
    for(const u of columns){
      m.box(u,.186,2.109,.216,.124,.216,white)
      m.box(u,2.664,2.109,.249,.141,.249,white)
    }
    for(const x of [-11.6,-5.8,.53,7.9,13.254])
      m.box(x,2.76,1.34,.89,.072,.182,0xffefcd,0,0,true)
    for(const u of [-8.928,9.776]){
      m.box(u,.181,.855,.748,.977,.646,0xb88b39)
      m.box(u,1.128,.855,.828,.159,.725,iron)
      m.box(u,.792,1.186,.571,.153,.094,black)
    }
  }
  m.place(b)
}

function rear(m,b,near){
  m.place(shift(b,7.2,0,turn))
  if(!near){
    m.box(0,0,.017,30.714,3.24,.07,0xdac9aa)
    m.box(0,3.094,.124,30.989,.188,.163,0xb0a990)
    m.box(-2.202,.036,.096,1.087,2.342,.106,0xc3b59b)
    m.box(-2.202,.065,.163,.998,2.241,.046,0xd6c6a9)
    // The shed-roofed extension and slatted screen project toward Louise Way.
    m.box(-7.366,0,1.621,4.383,2.511,3.21,0xa0927b,63)
    m.face([-9.735,2.471,3.466],[-4.997,2.471,3.466],[-4.997,3.172,.045],[-9.735,3.172,.045],shingle,0x53463e)
    m.box(-7.366,2.332,3.392,4.753,.186,.143,iron)
    m.box(-7.355,.033,4.239,4.698,1.909,.117,0xe9e2d1,72)
    for(const s of [-1,1]){
      m.box(-7.355+s*2.29,.033,3.72,.136,1.895,1.065,0xe9e2d1,72)
      for(const v of [1.02,2.29])m.box(-7.355+s*v,.027,4.265,.09,2.014,.112,steel)
    }
  }else{
    for(const u of [2.279,3.928,14.589])vent(m,u,.023,.653,.82,.826,.843)
    m.box(0,2.623,.118,29.92,.056,.065,0xaa9c89)
    for(const u of [-.376,1.655,4.957,11.083]){
      m.box(u,.574,.133,.052,2.762,.059,steel)
      m.box(u,.961,.192,.355,.563,.176,0xbeb6a5)
    }
    m.box(-2.191,2.591,.167,.357,.179,.189,white)
    m.box(11.889,.022,.583,.711,1.035,.775,0x2e312d)
    m.box(11.889,1.042,.583,.785,.106,.818,black)
    shrub(m,3.131,1.199,.597,1.107)
    shrub(m,8.226,.557,.421,.543)
    const {rod,round}=sculpture(m,0,0)
    for(const x of [-3.225,-2.682,4.452])
      rod([x,3.651,-1.39],[x,4.341,-1.39],.082,.082,white)
    rod([4.971,4.496,-3.184],[4.971,5.356,-3.184],.251,.251,steel,8)
    rod([4.971,5.353,-3.184],[4.971,5.554,-3.184],.36,.216,aluminum,8)
    rod([5.454,6.212,-7.23],[5.454,6.959,-7.23],.042,.042,steel)
    round(5.454,6.891,-7.127,.377,.339,.11,0x545252)
  }
  m.place(b)
}

const trailers=[7.654,4.824,-7.533]
function rentalTrailer(m,b,z,near){
  m.place(shift(b,29.32,z,-turn))
  if(!near){
    m.box(0,.421,0,1.922,.146,3.379,iron)
    m.box(0,.563,0,1.873,1.777,3.277,white)
    m.box(0,2.319,0,1.922,.091,3.322,aluminum)
    m.box(0,1.962,0,1.886,.105,3.285,0xf2552d)
    m.box(0,.564,-1.665,1.611,1.651,.07,0xc9c5b7,5)
    m.sign(0,2.18,1.654,1.297,.223,{text:'U-HAUL',ink:'#242424'})
    const {rod}=sculpture(m,0,0)
    for(const s of [-1,1]){
      rod([s*.925,.317,-.147],[s*1.132,.317,-.147],.314,.314,black,9)
      rod([s*.731,.48,1.627],[0,.475,2.656],.065,.065,iron,4)
      m.box(s*1.015,.643,-.147,.335,.099,.936,aluminum)
      m.place(shift(b,29.32,z,-turn+s*turn))
      m.sign(0,2.176,.948,1.511,.235,{text:'U-HAUL',ink:'#252522'})
      m.box(0,.762,.946,2.441,1.079,.041,0x287e99)
      m.sign(0,1.293,.979,2.29,.766,{text:'Moving',sub:'Made Easier'})
      m.place(shift(b,29.32,z,-turn))
    }
  }else{
    m.box(0,.023,2.481,.091,.439,.086,steel)
    m.box(0,.421,2.71,.135,.121,.273,steel)
    for(const s of [-1,1]){
      m.box(s*.849,.671,-1.689,.139,.213,.065,0xb12722)
      m.box(s*.886,.588,1.648,.068,1.722,.04,aluminum)
    }
  }
  m.place(b)
}

function shop(m,b,near){
  m.place(b)
  if(!near){
    m.box(-.38,-.014,0,15.16,3.304,30.716,0xb87b5a)
    gable(m,-.38,0,15.684,31.094,3.238,3.103,roof,0xfff6ec,cream,clay)
    for(const s of [-1,1]){
      m.place(shift(b,-.38,s*15.396,s<0?Math.PI:0))
      courses(m,0,.005,0,15.176,3.245,0xfff7ef,clay,2.529)
      m.face([-.644,5.987,.01],[.644,5.987,.01],[0,6.256,.01],null,0,iron)
      m.box(0,5.937,.024,1.438,.055,.059,cream)
    }
    m.place(b)
    board(m,-.385,3.487,15.473,5.535,1.007,gableSign,cream,.132)
    // A shallow landing keeps the visual steps compatible with flat walking.
    m.box(-9.229,-.012,.039,2.614,.201,31.043,paving,concrete)
    m.box(-13.223,-.01,17.207,5.324,.176,3.213,paving,concrete,73)
    for(let i=0;i<4;i++)m.box(-9.606,.007,15.698+i*.291,1.112,.161-i*.038,.292,paving,concrete)
  }else{
    const {rod}=sculpture(m,-9.606,15.462)
    for(const x of [-.553,.553]){
      for(const z of [.049,1.252])rod([x,.034,z],[x,1.087-z*.123,z],.024,.024,iron)
      rod([x,1.093,0],[x,.926,1.354],.029,.029,iron)
    }
    m.box(.293,1.523,15.425,.047,.931,.059,cream)
    m.box(-7.79,.044,15.436,.081,3.623,.098,aluminum)
  }
  porch(m,b,near)
  rear(m,b,near)
  roadsideBoard(m,b,near)
  for(const z of trailers)rentalTrailer(m,b,z,near)
}
const market={
  x:-232.96,z:695.4,angle:.61574,open:true,draw:shop,
  collide(solid,post){
    solid(-.38,0,15.16,30.785)
    for(const z of columns)post(-10.069,z,.115)
    solid(-8.531,12.466,1.137,2.164)
    for(const z of [-8.928,9.776])solid(-8.815,z,.724,.795)
    for(const x of [-10.159,-9.053])solid(x,16.133,.057,1.356)
    solid(-11.83,18.2,.389,2.163,.07)
    solid(9.371,7.355,4.381,4.718)
    for(const z of [-3.097,-14.553,-11.889])solid(7.842,z,1.062,z===-3.097?2.622:.837)
    for(const z of trailers){
      solid(29.32,z,3.407,2.24)
      solid(27.099,z,1.215,1.306)
    }
  },
  plan({area,row,walk,lawn}){
    area(-.65,.895,79.676,45.512,0,0x797674)
    area(-42.137,5.641,15.638,31.283,0,0x85807a,surface.old,-.01)
    area(-22.131,11.74,30.567,24.939,0,0xa8a293,surface.stone,-.008)
    area(-2.543,17.047,16.961,3.326,0,0x8f8c5f,surface.grass,.012)
    lawn(10.68,-5.491,6.944,19.352)
    walk(12.088,2.152,9.817,1.36)
    walk(-9.262,.08,2.713,31.294)
    row(-13.243,.398,10,-turn,[0,2,3,6,9],2.944,4)
  }
}

function priceBoard(c,w,h){
  c.fillStyle='#efe9d8';c.fillRect(0,0,w,h)
  c.save();c.translate(.284*w,.036*h);vee(c,.424*w,.311*h);c.restore()
  c.fillStyle='#087baa';c.fillRect(0,.363*h,w,.115*h)
  c.save();c.translate(.14*w,.375*h);valero(c,.72*w,.094*h);c.restore()
  // Fixed lettering from the December street photo.
  for(const [y,bg,fuel,digits,ink] of [[.521,'#15759c','REGULAR','269','#ff593d'],[.763,'#edb547','DIESEL','349','#40a967']]){
    c.fillStyle=bg;c.fillRect(0,h*y,w,.211*h)
    c.fillStyle='#202425';c.fillRect(.486*w,h*(y+.009),w*.491,.193*h)
    type(c,fuel,.241*w,h*(y+.112),.405*w,.057*h,fuel==='DIESEL'?'#245241':'#fff')
    type(c,digits,.695*w,h*(y+.115),.369*w,.152*h,ink,'bold 1em monospace')
    type(c,'9',.923*w,h*(y+.071),.075*w,.069*h,ink)
  }
}
function priceMast(m,b){
  const p=shift(b,-20.06,10.01,turn-.17)
  m.place(p)
  for(const x of [-.963,.963])m.box(x,0,0,.109,4.452,.149,steel)
  m.box(0,2.266,0,1.858,2.216,.217,iron,0,0,true)
  for(const a of [0,Math.PI]){
    m.place(shift(p,0,0,a))
    m.sign(0,3.367,.118,1.824,2.174,priceBoard)
  }
  m.place(b)
  m.box(-20.055,0,9.709,1.052,.148,4.088,paving,concrete)
  m.box(-19.719,.117,8.531,.394,1.341,.611,aluminum,5)
}

// Four parallel approaches pass across the narrow canopy, between and
// outside the three dispenser islands. The end signs face Old Mill Road.
const pumpRows=[-7.375,0,7.375]
function station(m,b,near){
  m.place(b)
  for(const [i,z] of pumpRows.entries()){
    dispenser(m,b,.695,z,2*i+1,near)
    if(!near){
      m.box(-.394,.119,z,.364,4.352,.367,0xc6c1b3)
      m.box(-1.303,.036,z,1.361,.172,1.174,paving,concrete)
      m.box(-1.346,.209,z,.63,.673,.651,iron)
      m.box(-1.346,.826,z,.699,.186,.714,black)
    }else{
      const {rod}=sculpture(m,0,z)
      for(const x of [-2.057,2.371]){
        const pts=[[-.362,.034],[-.362,.791],[-.232,.952],[.232,.952],[.362,.791],[.362,.034]]
        for(let j=1;j<pts.length;j++){
          const [u,y]=pts[j-1],[v,Y]=pts[j]
          rod([x,y,u],[x,Y,v],.046,.046,blue)
        }
      }
      for(const s of [-1,1]){
        m.box(s*2.418,4.276,z,.566,.084,.429,white,0,0,true)
        m.place(shift(b,-.401,z,s<0?Math.PI:0))
        m.sign(0,3.674,.191,.252,.351,{text:String(2*i+(s<0?2:1)),paper:'#275878'})
        m.place(b)
      }
    }
  }
  if(near)return
  priceMast(m,b)
  m.box(0,4.379,0,7.403,.941,20.713,blue,0,3,true)
  m.box(0,4.353,0,7.429,.172,20.739,gold,0,0,true)
  m.box(0,4.315,0,7.359,.057,20.686,cream,0,0,true)
  for(const s of [-1,1]){
    m.place(shift(b,0,10.36*s,s<0?Math.PI:0))
    m.sign(-2.788,4.927,.026,.742,.749,vee)
    m.place(shift(b,3.711*s,0,s*turn))
    m.sign(-7.946,4.926,.02,3.425,.689,valero)
    m.sign(-4.588,4.908,.023,3.282,.497,waveArt)
    m.sign(9.024,4.924,.021,.784,.749,vee)
  }
  m.place(b)
}
const canopy={
  x:-253.88,z:717.53,angle:.632,open:true,draw:station,
  collide(solid){
    for(const z of pumpRows)solid(.148,z,4.563,1.214)
    solid(-20.055,9.709,1.052,4.088)
  },
  plan({area}){
    area(0,0,13.128,24.639,0,0xb9b1a3,surface.stone,-.004)
  }
}

// The wash next door sits at a different angle to the mart. A short
// equipment room divides two pairs of open, drive-through bays.
const washBlue=0x667883,ash=0x62564f
function vacuum(m,x,near){
  if(!near){
    m.box(x,0,8.513,.968,.456,3.596,0x958979,concrete)
    m.box(x,.448,8.513,1.071,.096,3.666,paving)
    m.box(x,.531,8.513,.111,2.657,.111,steel)
    m.box(x,3.159,8.513,.771,.149,.229,iron)
    for(const s of [-1,1]){
      const z=8.508+s*.884
      m.box(x,.528,z,.686,1.099,.607,0xbbbdba)
      m.box(x,.545,z,.706,.52,.627,0xb1352a)
      m.box(x,1.479,z,.744,.203,.656,white)
      m.box(x,.985,z+.318,.398,.453,.046,iron)
      m.box(x+s*.766,.022,10.651,.136,.934,.137,white)
    }
    m.box(x,.023,10.712,.529,.526,.44,cream)
    m.box(x,.54,10.712,.591,.085,.501,black)
  }else{
    const {rod}=sculpture(m,x,8.51)
    for(const s of [-1,1]){
      const hose=[[.24*s,1.502,.92],[.661*s,1.433,.684],[.7*s,.632,.486],[.683*s,.494,-.376],[.548*s,1.204,-.693],[.291*s,1.31,-.834]]
      for(let j=1;j<hose.length;j++)rod(hose[j-1],hose[j],.043,.043,black)
      m.box(x+s*.27,3.113,8.513,.206,.068,.181,white,0,0,true)
    }
  }
}
function wash(m,b,near){
  m.place(b)
  if(!near){
    hip(m,0,0,26.578,8.467,2.877,1.973,ash,shingle,iron)
    m.box(0,-.011,0,4.793,2.736,7.895,washBlue)
    m.box(0,2.295,3.989,4.816,.336,.208,0xbab4a2,0,0,true)
    m.box(-.154,.021,3.976,1.033,2.154,.136,black)
    m.box(-.154,.032,4.056,.914,2.047,.067,washBlue)
    m.box(.204,.955,4.107,.123,.069,.054,aluminum)
    for(const s of [-1,1]){
      m.box(11.571*s,.007,0,.643,2.749,7.888,washBlue)
      m.box(6.932*s,.007,0,.761,2.749,7.888,washBlue)
      for(const x of [11.571*s,6.932*s])
        m.box(x,2.302,3.953,.837,.371,.188,0xc1bda9)
      m.box(s*7.853,4.788,0,.471,.41,.462,iron,5)
      hip(m,s*7.853,0,.709,.697,5.236,.307,ash,shingle,iron)
      m.box(s*12.558,0,.003,1.392,.181,7.927,white)
      shrub(m,s*12.538,2.815,.593,.841)
      m.box(s*1.002,.995,3.99,.289,.602,.109,steel)
      m.box(s*1.002,1.246,4.065,.347,.473,.065,s<0?white:0xa33832)
    }
    m.box(0,.014,17.52,4.121,.182,2.231,paving,concrete)
    m.box(0,.184,17.52,3.812,.043,1.994,0x938867,0,73)
    shrub(m,0,17.485,.882,1.028,.229)
  }
  for(const s of [-1,1]){
    vacuum(m,6.932*s,near)
    if(!near)continue
    for(const x of [6.932*s,11.564*s,2.395*s])m.box(x,.017,4.509,.114,.998,.115,white)
    for(const u of [-.176,.176]){
      const x=6.932*s+u
      m.box(x,.338,3.981,.321,1.709,.192,iron)
      m.box(x,.426,4.074,.291,1.505,.056,0x73a33c)
      m.box(x,1.056,4.101,.277,.501,.043,0xf6cb4e)
      m.box(x,.592,4.107,.204,.341,.044,black)
    }
    for(const x of [4.457*s,9.281*s]){
      m.box(x,.023,0,.244,.027,6.813,iron,0,5)
      m.box(x,2.604,-.826,1.428,.097,.174,0xffefc3,0,0,true)
      m.box(x,2.574,1.321,2.147,.09,.077,steel)
      const {rod}=sculpture(m,x,1.321)
      rod([s*1.012,2.606,0],[s*1.631,.81,.21],.028,.028,black)
      rod([s*1.631,.81,.21],[s*1.802,.656,.421],.028,.028,black)
      rod([s*1.802,.656,.421],[s*1.797,1.673,.668],.043,.043,steel)
    }
  }
}
const carWash={
  x:-290.22,z:732.16,angle:.44227,open:true,draw:wash,
  collide(solid){
    solid(0,0,4.794,8.117)
    solid(0,17.52,4.121,2.231)
    for(const s of [-1,1]){
      solid(11.948*s,0,1.477,7.899)
      solid(6.932*s,0,.779,8.147)
      solid(6.932*s,8.765,1.492,4.451)
      for(const x of [6.932*s,11.564*s,2.395*s])solid(x,4.509,.122,.122)
    }
  },
  plan({area}){
    area(2.876,5.287,35.114,27.821,0,0xb0a28c,surface.stone,-.008)
    area(.451,-9.629,29.687,9.044,0,0x898585)
  }
}

export const pearls=[market,canopy,carWash]
