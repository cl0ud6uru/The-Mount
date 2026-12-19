import {turn,shift,white,black,steel,iron,concrete,metal,brick,panes,entrance,
  courses,flat,vent,board,lantern,shrub,bollard} from './kit.js'
import {type} from './lettering.js'
import {surface} from '../pavement.js'
import {sculpture} from '../sissyPatio.js'

// 447 Oakbrooke Drive. The store and canopy fill the two rectangles inside
// the surveyed drive loop. The street number alone points further south.
const angle=2.3085
const sand=0xeadbc5,clay=0xa5684f,wood=0xa3633f,bronze=0x4b403e
const charcoal=0x36373b,cardinal=0xbc2933

function mark(c,w,h){
  c.save();c.scale(w/300,h/126)
  c.font='900 100px Arial';c.textAlign='center';c.textBaseline='middle'
  c.lineJoin='round';c.lineWidth=4;c.strokeStyle='#9e2426';c.strokeText('Wawa',151,82,286)
  c.fillStyle='#d82332';c.fillText('Wawa',151,79,286)
  c.beginPath()
  c.moveTo(111,9);c.quadraticCurveTo(152,10,180,29)
  c.quadraticCurveTo(196,11,243,2)
  c.bezierCurveTo(222,11,215,22,198,28)
  c.bezierCurveTo(207,29,232,21,241,23)
  c.lineTo(250,27);c.quadraticCurveTo(230,28,202,38)
  c.quadraticCurveTo(185,45,165,40);c.lineTo(137,36);c.lineTo(158,31)
  c.quadraticCurveTo(139,18,111,9)
  c.fillStyle='#f9a51b';c.fill()
  c.restore()
}
function siding(m,x,z,w,y,h){
  m.box(x,y,z,w,h,.103,wood,72)
  const n=Math.round(h/.217)
  for(let j=1;j<n;j++)m.box(x,y+h*j/n,z+.055,w,.018,.022,0x6b4232)
}
function cornice(m,x,z,w,h){
  m.box(x,h-.171,z,w,.214,.476,bronze,0,0,true)
  m.box(x,h+.043,z+.018,w+.154,.075,.566,charcoal)
}
function porch(m,x,z,w,d){
  m.box(x,3.352,z+d*.5,w,.226,d,charcoal,0,metal,true)
  m.box(x,3.585,z+d-.064,w+.061,.077,.153,steel)
  for(let k=-2;k<=2;k++)
    m.box(x+k*w*.183,3.315,z+d*.643,.261,.04,.259,0xfff0cf,0,0,true)
}
function glazing(m,x,z,w,n){
  panes(m,x,.623,z,w,2.727,n,bronze,1,85)
  m.box(x,2.537,z+.074,w,.061,.05,bronze)
  m.box(x,.498,z+.017,w+.131,.141,.266,0xd2c2ac)
}
const guardPosts=[-13.169,-10.862,-8.532,-6.223,-4.714,-1.595,.549,2.816,5.079,7.367,9.66,11.968]
const lights=[[-22.331,20.371],[22.337,20.731],[-22.985,-20.181],[22.14,-20.617],
  [-45.614,-12.415],[-44.68,26.347]]
