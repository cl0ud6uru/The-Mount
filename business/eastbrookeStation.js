// 156 Eastbrooke Pointe Drive. Ten 1,248 ft² suites face the access road.
// The corners line up with the views from Old Mill Road and Hardy Lane.
import {shift,turn,flat,vent,board,lantern,entrance,panes,courses,stone,
  black,iron,steel,white,metal,shrub} from './kit.js'
import {type} from './lettering.js'
import {sculpture} from '../sissyPatio.js'
import {surface} from '../pavement.js'

const bay=26*.3048,half=5*bay,front=24*.3048
const suite=n=>(n-5.5)*bay
const sand=0xd7b994,edge=0xe4cba5,oak=0x847662,groove=0x63594e,bronze=0x302c29
const rock=0xbaa18c,sill=0xc5b59f,cap=0x413c39,charcoal=0x29282a

function toms(c,w,h){
  c.save();c.scale(w/440,h/136)
  c.fillStyle='#3c251c';c.beginPath();c.roundRect(8,14,423,111,14);c.fill()
  c.lineWidth=3;c.strokeStyle='#e37939';c.stroke()
  c.translate(60,66);c.rotate(-.154)
  c.fillStyle='#f17b35';c.beginPath()
  c.moveTo(-27,-28);c.lineTo(27,-28);c.lineTo(20,43);c.lineTo(-20,43)
  c.closePath();c.fill()
  c.fillStyle='#fff4d7';c.fillRect(-31,-30,62,8);c.fillRect(-26,-37,52,9)
  c.beginPath();c.arc(0,6,18,0,2*Math.PI);c.fill()
  c.fillStyle='#06969e';c.beginPath();c.arc(0,6,15,0,2*Math.PI);c.fill()
  type(c,'T',0,7,23,21,'#fff5d8','italic bold 1em Georgia')
  c.restore()
  type(c,'Travelin’ Tom’s',w*.592,h*.364,w*.706,h*.409,'#fff7df','italic bold 1em Georgia')
  type(c,'C O F F E E   S H O P',w*.596,h*.728,w*.599,h*.201,'#5fdade')
}
function verizon(c,w,h){
  for(const [x,y,ink] of [[.51,.566,'#61242a'],[.492,.489,'#d92330']])
    type(c,'verizon',w*x,h*y,w*.957,h*.876,ink)
}
function venus(c,w,h){
  for(const [k,a,b] of [[.029,'#624741','#523937'],[0,'#fffaf0','#fff6ee']]){
    type(c,'V E N U S',w*(.5+k*.4),h*(.329+k),w*.945,h*.508,a,'1em Georgia')
    type(c,'NAILS & SPA',w*(.5+k*.4),h*(.81+k),w*.728,h*.254,b)
  }
}
function coming(c,w,h){
  c.fillStyle='#9c232d';c.fillRect(0,0,w,h)
  type(c,'COLD STONE',w*.5,h*.238,w*.808,h*.235,'#ffebbc','bold 1em Georgia')
  type(c,'C R E A M E R Y',w*.5,h*.454,w*.43,h*.117,'#ffebbc')
  c.fillStyle='#fff5e1';c.fillRect(0,h*.607,w,h*.349)
  type(c,'COMING SOON',w*.5,h*.782,w*.91,h*.245,'#812331')
}

