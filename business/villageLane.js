import {turn,shift,white,black,iron,steel,brick,metal,concrete,flat,hip,panes,
  entrance,courses,awning,bollard,board,lantern,shrub,vent,fence} from './kit.js'
import {type} from './lettering.js'
import {sculpture} from '../sissyPatio.js'
import {surface} from '../pavement.js'

const red=0xc82d39,slate=0x574f4b,cream=0xe0cdb4,stone=0xc39d7a
function oil(c,w,h){
  c.save();c.scale(w/168,h/121)
  c.fillStyle='#a52028';c.fillRect(3,42,162,77)
  c.fillStyle='#d62c38';c.fillRect(3,42,162,49)
  for(const [color,path] of [
    ['#e33640',[[21,2],[63,2],[103,60],[65,60]]],
    ['#21367e',[[65,60],[106,2],[148,2],[106,60]]],
    ['#1751bb',[[86,32],[106,2],[148,2],[126,32]]],
    ['#5c293e',[[45,34],[85,34],[65,59]]]]){
    c.beginPath();for(const [x,y] of path)c.lineTo(x,y)
    c.fillStyle=color;c.fill()
  }
  type(c,'Valvoline',84,75,142,24)
  type(c,'Instant Oil Change',84,106,144,13)
  c.restore()
}