function store(m,b,near){
  m.place(b)
  if(!near){
    // 5,915 sq ft. Low and high parapets wrap the wood-clad tower.
    flat(m,0,0,27.853,19.731,4.879,sand,62,bronze)
    m.box(0,.008,0,27.932,.565,19.793,clay,brick)
    m.box(0,.504,0,28.015,.113,19.886,0xc8b69d)
    m.box(-.818,4.411,8.388,25.142,1.186,3.062,sand,62)
    cornice(m,-.818,9.958,25.361,5.653)
    for(const [x,w,n] of [[-10.367,5.947,4],[4.616,7.543,5],[11.237,4.176,3]])
      glazing(m,x,9.993,w,n)
    // The tower projects above the entrance and the charcoal metal sunshade.
    m.box(-3.138,3.286,9.742,7.024,3.987,1.347,wood,72)
    siding(m,-3.138,10.427,7.026,3.607,3.522)
    cornice(m,-3.138,10.455,7.307,7.205)
    m.sign(-3.138,5.519,10.541,5.485,2.391,mark)
    for(const x of [-6.45,.172]){
      m.box(x,.059,10.071,.427,3.371,.724,clay,brick)
      m.box(x,.582,10.071,.489,.144,.762,0xc4b39e)
    }
    glazing(m,-3.138,10.026,5.994,6)
    entrance(m,-3.138,.106,10.144,2.111,2.721,bronze)
    m.sign(-3.138,3.015,10.124,.794,.186,{text:'447'})
    porch(m,.061,9.906,28.452,2.392)
    m.place(shift(b,-13.981,0,-turn))
    courses(m,0,.052,.018,19.699,4.76,clay)
    glazing(m,6.454,.112,5.596,4)
    glazing(m,-1.077,.112,6.615,5)
    entrance(m,2.546,.089,.237,1.811,2.773,bronze)
    siding(m,2.51,.131,8.62,3.421,2.785)
    cornice(m,2.51,.193,8.852,6.227)
    m.sign(2.509,4.87,.22,4.147,1.833,mark)
    porch(m,2.466,.105,15.59,1.902)
    m.place(shift(b,13.98,0,turn))
    courses(m,0,.035,.022,19.649,4.79,clay)
    glazing(m,-6.82,.108,4.861,3)
    porch(m,-6.81,.113,5.769,1.354)
    m.place(shift(b,0,-9.919,Math.PI))
    courses(m,0,.071,.022,27.767,4.684,clay)
    for(const x of [-9.19,3.221])m.box(x,.024,.134,1.294,2.437,.183,bronze,68)
    for(const x of [-12.249,-5.132,5.175,12.249])m.box(x,3.156,.149,.594,.247,.271,iron)
    m.place(b)
    for(const x of [-8.051,-1.921,4.296,9.626])vent(m,x,5.022,-4.941,2.847,1.962,.774)
    return
  }
  for(const x of guardPosts)bollard(m,x,12.033,white)
  for(const z of [-3.902,-1.897,.823,4.188,6.394,8.606])bollard(m,-15.802,z,white)
  for(const [x,z] of lights)lantern(m,x,z,7.228,true)
  for(const x of [-11.37,-9.686,6.934,8.468])m.box(x,.077,10.688,.621,.936,.583,0x585255,5)
  for(const x of [-12.117,-8.043,2.86,11.81]){
    m.box(x,3.973,10.122,.291,.261,.17,iron)
    m.box(x,3.952,10.189,.176,.057,.164,0xfff0d9)
  }
  m.place(shift(b,-14.076,0,-turn))
  for(const x of [-8.119,-6.793]){
    m.box(x,.04,.646,1.289,1.904,1.046,white)
    board(m,x,1.193,1.166,1.183,1.04,{text:'ICE',sub:'BAGGED',paper:'#285782'},white,.088)
  }
  m.place(b)
  for(const x of [7.967,13.791])m.box(x,.047,-16.571,.198,2.29,5.183,clay,brick)
  m.box(10.866,.047,-14.023,5.882,2.299,.19,clay,brick)
  m.box(10.869,.089,-19.073,5.762,2.192,.101,bronze,metal)
  for(let i=0;i<9;i++)shrub(m,-44.136,-5.141+2.71*i,.923,.667)
  for(let i=0;i<7;i++)shrub(m,17.678,-11.133+3.438*i,1.112,.782)
}
const shop={x:333.15,z:-611.57,angle,draw:store,
  newFootprint:{name:'Wawa',type:'shop',w:27.853,d:19.731,height:7.32,roofColor:bronze},
  plan({area,walk,lawn,row,tree}){
    area(-11.283,-.876,81.688,58.846)
    area(-41.612,6.162,31.706,48.691)
    area(-27.194,-25.226,40.558,8.417)
    area(-57.129,34.491,8.027,24.964,-.473)
    area(-52.871,6.491,7.914,40.509,.011)
    walk(0,11.167,29.907,2.892)
    walk(-15.119,.732,2.61,21.928)
    walk(14.913,4.389,2.15,12.579)
    walk(.704,-10.72,29.583,1.879)
    row(-10.875,15.462,3,0,[0],2.882,2)
    row(6.31,15.512,6,0,[2,4,5],2.885,0)
    row(-19.462,.898,7,turn,[1,5,6],2.864,3)
    row(-34.68,2.018,12,turn,[1,2,6,9],2.973)
    row(-3.166,-16.937,6,Math.PI,[0,2],2.95)
    lawn(-43.911,6.211,3.528,27.229)
    lawn(17.89,-.813,3.99,23.988)
    for(const z of [-5.002,6.892,17.321])tree(-44.188,z,4.292)
    tree(17.958,-10.196,4.471)
  },
  collide(solid,post){
    for(const x of guardPosts)post(x,12.033,.101)
    for(const z of [-3.902,-1.897,.823,4.188,6.394,8.606])post(-15.802,z,.101)
    for(const [x,z] of lights)post(x,z,.264)
    for(const x of [-11.37,-9.686,6.934,8.468])solid(x,10.688,.621,.583)
    solid(-14.741,-7.466,1.122,2.643)
    solid(10.869,-16.538,6.051,5.238)
  }}
