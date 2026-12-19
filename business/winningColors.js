// Schoppenhorst Underwood & Brooks, 123 Winning Colors Drive.
// +Z faces Old Mill Road. The entrance from Winning Colors is on the left.
import {turn,shift,white,steel,brick,shingle,gable,hip,panes,awning,courses,
  fence,shrub,vent,flagpole} from './kit.js'
import {type} from './lettering.js'
import {sculpture} from '../sissyPatio.js'
import {surface} from '../pavement.js'

const fired=0x81433f,roof=0x797471,cap=0xded9ce,stone=0xddd4c5,tin=0x86847f,
  trim=0xf0eee7,ink=0x292526,pine=0x214f42

function name(c,w,h){
  for(const [i,t] of ['Schoppenhorst','Underwood & Brooks','Funeral Home'].entries()){
    const y=h*(.17+i*.329),W=w*[.765,.987,.693][i]
    type(c,t,w*.505,y+.028*h,W,.269*h,'#38272b','bold italic 1em Georgia')
    type(c,t,w*.499,y,W,.269*h,'#eee9dd','bold italic 1em Georgia')
  }
}

// The chapel gable has a rose window. The smaller roundels on the other
// elevations are plain stone plaques with the same four keystones.
function rose(c,w,h){
  c.save();c.translate(w*.5,h*.5);c.scale(w/200,h/200)
  const circle=(r,color)=>{
    c.fillStyle=color;c.beginPath();c.arc(0,0,r,0,2*Math.PI);c.fill()
  }
  circle(99,'#ccc5b4');circle(94,'#3c3743');circle(87,'#9a895f');circle(82,'#415465')
  for(let i=0;i<12;i++){
    c.rotate(Math.PI/6)
    c.fillStyle=i%2?'#8e6363':'#778c8e'
    c.beginPath();c.ellipse(0,-52,12.5,30,0,0,Math.PI*2);c.fill()
    c.strokeStyle='#282f3f';c.lineWidth=3.75;c.stroke()
    c.fillStyle='#c2a576';c.beginPath();c.arc(0,-69,5.4,0,Math.PI*2);c.fill()
  }
  circle(31,'#3b3645');circle(26,'#cba872');circle(20,'#81665e')
  c.fillStyle='#ebce8c';c.fillRect(-2.6,-15,5.2,30);c.fillRect(-11,-7,22,5.3)
  c.restore()
}
function medallion(m,x,y,z,r,window=false){
  const {rod}=sculpture(m,x,z)
  rod([0,y,-.016],[0,y,.078],r,r,window?ink:stone,20)
  if(window)m.sign(x,y,z+.086,2*r,2*r,rose)
  else rod([0,y,.075],[0,y,.096],r*.838,r*.82,cap,16)
  for(const s of [-1,1]){
    m.box(x+s*r*1.081,y-r*.104,z+.054,r*.296,r*.208,.176,stone)
    m.box(x,y+s*r*1.081-r*.15,z+.054,r*.226,r*.304,.176,stone)
  }
}
function quoins(m,x,z,h,s){
  for(let y=.167;y<h-.205;y+=.492)
    m.box(x-s*.227,y,z+.019,.482,.228,.078,stone)
}
function sash(m,x,z){
  panes(m,x,.479,z,.909,1.903,1,trim,2)
  for(const u of [-.123,.123])m.box(x+u,.546,z+.062,.02,1.778,.023,cap)
  for(const y of [.875,1.976])m.box(x,y,z+.059,.783,.021,.029,cap)
  m.box(x,2.362,z+.044,1.032,.112,.166,stone)
  m.box(x,2.467,z+.052,1.106,.042,.198,trim)
}
function doors(m,x,z){
  m.box(x,.021,z,2.209,2.453,.131,trim)
  for(const s of [-1,1]){
    const u=x+s*.467
    m.box(u,.066,z+.083,.919,2.314,.055,0xddd9ce)
    panes(m,u,.426,z+.151,.653,1.776,1,trim)
    m.box(x+s*.105,.927,z+.199,.04,.328,.049,steel)
    m.box(x+1.218*s,1.818,z+.122,.147,.336,.176,ink)
    m.box(x+1.218*s,1.873,z+.18,.112,.203,.117,0xe6cca1)
  }
  m.box(x,2.422,z+.056,2.411,.141,.218,cap)
  m.box(x,2.554,z+.059,2.497,.061,.248,trim)
  m.box(x,.021,z+.606,2.044,.019,.966,0x494442)
}