// The imported rectangle marks one bay. The access lane from Dakota Court
// follows the centre bay, 0.8 m right of that survey point in this frame.
const bays=[-3.177,.8,4.777],posts=[-1.189,2.789]
const serviceLamps=[[-7.79,20.671],[10.813,-14.127],[14.147,21.95]]
// Match both endpoints to the existing Stock Yards stretch of the highway fence.
const villageRail=[-7.11,-29.04,52.859,.1625]
const gymRail=[-12.66,44.341,53.618,-.0698]
const stationRail=[-21.856,4.829,45.464,-turn+.0196]
function roadside(m,b,[x,z,w,a]){
  m.place(shift(b,x,z,a))
  fence(m,0,0,w,1.291,0x252422,3)
  m.place(b)
}
function serviceLane(m,x,i){
  m.box(x,.017,0,3.181,.054,10.771,0xb0a9a3,concrete)
  m.box(x,.071,.086,1.024,.021,7.944,0x413d40,5)
  for(const sign of [-1,1]){
    const u=x+sign*.579
    m.box(u,.072,.043,.119,.088,8.387,0xf7c937)
    m.box(x+sign*1.434,3.748,0,.071,.134,10.158,iron,0,0,true)
    for(const z of [-2.525,2.525])
      m.box(x+sign*1.047,3.841,z,.14,.049,1.741,0xfff6de,0,0,true)
    m.box(x,3.647,sign*5.151,3.177,.237,.359,steel,5,0,true)
    m.box(x,3.81,sign*3.61,3.124,.057,2.785,0xc9c7c1,0,0,true)
  }
  m.box(x,3.542,5.428,3.23,.331,.16,red)
  board(m,x-1.327,3.704,5.554,.611,.355,
    {text:String(i+1),font:'italic 900 1em Arial',paper:'#273455'},iron,.052)
  // A pair of fluid stations against the side of each work bay.
  for(const z of [-2.732,2.743]){
    m.box(x+1.581,.104,z,.331,1.062,1.192,0x274176,5)
    m.box(x+1.581,1.153,z,.352,.099,1.259,red)
    m.box(x+1.681,1.21,z,.067,1.624,.499,steel,5)
    m.box(x+1.566,1.356,z,.146,.369,.229,black)
  }
}
function valvoline(m,b,near){
  m.place(b)
  if(!near){
    m.box(-8.214,-.041,0,6.902,4.251,10.742,stone,brick)
    m.box(7.721,-.041,0,2.648,4.251,10.742,stone,brick)
    m.box(-1.31,3.951,0,20.711,.411,10.743,stone,brick,0,true)
    hip(m,-1.31,0,21.692,11.721,4.382,2.078,0x8d8272,1,slate)
    for(const x of posts)for(const s of [-1,1])
      m.box(x,.014,s*4.845,.799,3.976,1.046,stone,brick)
    for(const [i,x] of bays.entries())serviceLane(m,x,i)
    for(const x of [-8.219,7.721]){
      const w=x<0?6.878:2.619
      courses(m,x,.012,5.382,w,4.143,stone)
      m.box(x,.018,5.411,w,.438,.114,slate)
    }
    entrance(m,7.651,.091,5.477,.995,2.32,cream,false)
    // Tall office on the Village Lane corner with signs on two elevations.
    m.box(-9.378,3.847,-3.093,4.669,3.572,4.729,cream,62)
    for(const u of [-11.538,-7.215])for(const v of [-5.342,-.866])
      m.box(u,.01,v,.413,7.512,.411,stone,brick)
    hip(m,-9.38,-3.093,5.63,5.654,7.646,1.046,0x897c6d,1,slate)
    for(const [x,z,a] of [[-9.382,-5.514,Math.PI],[-11.767,-3.07,-turn]]){
      m.place(shift(b,x,z,a))
      m.sign(0,5.99,.117,2.648,1.994,oil)
      awning(m,0,3.332,.097,3.761,1.023,.871,0x928564)
      if(a===Math.PI){
        panes(m,0,.728,.081,3.351,2.376,3,steel,3)
        entrance(m,.029,.097,.158,1.086,2.617,steel,false)
      }
    }
    m.place(shift(b,0,0,Math.PI))
    courses(m,-7.72,.023,5.383,2.62,4.149,stone)
    for(const x of [-2.789,1.189])m.sign(x,1.618,5.413,.389,.553,
      {text:'EXIT',sub:'ONLY',paper:'#b12d33'})
    m.place(b)
    // Return panels screen the refuse bin from vehicles waiting in line.
    for(const x of [-10.944,-5.56])m.box(x,.026,19.079,.146,2.286,3.924,0x78695a,metal)
    m.box(-8.252,.023,21.034,5.542,2.29,.138,0x76675b,metal)
    m.box(-8.27,.049,18.762,3.77,1.571,1.963,0x4f5349)
    roadside(m,b,villageRail)
    return
  }
  for(const x of [-4.766,-1.196,2.791,6.37])bollard(m,x,5.773,red)
  for(const x of posts)board(m,x,.798,6.069,.743,.981,
    {text:'OIL',sub:'CHANGE',paper:'#243f73',border:'#f8bf4b'},iron)
  for(const [x,z] of serviceLamps)lantern(m,x,z,6.951)
}
const oilShop={x:-43.75,z:-1099.61,angle:-.96449,rotation:-.109,
  outline:[-1.31,0,20.71,10.74],open:true,draw:valvoline,
  plan({area,walk,row,lawn,tree}){
    area(-2.818,-.489,32.731,35.963)
    area(-.544,18.025,30.798,17.684)
    area(-2.983,-18.293,22.073,10.976)
    area(-22.244,-15.62,23.867,7.479)
    area(.144,33.565,7.771,25.44,.136)
    walk(-9.14,-6.298,6.917,1.99)
    walk(-12.567,.043,1.947,11.992)
    for(const x of bays)area(x,2.217,3.814,21.17,0,0xb4afa6,surface.stone,-.006)
    row(-4.876,-20.556,3,.004,[0,1,2],2.871)
    lawn(-9.047,26.202,11.911,2.538)
    tree(-9.527,26.114,4.067)
    for(const x of [-26.445,-9.43,7.31])tree(x,-32.633-.164*x,5.238)
  },
  collide(solid,post){
    solid(-8.214,0,6.902,10.742)
    solid(7.721,0,2.648,10.742)
    for(const x of posts){
      for(const s of [-1,1])solid(x,s*4.845,.799,1.046)
      solid(x,6.069,.743,.16)
    }
    for(const x of bays)for(const z of [-2.732,2.743])solid(x+1.581,z,.353,1.221)
    for(const x of [-4.766,-1.196,2.791,6.37])post(x,5.773,.104)
    solid(-8.252,19.079,5.524,4.041)
    for(const [x,z] of serviceLamps)post(x,z,.264)
    solid(villageRail[0],villageRail[1],villageRail[2],.16,villageRail[3])
  }}