// The corner storefronts wrap around the ends. The center pair share a
// single wide parapet. Only the exposed siding gets the vertical ribs.
function parapet(m,x,z,w,base=4.391){
  m.box(x,base,z,w,7.168-base,.678,sand)
  m.box(x,6.912,z,w+.109,.239,.768,edge)
  m.box(x,7.129,z,w+.143,.091,.804,cap)
}
function ribs(m,x,z,w,y,h){
  const n=Math.round(w/.561)
  for(let i=1;i<n;i++)m.box(x+(i/n-.5)*w,y,z,.032,h,.044,groove)
}
function pier(m,x,z,h=4.425){
  m.box(x,.018,z,1.029,.921,.679,sill,stone)
  m.box(x,.881,z,1.048,h-.868,.695,rock,stone)
  courses(m,x,.936,z+.353,1.048,h-.943,rock,stone,1.04)
  m.box(x,.882,z,1.089,.084,.743,sill)
}
function canopy(m,x,z,w,depth){
  m.box(x,3.192,z+depth*.5,w,.116,depth,charcoal,0,metal,true)
  m.box(x,3.169,z+depth,w,.174,.104,black)
}
function suspension(m,x,z,reach){
  const {rod}=sculpture(m,x,z)
  rod([0,4.325,.158],[0,3.294,reach-.091],.022,.022,charcoal,4)
  m.box(x,4.266,.174+z,.116,.134,.107,bronze)
}
// The middle pair and the two end bays have transoms over the shades.
// At suites 3 and 8 the sand-colored panel drops to the shade instead.
const transom=n=>n===1||n===5||n===6||n===10
const shadeDepth=n=>transom(n)?1.46:1.023
function storefront(m,n){
  const x=suite(n),w=bay-1.024
  const top=transom(n)?4.395:3.196
  panes(m,x,.107,front+.066,w,top-.107,5,bronze,1,n===10?83:n===9?85:n===8?84:81)
  canopy(m,x,front,w+.074,shadeDepth(n))
  for(const y of [.826,2.482,3.169])
    m.box(x,y,front+.123,w,.056,.052,bronze)
  entrance(m,x,.046,front+.164,1.162,2.414,bronze,false)
  m.sign(x,2.781,front+.213,.628,.321,{text:'156',sub:'SUITE '+n})
  if(n===3||n===8)parapet(m,x,front+.144,bay+.935,3.196)
  else if(!transom(n)){
    m.box(x,3.305,front+.083,bay,3.188,.154,oak)
    if(n===9){
      for(let i=1;i<18;i++)m.box(x,3.314+i*.17,front+.171,bay-.13,.021,.025,groove)
    }else ribs(m,x,front+.169,bay,3.319,3.01)
  }
}
function facade(m){
  const z=front
  for(let i=0;i<=10;i++){
    const x=(i-5)*bay
    pier(m,x+(i===0?.44:i===10?-.44:0),z+.111)
  }
  for(let n=1;n<=10;n++)storefront(m,n)
  for(const n of [1,10])parapet(m,suite(n),z+.144,bay+.935)
  parapet(m,0,z+.144,bay*2+.958)
  m.box(0,6.331,z+.077,half*2,.224,.287,edge)
  m.sign(suite(8),5.576,z+.502,4.428,1.467,venus)
  m.sign(suite(9),4.802,z+.234,4.33,1.207,verizon)
  m.sign(suite(10),5.638,z+.507,5.314,1.643,toms)
  m.sign(suite(1)-1.859,1.856,z+.176,2.251,.981,coming)
}