function terminal(c,w,h){
  c.save();c.scale(w/125,h/111)
  c.fillStyle='#303132';c.fillRect(0,0,125,111)
  c.fillStyle='#939ca1';c.fillRect(6,7,70,64)
  c.fillStyle='#e5dfd2';c.fillRect(14,12,54,54)
  c.save();c.translate(17,21);mark(c,48,21);c.restore()
  type(c,'Welcome',41,52,44,9,'#29272b')
  c.fillStyle='#b9b6b0';c.fillRect(85,16,32,7)
  for(let i=0;i<12;i++)c.fillRect(87+i%3*10,31+10*Math.floor(i/3),8,7)
  for(const [j,n] of ['87','89','93'].entries()){
    c.fillStyle='#edca41';c.fillRect(9+j*37,79,32,25)
    type(c,n,25+j*37,92,22,17,'#2b2524')
  }
  c.restore()
}
function pump(m,b,x,z,i,near){
  if(!near){
    m.box(x,.108,z,.766,1.941,1.289,black)
    m.box(x,.252,z,.794,.573,1.288,cardinal)
    m.box(x,1.83,z,.867,.48,1.502,white)
    m.box(x,2.273,z,.919,.146,1.538,cardinal)
    return
  }
  for(const s of [-1,1]){
    m.place(shift(b,x,z,s*turn))
    m.sign(0,1.348,.397,.843,.746,terminal)
    m.sign(-.509,2.052,.449,.326,.308,{text:String(i+(s+1)/2),paper:'#b21023'})
    m.sign(.167,2.052,.449,.817,.34,mark)
    m.box(.504,1.124,.406,.085,.315,.095,iron)
    m.box(.511,1.196,.445,.112,.093,.056,i<5?0x26865c:0xaa2032)
    const {rod}=sculpture(m,0,0)
    const path=[[.566,1.897,.34],[.755,1.754,.356],[.834,.781,.381],
      [.723,.482,.392],[.56,.555,.407],[.497,1.103,.445]]
    for(let j=1;j<path.length;j++)rod(path[j-1],path[j],.019,.019,black,4)
  }
  m.place(b)
}
// 8 double-sided dispensers. The circulation roads cross the forecourt at
// z=-14 and z=14. All supports sit on the four raised islands between them.
const islands=[-15.264,-5.088,5.088,15.264]
const marker=[-35.112,10.226,-1.411]
function fuelTower(m,b){
  const [x,z,a]=marker
  m.place(shift(b,x,z,a))
  m.box(0,.015,0,3.633,1.175,1.111,clay,brick)
  m.box(0,1.19,0,3.73,.167,1.172,sand)
  m.box(0,1.343,0,3.386,1.446,.677,bronze)
  m.box(0,2.782,0,3.523,1.641,.738,white)
  for(const s of [0,Math.PI]){
    m.place(shift(b,x,z,a+s))
    m.sign(0,3.611,.384,3.062,1.279,mark)
    m.sign(0,2.371,.364,3.073,.632,{text:'GASOLINE',paper:'#ab2934'})
    m.sign(0,1.713,.364,3.073,.576,{text:'DIESEL',paper:'#25674d'})
  }
  m.place(b)
}
// Paired red discs above the pumps in the Oakbrooke sunset view.
// Share one transparent tile across both faces of every crossbar.
function islandMarkers(c,w,h){
  c.fillStyle='#bc2933'
  for(const x of [h/2,w-h/2]){
    c.beginPath()
    c.arc(x,h/2,h*.48,0,2*Math.PI)
    c.fill()
  }
}
function fuel(m,b,near){
  m.place(b)
  if(!near){
    m.box(0,4.961,0,40.732,.332,17.876,0xc2beb7,0,3,true)
    m.box(0,5.287,0,40.844,1.14,17.984,white)
    m.box(0,5.151,0,40.871,.148,18.014,cardinal)
    m.box(0,6.398,0,40.91,.139,18.083,steel)
    for(const a of [0,Math.PI]){
      m.place(shift(b,0,0,a))
      m.sign(-13.19,5.872,9.036,3.217,1.119,mark)
      m.sign(13.19,5.872,9.036,3.217,1.119,mark)
    }
    for(const a of [-turn,turn]){
      m.place(shift(b,0,0,a))
      m.sign(0,5.875,20.477,3.239,1.121,mark)
    }
    m.place(b)
    fuelTower(m,b)
  }
  for(const [j,x] of islands.entries()){
    if(!near)m.box(x,.006,0,1.433,.169,12.065,0xbfbab0,concrete)
    for(const s of [-1,1]){
      const z=4.58*s,column=2.361*s
      if(!near){
        m.box(x,.141,column,.646,2.158,.646,clay,brick)
        m.box(x,2.282,column,.704,.107,.704,sand)
        m.box(x,2.367,column,.378,2.661,.378,white)
      }else{
        m.box(x,2.884,column,1.031,.062,.056,iron)
        for(const a of [0,Math.PI]){
          m.place(shift(b,x,column,a))
          m.sign(0,2.915,.034,1.421,.393,islandMarkers)
        }
        m.place(b)
        for(const u of [-2.681,2.681])m.box(x+u,4.889,z,.95,.082,.731,white,0,0,true)
        m.box(x,.173,s*1.327,.758,.912,.529,iron)
        m.box(x,1.091,s*1.327,.797,.12,.563,black)
        bollard(m,x,5.769*s,white,.168)
      }
      pump(m,b,x,z,1+4*j+(s>0?2:0),near)
    }
  }
}
const canopy={x:361.37,z:-637.395,angle,open:true,draw:fuel,
  newFootprint:{type:'roof',w:40.91,d:18.083,height:6.537,roofColor:white},
  plan({area,lawn}){
    area(0,.891,62.093,39.051)
    area(-35.266,20.568,8.716,30.202,-.981)
    area(0,0,42.154,14.151,0,0xb6b1a6,surface.stone,-.003)
    lawn(-35.112,10.226,4.174,7.437)
    lawn(1.283,20.063,50.891,1.843)
  },
  collide(solid){
    for(const x of islands)solid(x,0,1.023,11.783)
    solid(marker[0],marker[1],3.641,1.137,marker[2])
  }}
export const wawa=[shop,canopy]