// The original gym occupies the left cream end cap and the row of
// windows behind the treadmills. Suite 2 has since become Aptiva Health.
function gymName(c,w,h){
  c.save();c.scale(w/261,h/89)
  c.lineCap='round';c.lineJoin='round'
  for(const [d,color] of [[3,'#282434'],[0,'#e3dbee']]){
    c.save();c.translate(d,d)
    type(c,'ANYTIME',154,25,198,39,color,'bold 1em Arial')
    type(c,'F I T N E S S',154,66,197,32,color,'bold 1em Arial')
    c.restore()
  }
  c.strokeStyle='#4f4266';c.lineWidth=8;c.fillStyle='#756198'
  c.beginPath();c.arc(40,13,8,0,2*Math.PI);c.fill()
  c.beginPath();c.moveTo(10,32);c.lineTo(14,21);c.lineTo(31,29);c.lineTo(39,41);c.lineTo(51,38)
  c.moveTo(31,29);c.lineTo(19,49);c.lineTo(35,53);c.lineTo(29,78)
  c.moveTo(19,49);c.lineTo(10,58);c.lineTo(4,48);c.stroke()
  c.restore()
}
function healthName(c,w,h){
  c.save();c.scale(w/270,h/92)
  c.fillStyle='#1e4273';c.beginPath();c.moveTo(4,65);c.lineTo(35,10)
  c.lineTo(65,65);c.lineTo(51,65);c.lineTo(35,36);c.lineTo(18,65);c.fill()
  c.fillStyle='#317fb1';c.fillRect(27,56,15,9)
  type(c,'Aptiva Health',167,37,193,37,'#1e4273')
  type(c,'ORTHOPEDICS',165,72,169,16,'#276896')
  c.restore()
}
const ash=0xd8cebb,green=0xa3ad84
const glassBays=[-13.874,-8.311,-2.724,2.92,8.448,16.063]
const gymLights=[[-17.717,34.817],[4.841,31.074],[18.443,-21.147]]
function anytime(m,b,near){
  m.place(b)
  if(!near){
    flat(m,0,0,37.535,25.7,6.081,green,62,white)
    m.box(0,5.852,12.859,37.613,.127,.233,white)
    for(const [x,w] of [[-14.544,8.612],[14.695,8.294]]){
      m.box(x,.008,11.498,w,7.276,3.083,ash,62)
      m.box(x,6.989,11.522,w+.176,.137,3.247,0xd7d1c5)
      m.box(x,7.129,11.532,w+.316,.167,3.456,white)
    }
    for(const x of [-5.523,.094,5.717])m.box(x,.017,12.922,.441,5.829,.163,green)
    for(const [i,x] of glassBays.entries()){
      const end=i===0||i===5,z=end?13.095:12.941
      panes(m,x,.119,z,2.979,2.301,3,steel)
      if(end)entrance(m,x,.105,z+.129,i===0?1.611:1.091,2.343,steel,i===0)
      awning(m,x,2.613,z+.052,3.207,.852,.859,0xa19b8e,.063)
      m.box(x,3.439,z+.103,3.253,.117,.13,white)
    }
    m.sign(-14.468,5.456,13.169,6.728,1.906,gymName)
    m.sign(14.682,5.489,13.192,6.519,1.863,healthName)
    m.place(shift(b,-18.799,0,-turn))
    m.box(0,.006,.018,25.713,5.873,.173,0xc58f78,62)
    m.box(8.867,.011,.11,8.362,7.279,.193,ash,62)
    for(const x of [6.982,10.791]){
      panes(m,x,.171,.268,2.738,2.227,3,steel)
      awning(m,x,2.617,.331,2.93,.743,.853,0xada796,.071)
    }
    m.place(shift(b,0,0,Math.PI))
    for(const x of [-15.853,-2.721,13.747]){
      m.box(x,.035,12.909,1.15,2.227,.132,ash,68)
      m.box(x,3.227,12.994,.523,.179,.337,iron)
    }
    m.place(b)
    for(const x of [-12.397,-3.887,5.317,14.172])vent(m,x,6.23,1.867,2.369,1.891,.73)
    roadside(m,b,gymRail)
    return
  }
  for(const [x,z] of gymLights)lantern(m,x,z,6.823)
  for(let i=0;i<12;i++)
    m.box(-16.131+2.934*i,.047,14.969,1.907,.117,.224,0xbab6ad,concrete)
  for(const x of [-17.871,-16.706,10.042,11.179,12.438])shrub(m,x,13.685,.477,.688)
}
const fitness={x:9.73,z:-1006.12,angle:-.8366,rotation:Math.PI,draw:anytime,
  plan({area,row,walk,lawn,tree}){
    area(-.697,.818,51.671,54.849)
    area(-.77,25.446,52.226,15.39)
    area(31.014,23.176,23.379,8.04)
    area(-29.177,26.745,17.291,6.91,.774)
    walk(.01,13.783,38.134,1.611)
    walk(-19.416,.627,1.522,27.789)
    row(.006,17.819,12,0,[0,4,6,7,9],2.934,1)
    row(-1.331,29.968,11,Math.PI,[1,2,6,9],2.962)
    row(-.387,-16.198,11,Math.PI,[1,7],2.935)
    row(-30.567,.424,9,turn,[4,7],2.947)
    area(-29.89,-.784,9.751,32.95)
    for(let j=0;j<34;j++)area(-20.674,15.018-j*.877,1.859,.08,-.512,0xe4ded2,surface.paint,.006)
    lawn(-17.352,13.678,2.751,.95)
    lawn(11.17,13.56,3.092,1.142)
    for(const x of [-24.143,-7.103,9.22])tree(x,48.51+.0698*x,5.746)
  },
  collide(solid,post){
    solid(-14.544,12.95,8.617,.257);solid(14.695,12.95,8.299,.257)
    solid(gymRail[0],gymRail[1],gymRail[2],.16,gymRail[3])
    for(const [x,z] of gymLights)post(x,z,.262)
  }}