function endWall(m,b,s){
  m.place(shift(b,s*half,0,s*turn))
  const x=-s*(front-2.45)
  m.box(0,.01,.038,front*2,.851,.151,sill,stone)
  m.box(s*2.485,.832,.069,front*2-4.97,5.619,.148,oak)
  ribs(m,s*2.485,.152,front*2-4.97,.844,5.555)
  m.box(s*2.485,4.011,.162,front*2-4.97,.057,.071,groove)
  m.box(0,6.329,.077,front*2,.224,.287,edge)
  m.box(-s*front,.018,.064,.741,4.401,.564,rock,stone)
  pier(m,-s*(front-4.537),.089)
  panes(m,x,.073,.121,3.29,4.328,3,bronze,1,s>0?83:81)
  for(const y of [.826,2.482,3.169])m.box(x,y,.182,3.321,.059,.044,bronze)
  parapet(m,x,.113,5.719)
  canopy(m,x,0,3.696,.982)
  for(const k of [-1,1])suspension(m,x+1.408*k,0,.972)
  m.box(s*.197,4.657,.231,.354,.34,.245,charcoal)
  m.box(s*.197,4.618,.266,.312,.068,.196,white)
  if(s>0){
    // Sliding pickup window overlooking the one-way coffee lane on KY 44.
    panes(m,5.074,.985,.18,1.417,1.288,2,bronze)
    m.box(5.074,.941,.319,1.517,.076,.502,steel)
  }
}
function back(m,b,near){
  m.place(shift(b,0,-front,Math.PI))
  if(!near){
    m.box(0,.019,.041,half*2,.82,.138,sill,stone)
    m.box(0,4.038,.076,half*2,.067,.051,groove)
    for(let i=0;i<10;i++){
      const x=(i-4.5)*bay
      m.box(x,.853,.017,bay,5.523,.078,oak,metal)
      m.box(x,.026,.11,1.188,2.356,.201,bronze)
      m.box(x,.082,.217,1.044,2.238,.033,0x98876d)
      m.box(x,2.699,.165,.372,.168,.244,iron)
      m.box(x+2.841,.025,.186,.154,6.502,.176,groove)
    }
    return
  }
  for(let i=0;i<10;i++){
    const x=(i-4.5)*bay
    m.box(x+.379,1.109,.269,.176,.047,.081,steel)
    m.box(x,2.653,.161,.317,.055,.239,white)
    m.box(x-2.178,.042,.167,.091,2.75,.078,steel)
    m.box(x-2.178,1.141,.264,.361,.714,.259,0x9c9c96)
    m.sign(x,1.733,.249,.239,.163,{text:String(10-i)})
  }
}

const lights=[[-33.683,30.396],[-5.141,30.373],[29.162,30.367],
  [53.781,3.884],[-63.363,15.917],[-58.429,-17.577]]
const bluePosts=[[-21.303,10.338],[21.303,10.338]]
// On the grass between the outer parking row and the Hardy Lane crossing.
const hydrant=[44.35,32.13]
function cornerHydrant(m){
  const {rod}=sculpture(m,...hydrant)
  const red=0xba2719,cap=0xde3727
  rod([0,.006,0],[0,.835,0],.147,.126,red,8)
  rod([0,.783,0],[0,.851,0],.172,.172,cap,8)
  rod([0,.851,0],[0,.976,0],.15,.046,cap,8)
  rod([-.276,.588,0],[.276,.588,0],.093,.093,cap,6)
  rod([0,.479,.097],[0,.479,.253],.098,.081,iron,6)
}
function enclosure(m){
  for(const s of [-1,1])m.box(50.127,.02,-4.527+2.82*s,4.482,1.868,.232,0xb4afa1,stone)
  m.box(52.264,.02,-4.527,.234,1.869,5.631,0xb4afa1,stone)
  m.box(47.978,.051,-4.527,.101,1.754,5.469,groove,metal)
  for(const z of [-7.291,-4.527,-1.768])m.box(47.904,.021,z,.087,1.86,.111,iron)
}
function station(m,b,near){
  m.place(b)
  if(!near){
    flat(m,0,0,half*2,front*2,6.464,oak,0,cap)
    facade(m)
    for(const n of [1,3,5,8,9,10])vent(m,suite(n),6.592,-2.583,2.092,1.574,.611)
    for(const [x,z]of lights)lantern(m,x,z,7.164)
    enclosure(m)
    for(const s of [-1,1])endWall(m,b,s)
  }else{
    cornerHydrant(m)
    for(let n=1;n<=10;n++){
      const x=suite(n)
      if(transom(n))for(const k of [-1,1])suspension(m,x+k*2.851,front,shadeDepth(n))
      m.box(x,3.149,front+shadeDepth(n)*.66,.286,.061,.249,white,0,0,true)
    }
    for(let i=0;i<=10;i++){
      const x=(i-5)*bay+(i===0?.44:i===10?-.44:0)
      m.box(x,1.763,front+.503,.193,.645,.142,iron)
      m.box(x,1.809,front+.594,.127,.558,.069,0xffedce)
    }
    for(const x of [-26.364,-1.523]){
      m.sign(x,1.725,front+.151,1.086,.697,
        {text:'FOR LEASE',sub:'EASTBROOKE STATION',paper:'#294363',ink:'#f9f9ef',border:'#ffffff'})
    }
    m.sign(suite(10)-1.397,1.741,front+.157,1.114,.456,{text:'COFFEE',paper:'#206971',ink:'#fff3de',border:'#e7e0cd'})
    m.sign(suite(9)+1.387,1.924,front+.151,1.048,1.439,{text:'5G',paper:'#be2c2b',ink:'#fff'})
    for(const [x,z]of bluePosts){
      m.box(x,.017,z,.048,1.778,.05,steel)
      board(m,x,1.737,z,.333,.476,{text:'P',paper:'#295887',border:'#f5f5fa'},steel,.053)
    }
    for(const x of [-34.958,-32.463,-5.317,-3.164,27.999,30.441])
      shrub(m,x,29.353,.514,.434,.026)
  }
  back(m,b,near)
}