// White pickets over the cornices. Keep the uprights thin at a distance
// and use solid posts with caps at the corners and changes of level.
function balustrade(m,x,y,z,w){
  const n=Math.ceil(w/2.344)
  for(const h of [.032,.664])m.box(x,y+h,z,w,.061,.079,white)
  for(let j=0;j<=n;j++){
    const u=x+w*(j/n-.5)
    m.box(u,y,z,.102,.809,.102,white)
    m.box(u,y+.793,z,.148,.063,.148,trim)
  }
  const count=Math.ceil(w/.162)
  for(let j=1;j<count;j++){
    const u=x+w*(j/count-.5)
    if(Math.abs(j/count*n-Math.round(j/count*n))<.036)continue
    const a=[u-.016,y+.076,z],b=[u+.016,y+.076,z],c=[u+.016,y+.674,z],d=[u-.016,y+.674,z]
    m.face(a,b,c,d,0,white);m.face(b,a,d,c,0,white)
  }
}
function cornice(m,x,y,z,w,d){
  m.box(x,y,z,w,.242,d,cap,0,0,true)
  m.box(x,y+.238,z,w+.112,.09,d+.112,trim)
  m.box(x,y+.324,z,w+.277,.099,d+.277,tin,0,3,true)
}
function cupola(m){
  m.box(0,7.708,0,2.651,1.863,2.651,white,16)
  m.box(0,9.454,0,2.819,.145,2.819,cap)
  const {rod}=sculpture(m,0,0)
  rod([0,9.563,0],[0,9.742,0],1.258,1.212,trim,12)
  rod([0,9.73,0],[0,11.379,0],1.008,1.008,0xb0b1ad,12)
  for(let i=0;i<12;i++){
    const a=i*Math.PI/6
    m.box(Math.sin(a),9.702,Math.cos(a),.103,1.712,.101,trim)
  }
  rod([0,11.29,0],[0,11.474,0],1.103,1.277,white,16)
  const rings=[[1.22,11.475],[1.18,11.585],[.982,11.711],[.819,11.958],[.752,12.253],[.672,12.399],[.412,12.559],[.207,12.608]]
  const point=(i,[r,y])=>[r*Math.sin(i*Math.PI/8),y,r*Math.cos(i*Math.PI/8)]
  for(let i=0;i<16;i++)for(let j=1;j<rings.length;j++){
    const a=rings[j-1],b=rings[j]
    m.face(point(i,a),point(i+1,a),point(i+1,b),point(i,b),0,i%2?0x78a398:0x6f988d)
  }
  rod([0,12.603,0],[0,12.671,0],.214,.104,0x586e68,12)
}
const towerX=-4.109
function tower(m,b,near){
  const f=shift(b,towerX,15.315)
  m.place(f)
  if(!near){
    m.box(0,0,0,5.521,7.661,5.521,fired,brick)
    cornice(m,0,7.484,0,6.046,6.046)
    cupola(m)
  }
  for(let i=0;i<4;i++){
    m.place(shift(f,0,0,i*turn))
    if(!near){
      courses(m,0,.008,2.772,5.514,7.474,fired,brick,2.61)
      if(i!==2)medallion(m,0,6.177,2.793,.463)
      if(i===0){
        doors(m,0,2.817)
        awning(m,0,3.105,2.764,3.619,1.193,.671,pine,.204)
      }
    }else{
      for(const s of [-1,1])quoins(m,2.761*s,2.785,7.42,s)
      balustrade(m,0,7.903,2.781,5.545)
    }
  }
  m.place(b)
}