// The Village Lane FiveStar predates the available building outlines.
// The brick tower and the near canopy corner are common to three views.
// Keep the store and its L-shaped shelter in separate coordinate frames.
const chocolate=0x93735b,smoke=0x666360,cap=0xce2630,silver=0xc3c3ba
function fiveStar(c,w,h){
  c.fillStyle='#f2c146';c.fillRect(0,0,w,h)
  type(c,'★  ★  ★  ★  ★',w*.5,h*.186,w*.896,h*.219,'#9b252f')
  type(c,'FiveStar',w*.487,h*.644,w*.936,h*.553,'#a11d27','italic 900 1em Georgia')
}
function helios(c,w,h){
  c.save();c.translate(w/2,h/2);c.scale(w/105,h/105)
  c.fillStyle='#f1efe2';c.beginPath();c.arc(0,0,52,0,Math.PI*2);c.fill()
  for(const [r,ink,a] of [[48,'#26954c',0],[37,'#87bd3e',.169],[27,'#f2d33e',0],[17,'#fffef3',.169]]){
    c.fillStyle=ink;c.beginPath()
    for(let i=0;i<36;i++){
      const t=i*Math.PI/18+a,R=i%2?r*.682:r
      c.lineTo(Math.cos(t)*R,Math.sin(t)*R)
    }
    c.fill()
  }
  c.restore()
}
function tower(m,b){
  // A vaulted passage joins the forecourt to the service side.
  for(const x of [5.278,7.855])m.box(x,.006,11.847,.432,3.272,2.043,chocolate,brick)
  const arch=(i,z)=>[6.566-1.073*Math.cos(i*Math.PI/10),2.083+Math.sin(i*Math.PI/10),z]
  for(let i=0;i<10;i++){
    for(const s of [-1,1]){
      const z=11.847+s*1.023,l=arch(s>0?i:i+1,z),r=arch(s>0?i+1:i,z)
      m.face(l,r,[r[0],3.251,z],[l[0],3.251,z],0,chocolate)
    }
    m.face(arch(i,12.87),arch(i,10.824),arch(i+1,10.824),arch(i+1,12.87),0,0x674a39)
  }
  // The Dakota Court view shows sky through the round opening above the arch.
  m.box(6.566,3.251,11.847,3.024,1.692,2.046,chocolate,brick)
  m.box(6.566,6.989,11.847,3.024,.225,2.046,chocolate,brick,0,true)
  for(const s of [-1,1]){
    const l=6.566-1.512*s,r=6.566+1.512*s,z=11.847+s*1.023
    m.face([l,4.943,z],[r,4.943,z],[r,6.989,z],[l,6.989,z],brick,chocolate)
  }
  m.place(shift(b,6.566,11.847,turn))
  const ring=(i,z,r)=>{
    const a=i*Math.PI/8,c=Math.cos(a),s=Math.sin(a)
    r??=1.023/Math.max(Math.abs(c),Math.abs(s))
    return [c*r,5.966+s*r,z]
  }
  for(let i=0;i<16;i++){
    for(const z of [-1.512,1.512]){
      const l=z>0?i:i+1,r=z>0?i+1:i
      m.face(ring(l,z,.688),ring(l,z),ring(r,z),ring(r,z,.688),0,chocolate)
      m.face(ring(l,z,.568),ring(l,z,.688),ring(r,z,.688),ring(r,z,.568),0,i%2?0x805e47:0x795842)
    }
    m.face(ring(i,1.512,.568),ring(i+1,1.512,.568),ring(i+1,-1.512,.568),ring(i,-1.512,.568),0,0x604939)
  }
  m.place(b)
  m.box(6.568,7.214,11.847,3.103,.126,2.132,smoke)
  board(m,6.565,5.966,12.941,2.129,1.289,fiveStar,0xa2805c,.136)
}
// Keep the first light on the grass beyond the inbound service lane.
const martLights=[[-7,34.917],[10.576,31.871],[19.029,30.979],[18.812,18.366]]
function quickMart(m,b,near){
  m.place(b)
  if(!near){
    m.box(0,-.029,0,12.91,4.617,21.54,chocolate,brick)
    m.place(shift(b,0,0,turn))
    hip(m,0,0,22.916,14.268,4.629,1.826,smoke,1,iron)
    m.place(b)
    m.box(0,3.206,0,14.593,1.332,23.223,cap)
    m.box(0,3.669,0,14.641,.21,23.281,white)
    m.box(0,3.121,0,14.664,.101,23.305,iron,0,0,true)
    panes(m,-2.981,.235,10.84,6.075,2.898,5,black,2,85)
    tower(m,b)
    m.place(shift(b,-6.479,0,-turn))
    panes(m,1.737,.266,.058,16.553,2.851,13,black,2,85)
    entrance(m,2.784,.109,.178,1.915,2.937,black)
    m.sign(2.789,2.769,.31,.706,.181,{text:'351'})
    m.place(b)
    m.box(7.441,.031,5.38,2.062,2.644,4.106,0xc5bfb3,metal)
    m.box(7.44,2.663,5.382,2.219,.137,4.282,silver,0,metal)
    return
  }
  // Three dishes break the roofline above the service equipment.
  for(const [z,y] of [[9.32,5.76],[1.17,6.97],[-2.26,6.89]]){
    const {rod}=sculpture(m,0,z)
    m.box(0,y-.73,z,.077,.73,.077,steel)
    rod([0,y,0],[0,y+.071,-.118],.099,.364,silver,10)
    rod([0,y-.199,-.273],[0,y+.18,-.61],.027,.038,iron,4)
  }
  for(const [x,z] of martLights){
    const side=x>15?-1:1
    m.box(x,-.04,z,.522,.82,.522,0x807464,concrete)
    m.box(x,.773,z,.134,5.457,.134,white)
    m.box(x+.45*side,6.112,z,.941,.118,.151,white)
    m.box(x+.722*side,6.056,z,.524,.15,.337,white,0,0,true)
  }
  for(const z of [-3.897,-.69]){
    m.box(7.323,.031,z,1.762,1.457,2.371,0x919385,5,6)
    m.box(6.755,1.379,z,.313,.461,.079,steel)
  }
  for(const z of [-7.004,-5.939])m.box(6.638,1.137,z,.313,.708,.691,steel)
  for(const x of [2.822,-.544])m.box(x,.021,11.647,.621,.958,.641,steel,5)
  for(const x of [5.343,7.804])bollard(m,x,13.43,white)
}
const fiveShop={x:-82.286,z:-1125.672,angle:-2.624,draw:quickMart,
  newFootprint:{name:'FiveStar',type:'shop',w:12.91,d:21.54,height:6.45,roofColor:smoke},
  plan({area,walk,row,lawn}){
    area(1.447,22.363,39.53,22.571)
    area(-12.073,11.178,10.162,59.705)
    area(16.342,16.829,7.242,24.761)
    walk(-6.912,.447,2.062,21.689)
    walk(.512,11.327,14.856,1.73)
    row(1.782,29.413,7,0,[2,4],2.935)
    row(4.927,16.002,6,0,[0,2,5],2.933)
    lawn(2.092,34.917,19.634,3.683)
    lawn(20.217,17.862,2.44,19.216)
  },
  collide(solid,post){
    solid(7.441,5.38,2.062,4.106)
    for(const z of [-3.897,-.69])solid(7.323,z,1.762,2.371)
    for(const x of [5.278,7.855])solid(x,11.847,.432,2.043)
    for(const x of [5.343,7.804])post(x,13.43,.099)
    for(const [x,z] of martLights)post(x,z,.269)
    for(const x of [2.822,-.544])solid(x,11.647,.621,.641)
  }}