const shops={
  x:1068.02,z:-540.66,angle:-.249,draw:station,
  newFootprint:{name:'Eastbrooke Station',type:'shop',w:half*2,d:front*2,height:6.464,roofColor:0xb9b4aa},
  collide(wall,post){
    post(...hydrant,.17)
    for(const [x,z]of lights)post(x,z,.271)
    for(const [x,z]of bluePosts)post(x,z,.049)
    wall(50.127,-4.527,4.558,5.888)
    wall(half+.294,-5.074,.577,1.507)
    for(let i=0;i<=10;i++)wall((i-5)*bay,.219+front,1.035,.493)
    for(const s of [-1,1])wall(s*(half+.176),front-4.537,.557,1.044)
  },
  plan({area,row,walk,lawn,tree}){
    const asphalt=0x6c6968
    area(-4.595,5.716,117.435,49.152,0,asphalt)
    // From the two Eastbrooke cuts and the pickup exit onto Old Mill.
    area(-43.812,33.77,7.99,10.301,0,asphalt)
    area(14.242,34.721,8.038,14.361,0,asphalt)
    area(66.775,-12.554,28.038,7.274,0,asphalt)
    walk(0,8.932,half*2+.744,3.252)
    walk(0,-7.921,half*2+.724,1.249)
    for(const s of [-1,1]){
      walk(s*(half+.435),.026,.872,15.124)
      walk(s*(half+1.211),11.994,2.659,7.827)
    }
    // 92 outlined stalls. The paired accessible bays open on the front walk.
    row(-19.404,13.408,12,Math.PI,[0,2,5,8,10],2.874,6)
    row(18.218,13.408,13,Math.PI,[1,4,7,11],2.874,5)
    row(-20.117,27.364,9,0,[1,3,7],2.817)
    row(3.011,27.364,5,0,[0,3],2.817)
    row(23.496,27.364,3,0,[1],2.817)
    row(38.792,27.364,5,0,[0,2],2.817)
    row(-5.33,-11.307,23,0,[1,6,7,17,20],2.849)
    row(-48.795,1.821,11,turn,[1,4,7],2.855)
    row(-60.605,1.821,11,-turn,[4,6],2.855)
    // Striped no-parking shoulder beside the coffee pickup lane.
    for(const x of [45.883,48.494])area(x,6.446,.116,8.158,0,white,surface.paint,.006)
    for(let i=0;i<7;i++)
      area(47.189,3.048+i*1.126,2.893,.117,.473,white,surface.paint,.007)
    lawn(-34.59,28.693,3.101,7.979)
    lawn(-5.731,28.693,2.987,7.979)
    lawn(29.167,28.708,4.038,7.989)
    lawn(-63.433,18.662,2.581,3.36)
    lawn(54.517,6.751,5.366,25.196)
    lawn(-1.314,13.371,1.282,5.313)
    walk(-25.371,33.406,69.452,1.352)
    walk(19.767,35.074,21.721,1.393,-.151)
    tree(-64.975,24.183,4.156)
    tree(-33.759,32.048,3.801)
  }
}

export const eastbrookeStation=[shops]