function facade(m,b,near){
  m.place(b)
  if(!near){
    // The side ridges run north-south and meet the high hipped central roof.
    m.box(0,-.032,-2.589,54.88,3.156,29.782,fired,brick)
    hip(m,-.396,-2.224,44.738,28.416,3.188,4.182,roof,shingle,white)
    m.box(-12.661,-.026,13.416,9.81,3.224,3.874,fired,brick)
    m.box(6.432,-.026,14.317,16.036,3.219,4.61,fired,brick)
    for(const [x,w,z] of [[-12.661,9.81,15.369],[6.432,16.036,16.641]]){
      courses(m,x,.012,z,w,3.167,fired,brick,2.711)
      cornice(m,x,3.126,z-2.063,w+.21,4.933)
    }
    m.sign(6.391,1.763,16.661,7.271,1.579,name)
    for(const [x,w,z,h] of [[-22.388,10.146,16.719,3.288],[20.709,13.481,16.531,4.289]]){
      const d=17.484+z,Z=z-d/2
      m.box(x,-.028,Z,w,3.207,d,fired,brick)
      gable(m,x,Z,w+.821,d+.752,3.092,h,roof,fired,trim,brick)
      courses(m,x,.007,z+.025,w,3.11,fired,brick,2.738)
      for(const s of [-1,1])m.box(x+s*w/2,2.912,Z,.633,.326,d+.47,white)
    }
    medallion(m,-22.403,4.875,16.954,.541)
    sash(m,-23.977,16.824)
    // The dark rose window is set into the raised centre of the west gable.
    m.box(20.712,0,16.766,5.478,5.587,.233,fired,brick)
    courses(m,20.712,.012,16.898,5.48,5.546,fired,brick,2.647)
    medallion(m,20.712,3.666,16.943,.967,true)
    for(const s of [-1,1]){
      m.place(shift(b,27.468*s,0,s*turn))
      courses(m,.428*s,.011,0,34.001,3.024,fired,brick,2.617)
      if(s<0)sash(m,9.467,.062)
      else m.sign(-12.412,1.714,.024,5.917,1.482,name)
    }
    m.place(shift(b,0,-17.516,Math.PI))
    courses(m,0,.011,0,54.858,3.047,fired,brick,2.641)
    doors(m,9.301,.097)
    doors(m,-9.582,.097)
    m.place(b)
  }else{
    for(const [x,z,h,s] of [[-27.451,16.741,3.084,-1],[-17.332,16.741,3.084,1],[27.437,16.559,3.074,1],
      [17.974,16.911,5.554,-1],[23.448,16.911,5.554,1]])quoins(m,x,z,h,s)
    balustrade(m,-12.452,3.548,15.615,9.46)
    balustrade(m,6.378,3.548,16.936,15.49)
    for(const s of [-1,1]){
      m.place(shift(b,27.467*s,0,s*turn))
      for(const a of [-1,1])quoins(m,a*(a*s<0?16.461:17.415),.021,3.074,a)
      m.box(-16.143*s,.012,.062,.092,2.961,.089,white)
    }
    m.place(b)
    for(const x of [-25.259,-23.601,24.146])vent(m,x,.039,-18.149,1.093,.971,.979)
    for(const x of [-13.187,-10.156,10.02,13.341])shrub(m,x,x<0?15.923:17.052,.517,.743)
  }
  tower(m,b,near)
}

// Cross through the open porte-cochères in either direction. Local X
// along each canopy measures from its centre toward the double doors.
const porches=[
  {side:-1,z:1.567,w:10.774,posts:[-4.738,0,4.738],entries:[-3.739,3.841]},
  {side:1,z:-.294,w:17.112,posts:[-7.912,0,7.912],entries:[-6.464,6.259]}
]
function portico(m,b,{side,z,w,posts,entries},near){
  const p=shift(b,27.476*side,z,side*turn)
  m.place(p)
  if(!near){
    cornice(m,0,2.728,2.921,w+.265,6.028)
    for(const x of entries)doors(m,x,.106)
    for(const x of posts){
      m.box(x,.012,5.167,.423,2.753,.422,fired,brick)
      m.box(x,.021,5.167,.475,.105,.484,stone)
      m.box(x,2.656,5.167,.493,.139,.482,cap)
    }
  }else{
    balustrade(m,0,3.148,5.511,w)
    for(const s of [-1,1]){
      m.box(s*(w*.5-.581),.018,5.449,.086,2.773,.101,white)
      m.place(shift(p,w*.5*s,2.826,s*turn))
      balustrade(m,0,3.148,0,5.352)
      m.place(p)
    }
    for(const x of entries)m.box(x,2.697,3.163,.334,.051,.334,0xffebc9,0,0,true)
  }
  m.place(b)
}