const moss=0x337949,leaf=0x91bc53
const pumpXs=[-2.883,2.993],pumpZs=[-10.116,-.768,9.441]
function fuelFace(c,w,h){
  c.save();c.scale(w/96,h/102)
  c.fillStyle='#aba99f';c.fillRect(0,0,96,102)
  c.fillStyle='#484a44';c.fillRect(6,9,84,45)
  c.fillStyle='#8ba0a2';c.fillRect(16,14,62,33)
  type(c,'Welcome',47,32,59,9)
  c.fillStyle='#536466';c.fillRect(64,62,24,6)
  for(const [j,t] of ['87','89','93'].entries()){
    c.fillStyle='#e8cb38';c.fillRect(6+j*30,75,24,22)
    type(c,t,19+j*30,86,21,16,'#273633')
  }
  c.restore()
}
function greenBand(m,x,z,w,d){
  m.box(x,4.709,z,w,.978,d,white,0,3,true)
  m.box(x,4.918,z,w+.046,.593,d+.044,moss)
  m.box(x,5.081,z,w+.069,.218,d+.069,leaf)
}
function station(m,b,near){
  m.place(b)
  if(!near){
    greenBand(m,0,0,12.682,26.588)
    greenBand(m,12.507,-6.538,12.317,13.487)
    m.sign(0,5.217,13.366,1.259,1.259,helios)
    for(const x of pumpXs)for(const z of pumpZs){
      m.box(x,.009,z,4.959,.133,1.156,0xacaa97,concrete)
      m.box(x,.089,z,.323,4.627,.343,moss)
      m.box(x,.067,z,.338,2.745,.363,white)
      for(const s of [-1,1]){
        const u=x+s*1.57
        m.box(u,.107,z,1.047,1.956,.584,silver)
        m.box(u,.182,z,1.068,.753,.621,leaf)
        m.box(u,1.932,z,1.161,.43,.711,white)
        m.box(u,2.335,z,1.173,.125,.727,moss)
      }
    }
    roadside(m,b,stationRail)
    return
  }
  for(const [j,z] of pumpZs.entries())for(const [i,x] of pumpXs.entries()){
    for(const s of [-1,1]){
      m.box(x+1.683*s,4.647,z,.87,.077,.741,white,0,0,true)
      const u=x+s*1.57
      for(const a of [0,Math.PI]){
        m.place(shift(b,u,z,a))
        m.sign(0,1.431,.305,.802,.916,fuelFace)
        m.sign(.201,2.136,.378,.364,.364,helios)
        m.sign(-.337,2.146,.381,.253,.211,
          {text:String(4*j+2*i+(s>0?2:1)),ink:'#287442'})
        const {rod}=sculpture(m,0,0)
        for(const [p,q] of [
          [[-.472,1.971,.316],[-.671,1.266,.337]],
          [[-.671,1.266,.337],[-.646,.551,.339]],
          [[-.646,.551,.339],[-.443,.434,.34]],
          [[-.443,.434,.34],[-.471,1.294,.341]]
        ])rod(p,q,.023,.023,iron,4)
        m.box(-.461,1.163,.363,.091,.266,.096,moss)
      }
      m.place(b)
      bollard(m,x+s*2.423,z,white)
    }
    m.box(x+.405,.119,z,.441,.817,.538,moss)
  }
}
const shelter={x:-66.077,z:-1145.131,angle:-2.624,draw:station,open:true,
  newFootprint:{type:'roof',w:12.682,d:26.588,height:5.687,roofColor:white},
  plan({area,lawn,tree}){
    const concretePad=(x,z,w,d)=>area(x,z,w,d,0,0xb4aca3,surface.stone,-.008)
    concretePad(0,-.842,32.827,42.742)
    concretePad(-11.515,24.922,8.69,13.793)
    concretePad(-11.926,-29.249,8.317,19.061)
    concretePad(-1.284,-19.064,24.586,6.729)
    lawn(1.32,25.091,10.937,7.525)
    for(const z of [-9.615,6.488,22.689])tree(-24.511+.0196*z,z,5.459)
  },
  collide(solid){
    for(const x of pumpXs)for(const z of pumpZs)solid(x,z,4.998,.853)
    solid(stationRail[0],stationRail[1],stationRail[2],.161,stationRail[3])
  }}
export const villageLane=[oilShop,fitness,fiveShop,shelter]