const fieldFence=[
  [-8.95,32.152,103.943,0],
  [-61.583,22.882,18.546,turn+.074],
  [-57.631,-13.584,31.445,turn-.164]
]
function lawnFlag(m,x){
  m.box(x,.012,31.945,.038,2.716,.039,white)
  const a=[x,2.633,31.938],b=[x,2.017,31.963],c=[x-.988,1.763,31.868],d=[x-.914,2.411,31.922]
  m.face(b,c,d,a,75);m.face(c,b,a,d,75)
}
const flag=[-35.847,5.521]
function chapel(m,b,near){
  facade(m,b,near)
  for(const p of porches)portico(m,b,p,near)
  if(!near){
    for(const [x,z,w,a] of fieldFence){
      m.place(shift(b,x,z,a))
      fence(m,0,0,w,1.341,ink,4)
    }
    m.place(b)
    for(const x of [-57,-46,-35,-24,-13,16,27,38])lawnFlag(m,x)
    flagpole(m,b,...flag,9.163,-turn)
    for(let i=0;i<14;i++)shrub(m,-6.474+i*1.359,30.82,.817,2.46+.612*Math.sin(i*4.841))
  }else{
    for(let i=0;i<8;i++)shrub(m,-35.794,-18.091+i*2.356,.371,.497)
    for(const x of [-12.036,2.007,14.722])shrub(m,x,-18.128,.593,.815)
  }
}

const funeralHome={
  x:1814.67,z:-890.52,angle:-3.12108,open:true,draw:chapel,
  collide(solid,post){
    solid(0,-2.589,54.936,29.869)
    solid(-22.388,14.488,10.146,4.507)
    solid(20.709,14.383,13.481,4.339)
    solid(20.712,16.726,5.478,.355)
    solid(-12.661,13.416,9.81,3.907)
    solid(6.432,14.317,16.036,4.647)
    solid(towerX,15.315,5.556,5.562)
    for(const {side,z,posts} of porches)
      for(const u of posts)solid(side*32.643,z-u*side,.476,.476)
    for(const [x,z,w,a] of fieldFence)solid(x,z,w,.151,a)
    for(const x of [-25.259,-23.601,24.146])solid(x,-18.149,1.218,1.098)
    post(...flag,.114)
    solid(2.356,30.82,18.316,.868)
  },
  plan({area,row,lawn,walk,tree}){
    area(-3.797,.029,110.223,60.601,0,0x686568,surface.old,-.011)
    area(-61.893,6.829,20.686,8.614,-.119,0x69696b,surface.old,-.009)
    area(-.715,-27.366,76.044,13.878,0,0x757273,surface.old,-.01)
    lawn(-35.616,-6.742,3.379,25.922)
    lawn(-55.081,17.674,3.408,10.912)
    lawn(1.52,30.312,21.686,2.687)
    walk(-29.913,1.567,5.503,11.843)
    for(const z of [-2.172,3.531])area(-35.167,z,5.065,1.343,0,0xc8bfae,surface.stone,.027)
    walk(29.913,-.294,5.503,18.137)
    walk(towerX,18.509,5.911,1.294)
    walk(.067,-18.267,53.351,1.779)
    // One measured bay is already present at (-32.43,24.12), immediately
    // beside the bend from Winning Colors. The two groups leave it open.
    row(-41.172,24.12,5,0,[1,3],2.913)
    row(-19.038,26.835,8,0,[2,3,6],2.946,7)
    row(29.144,26.886,11,0,[2,9],2.974)
    row(-39.722,-6.843,8,turn,[4],2.964,0)
    row(-52.761,-8.344,8,-turn,[0,2],2.949)
    row(48.369,-.413,14,turn,[2,7,8,11],2.951,5)
    row(2.384,-30.356,16,Math.PI,[1,6,7,11],2.941)
    tree(-35.759,-7.869,5.346,0)
    tree(46.865,31.062,8.997,0)
  }
}

export const winningColors=[funeralHome]
