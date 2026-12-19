// Old Mill Road. The two agencies have very different buildings and signs.
import {buildEastBrooke} from '../eastBrooke.js'
import {shift,turn,white,black,iron,steel,stone,brick,shingle,concrete,panes,panel,
  courses,awning,hip,shrub,board,pot} from './kit.js'
import {type} from './lettering.js'
import {sculpture} from '../sissyPatio.js'
import {surface} from '../pavement.js'

const snow=0xf8f7f1,soot=0x272528,slate=0x54565c,red=0xb33239,sand=0xc8b39a
const logoRed='#ca2831'
function clover(c,x,y,r,ink,paper){
  for(const [u,v]of [[0,-.854],[-1.079,.85],[1.079,.85]]){
    c.fillStyle=ink;c.beginPath();c.ellipse(x+r*u,y+r*v,r,r*.813,0,0,Math.PI*2);c.fill()
    c.strokeStyle=paper;c.lineWidth=r*.098;c.stroke()
  }
}
function logo(c,w,h,ink,paper){
  if(paper){c.fillStyle=paper;c.fillRect(0,0,w,h)}
  clover(c,w*.132,h*.49,Math.min(h*.23,w*.058),ink,paper||'#f3ebdf')
  type(c,'State Farm',w*.623,h*.511,w*.714,h*.646,ink,'italic 900 1em Arial')
}
const badge=(c,w,h)=>logo(c,w,h,'#fff',logoRed)
const letters=(c,w,h)=>logo(c,w,h,logoRed,null)
function westBoard(c,w,h){
  c.fillStyle=logoRed;c.fillRect(0,0,w,h)
  type(c,'State Farm',w*.5,h*.21,w*.924,h*.219,'#ffffff','italic 900 1em Arial')
  clover(c,w*.5,h*.623,h*.154,'#fff',logoRed)
}
function agency(c,w,h){
  type(c,'BRANDON',w*.504,h*.296,w*.951,h*.256,logoRed)
  type(c,'NOE',w*.504,h*.554,w*.457,h*.251,logoRed)
  type(c,'INSURANCE',w*.504,h*.826,w*.927,h*.197,logoRed)
}
function window(m,x,y,z,w,h,shutters=false){
  if(shutters)for(const s of [-1,1])m.box(x+s*(w*.5+.225),y,z,.434,h,.131,soot,5)
  panes(m,x,y,z,w,h,1,snow,2,81)
  m.box(x,y-.042,z+.009,w+.102,.065,.173,sand)
}
function door(m,x,y,z){
  m.box(x,y,z,1.173,2.247,.091,white)
  m.box(x,y+.034,z+.081,1.067,2.144,.109,red)
  panel(m,x,y+.775,z+.139,.803,1.196,81)
  m.box(x+.407,y+.891,z+.178,.046,.273,.077,steel)
}
function pitched(m,x,z,w,d,y,h,face=snow){
  const half=w*.5+.348,edge=d*.5+.272,peak=y+h
  for(const s of [-1,1]){
    const v=z+s*edge,u=z-s*edge
    const a=[x+s*half,y,v],b=[x+s*half,y,u],c=[x,peak,u],e=[x,peak,v]
    const top=([X,Y,Z])=>[X,Y+.134,Z]
    m.face(top(a),top(b),top(c),top(e),shingle,slate)
    m.face(e,c,b,a,0,snow)
    m.face(b,top(b),top(a),a,0,soot)
    m.face(a,top(a),top(e),e,0,soot)
    m.face(c,top(c),top(b),b,0,soot)
    m.face([x-s*half,y-.043,v],[x+s*half,y-.043,v],e,null,16,face)
    m.box(x+s*half,y-.098,z,.122,.187,edge*2+.052,soot)
  }
}
function drop(m,x,z,h){
  m.box(x,.015,z,.089,h,.097,black)
  m.box(x,.019,z+.172,.094,.107,.411,black)
}

function westAwning(m){
  panes(m,-3.274,1.083,5.672,3.729,1.426,4,soot,2,81)
  awning(m,-3.284,2.961,5.697,3.84,.693,.308,0xb44c55,.168)
  for(const [i,text] of ['AUTO','HOME','LIFE','BUSINESS'].entries())
    m.sign(-4.643+i*.916,1.401,5.751,.806,.534,{text,paper:'#ac3030'})
  m.sign(-6.375,2.086,5.654,1.873,1.079,agency)
  m.box(4.387,2.691,5.887,1.995,.753,.213,soot)
  m.sign(4.387,3.072,6.001,1.91,.681,badge)
}
function westRamp(m){
  const {rod}=sculpture(m,0,0)
  m.box(1.708,.015,6.504,2.142,.753,1.819,sand)
  const a=[.697,.768,7.41],b=[2.779,.768,7.41],c=[2.779,.024,16.798],d=[.697,.024,16.798]
  m.face(a,d,c,b,0,sand)
  m.face(a,[.697,.021,7.41],d,null,0,0xb29c81)
  m.face(c,[2.779,.021,7.41],b,null,0,0xb29c81)
  for(let i=0;i<5;i++)
    m.box(.539-i*.261,.019,6.512,.271,.744-i*.142,1.669,sand)
  for(const z of [5.834,7.164]){
    rod([-.655,.954,z],[.634,1.646,z],.027,.027,red,5)
    for(let i=0;i<3;i++)
      m.box(.577-i*.572,.763-i*.291,z,.051,.892,.051,red)
  }
  for(let i=0;i<=6;i++){
    const t=i/6
    m.box(.727,.741-.713*t,7.266+9.536*t,.052,.907,.052,red)
  }
  rod([.727,1.648,7.182],[.727,.937,16.818],.025,.025,red,5)
}
const westSign=[4.417,23.202,1.346]
function monument(m,b){
  for(const rot of [0,Math.PI]){
    m.place(shift(b,westSign[0],westSign[1],westSign[2]+rot))
    if(!rot){
      for(const x of [-1.074,1.074])m.box(x,.027,0,.174,2.981,.187,white)
      m.box(0,.746,0,2.094,2.211,.112,white)
    }
    m.sign(0,2.139,.069,1.984,1.446,westBoard)
    m.sign(0,1.083,.068,1.984,.671,{text:'Brandon Noe',sub:'INSURANCE',ink:'#322c2a',paper:'#f9f6ed'})
  }
}
function westOffice(m,b,near){
  m.place(b)
  if(!near){
    m.box(0,-.074,0,15.024,3.413,11.192,snow,brick)
    courses(m,0,.038,5.604,15.018,3.307,snow)
    for(const x of [-7.421,7.421])drop(m,x,5.652,3.271)
    m.box(6.316,1.773,5.649,2.372,1.359,.095,black)
    for(const x of [5.801,6.798])window(m,x,1.897,5.727,.939,1.156)
    door(m,1.137,.777,5.663)
    pitched(m,4.014,3.389,6.991,4.574,3.364,1.343)
    westAwning(m)
    westRamp(m)
    m.place(shift(b,0,0,-turn))
    pitched(m,0,0,11.198,15.103,3.334,1.517)
    for(const s of [-1,1]){
      m.place(shift(b,s*7.518,0,s*turn))
      courses(m,0,.042,.016,11.189,3.314,snow)
      for(const x of [-3.787,2.062,3.165])window(m,x,1.349,.079,1.011,1.236)
    }
    m.place(shift(b,0,0,-turn))
    m.sign(.514,3.769,7.846,3.867,.927,letters)
    m.place(shift(b,0,-5.597,Math.PI))
    courses(m,0,.033,.015,15.029,3.301,snow)
    for(const x of [-5.363,-2.914,1.767,5.713])window(m,x,1.014,.081,1.068,1.393)
    monument(m,b)
    return
  }
  for(const x of [3.839,5.067,6.462,7.692])shrub(m,x,6.774,.434,.519)
  for(let i=0;i<18;i++){
    const t=i*Math.PI/9
    m.box(4.417+1.591*Math.sin(t),.028,23.202+1.661*Math.cos(t),.391,.113+i%3*.027,.39,0xb6a383,stone)
  }
  // Low metal rail on the retaining wall along Old Mill.
  m.place(shift(b,2.407,31.066,-.226))
  for(let i=0;i<12;i++)m.box((i-5.5)*2.257,.027,0,.036,.917,.036,iron)
  for(const y of [.418,.917])m.box(0,y,0,24.908,.029,.036,iron)
}

const west={
  x:-151.73,z:639.66,angle:.85906,draw:westOffice,
  collide(wall){
    wall(1.011,6.497,3.279,1.787)
    wall(.709,12.017,.082,9.413)
    wall(westSign[0],westSign[1],2.279,.181,westSign[2])
    wall(2.407,31.066,24.908,.047,-.226)
  },
  plan({area,walk,row,tree}){
    const asphalt=0x625f5e
    area(-7.94,14.777,17.132,18.317,0,asphalt)
    area(-15.446,24.171,6.264,21.163,.091,asphalt)
    area(-13.037,-1.586,10.863,18.301,0,asphalt)
    area(-6.379,25.086,14.625,5.509,-.221,asphalt)
    row(-2.281,15.432,5,turn,[0,1,4],2.971)
    walk(1.823,17.747,2.073,2.363)
    walk(2.283,30.421,25.084,.946,-.226)
    tree(4.133,17.381,12.549)
    area(4.417,23.202,3.193,3.252,0,0x5c4e44,surface.old,.011)
  }
}

// The current porch spans all four columns. The older station module still
// supplies the boundary fence, lamp, west stair and their world collisions.
const posts=[-4.448,-1.648,1.062,3.952]
function eastSign(m,b){
  for(const a of [-turn,turn]){
    m.place(shift(b,-6.7,19.8,a))
    if(a===turn){
      m.box(0,-.05,0,1.18,3.59,.36,black)
      m.box(0,3.338,0,3.544,1.514,.385,black)
      m.box(0,1.986,0,3.214,1.191,.296,black)
    }
    m.sign(0,4.095,.202,3.437,1.401,badge)
    m.sign(0,2.572,.196,3.058,1.054,{text:'Hannah Hoskins',sub:'INSURANCE',ink:'#332e2c',paper:'#f8f5ef'})
  }
}
function eastPorch(m){
  m.box(-.237,.012,11.294,9.057,.219,2.842,sand)
  m.box(-.237,2.846,11.355,9.328,.196,3.171,soot,0,0,true)
  pitched(m,-.237,10.689,8.934,4.392,3.023,1.662)
  for(const x of posts){
    m.box(x,.227,12.432,.191,2.668,.193,0x9a7860)
    m.box(x,.204,12.432,.243,.174,.232,iron)
  }
  for(const s of [-1,1]){
    const x=-.418+s*.718
    panes(m,x,.324,9.917,.384,2.074,1,white,1,81)
    m.box(x,.336,9.993,.293,.605,.036,red)
    pot(m,-.418+s*1.156,.231,10.364,.227)
  }
  door(m,-.418,.229,9.898)
  m.sign(-.424,1.574,10.053,.402,.194,badge)
  m.sign(-1.792,1.571,9.892,.789,.474,
    {text:'State Farm',sub:'Hannah Hoskins',ink:'#9e2631',paper:'#e5dfd5'})
}
function eastOffice(m,b,near){
  m.place(b)
  if(!near){
    m.box(0,-.045,3.488,20.843,3.089,12.738,snow,brick)
    m.box(-3.602,-.039,-6.174,9.38,3.002,7.284,snow,brick)
    courses(m,0,.021,9.864,20.841,3.023,snow)
    for(const x of [-8.286,-5.503,-2.899,1.979,5.641,7.489]){
      window(m,x,.938,9.938,.989,1.837,true)
      m.box(x,1.024,10.009,.035,1.707,.019,white)
      for(const y of [1.392,2.274])m.box(x,y,10.015,.874,.024,.024,white)
    }
    eastPorch(m)
    pitched(m,-3.604,-5.199,9.431,9.195,2.947,1.341)
    m.place(shift(b,0,0,-turn))
    pitched(m,3.488,0,12.747,20.843,3.047,1.755)
    for(const x of [.571,6.629])window(m,x,1.036,10.447,1.366,1.541)
    panes(m,-7.103,.96,8.357,3.426,1.668,3,white,2,81)
    door(m,-3.981,.392,8.339)
    m.place(shift(b,10.418,0,turn))
    courses(m,-3.481,.012,.011,12.713,3.007,snow)
    for(const x of [-7.593,.059])window(m,x,1.214,.093,.87,1.154)
    m.place(shift(b,-3.6,-9.821,Math.PI))
    for(const x of [-2.454,1.607,2.934])window(m,x,1.057,.068,1.038,1.374)
    eastSign(m,b)
    return
  }
  buildEastBrooke(m,{b},'details')
  m.place(b)
  for(const x of [-10.266,10.277])drop(m,x,9.901,2.964)
  for(let i=0;i<8;i++){
    const y=3.493+i*.052
    m.box(-.239,y,13.173,.433*Math.sqrt(1-(i/4-.876)**2),.027,.036,0xbab6ac)
  }
  for(const x of [-7.676,-6.032,6.433])shrub(m,x,10.733,.418,.822)
  for(const x of [-5.328,5.056])shrub(m,x,15.134,.693,1.166)
  for(let i=0;i<9;i++)shrub(m,-4.24+i*1.042,15.824,.334,.289)
  m.box(11.247,.042,1.515,1.261,.794,.975,0x68696b,5,6)
}
const east={
  x:806.1,z:-314.67,angle:.45936,draw:eastOffice,
  collide(wall){
    wall(8.077,7.843,4.724,4.021)
    for(const x of posts)wall(x,12.432,.208,.208)
    wall(11.247,1.515,1.261,.975)
  },
  plan({area,walk}){
    area(-2.835,22.435,26.993,6.388,0,0xc5b9a4,surface.stone)
    area(-.045,15.954,21.473,12.221,0,0xc5b9a4,surface.stone)
    area(-.697,16.007,14.136,5.991,0,0x554941,surface.old,.008)
    area(-12.804,-5.843,6.694,19.719,0,0x827d78)
    area(-3.156,-15.754,24.028,11.614,0,0x837e7a)
    area(-14.095,13.313,6.138,31.839,.148,0x999289)
    walk(-.298,11.831,9.715,2.433)
    walk(-9.194,-5.493,1.764,9.584)
  }
}

// The L-shaped stone and clapboard storefront opposite the insurance agency.
const sky=0xadc3cd,storm=0x55616b
function lantern(m,x,y,z){
  m.box(x,y,z,.121,.259,.126,soot)
  m.box(x,y+.019,z+.059,.094,.16,.076,0xfce0a5)
}
function railing(m,x,z,w,y,h){
  const count=Math.ceil(w/.148)
  for(let i=0;i<=count;i++){
    const a=i/count,t=i%10===0?.064:.029
    m.box(x+a*w,y+h*a,z,t,.934,t,black)
  }
  const {rod}=sculpture(m,x,z)
  for(const j of [.087,.921])rod([0,y+j,0],[w,y+j+h,0],.027,.026,soot,4)
}
function spaStep(m,x,width){
  m.box(x,.147,6.687,width,2.316,.231,snow)
  const count=width>1.55?2:1
  panes(m,x,.24,6.823,width-.112,2.121,count,white,1,81)
  for(let i=0;i<count;i++)m.box(x-.336+i*.785,1.116,6.936,.064,.095,.084,soot)
}
function wellness(m,b,near){
  m.place(b)
  if(!near){
    m.box(1.887,-.048,2.292,10.774,3.15,8.488,white,16)
    m.box(-5.392,-.046,2.289,3.834,3.009,8.479,white,16)
    m.box(3.791,-.079,-4.209,6.929,3.057,4.693,white,16)
    courses(m,1.895,.137,6.548,10.788,2.938,sky,stone,1.542)
    for(const x of [-1.926,1.636]){
      window(m,x,.961,6.629,1.126,1.468)
      for(const s of [-1,1])m.box(x+s*.776,.972,6.676,.328,1.437,.108,storm,5)
    }
    window(m,-4.516,.957,6.631,1.087,1.477)
    for(const x of [-6.219,-.128])spaStep(m,x,1.063)
    spaStep(m,4.56,1.852)
    for(const x of [-5.41,-.932,.622,3.298])lantern(m,x,1.962,6.754)
    for(const [x,w]of [[-.132,1.427],[4.571,2.67]]){
      m.box(x,2.606,7.092,w,.119,1.318,white,0,1,true)
      awning(m,x,3.096,6.528,w,1.232,.359,slate,.061)
    }
    // Both storefronts share the raised walk and the sloping handrail.
    m.box(2.696,.02,7.424,6.314,.282,1.597,sand)
    m.face([-3.624,.041,6.62],[-3.624,.041,8.218],[-.46,.304,8.218],[-.46,.304,6.62],0,sand)
    m.face([-3.624,.041,8.218],[-.46,.041,8.218],[-.46,.304,8.218],null,0,sand)
    railing(m,-3.629,8.216,3.174,.048,.251)
    railing(m,-.461,8.216,6.314,.306,0)
    for(let i=0;i<2;i++){
      m.box(6.028+i*.272,.023,7.425,.284,.212-i*.105,1.501,sand)
      m.box(-6.239,.018,7.113+i*.617,1.346,.218-i*.109,.632,sand)
    }
    m.sign(-.131,1.673,6.912,.824,.579,{text:'CROSSROADS',sub:'BARBERSHOP'})
    m.sign(4.112,1.666,6.911,.719,.494,{text:'The Zen Zone',sub:'WELLNESS',paper:'#385956'})
    m.place(shift(b,1.889,2.278,turn))
    pitched(m,0,0,8.549,10.753,3.084,2.091)
    m.place(shift(b,-5.368,2.292,-turn))
    pitched(m,0,0,8.513,3.798,2.939,1.266)
    m.place(shift(b,3.817,-4.218,Math.PI))
    pitched(m,0,0,6.955,4.724,2.923,1.357)
    for(const x of [-2.233,1.992])window(m,x,1.045,2.473,1.011,1.203)
    return
  }
  m.sign(-1.906,1.783,6.722,.636,.269,{text:'OPEN',ink:'#fe6151',paper:'#1a2c43',border:'#8494fc'})
  for(const x of [-7.021,-5.495])pot(m,x,.018,7.212,.219,false,iron)
  for(const x of [1.175,2.846,4.364,5.509])shrub(m,7.754,x,.451,.269)
  m.place(shift(b,7.28,0,turn))
  for(const x of [-4.165,-.847])m.box(x,1.16,.062,.995,1.27,.106,white,16)
}
const zen={
  x:-125.86,z:692.3,angle:-2.49885,draw:wellness,
  collide(wall){
    wall(1.134,8.183,9.484,.093)
    for(const x of [-7.021,-5.495])wall(x,7.212,.462,.455)
  },
  plan({area,walk,row}){
    area(.455,12.463,28.125,11.685)
    area(-10.809,3.609,6.829,11.309)
    area(13.694,-.175,10.534,34.37)
    area(5.779,17.673,8.881,7.723)
    area(-9.037,17.261,6.315,7.919)
    walk(7.879,2.417,1.074,8.711)
    row(-10.538,2.457,2,0,[0],2.82)
    row(11.491,3.107,2,0,[0],2.847)
  }
}

function optionsOffice(m,b,near){
  m.place(b)
  if(!near){
    m.box(0,-.051,0,8.551,3.202,15.365,white,16)
    pitched(m,0,0,8.592,15.441,3.112,2.057)
    window(m,-2.783,.874,7.766,1.034,1.553,true)
    panes(m,2.067,.897,7.733,2.188,1.558,2,white,2,81)
    panes(m,-.49,.076,7.748,1.004,2.179,1,bronzeFrame,1,81)
    for(const s of [-1,1])m.box(-.491+s*1.256,.024,9.124,.124,2.578,.141,white)
    pitched(m,-.491,8.528,2.611,1.476,2.547,1.049)
    m.sign(-.49,2.891,9.549,.879,.618,{text:'INSURANCE',sub:'OPTIONS',ink:'#363e4e',paper:'#f7f4ee',border:'#454854'})
    for(const s of [-1,1]){
      m.place(shift(b,s*4.281,0,s*turn))
      for(const x of [-5.164,-1.329,3.618])window(m,x,1.042,.081,1.126,1.409)
    }
  }else{
    for(const x of [-1.591,-.739]){
      for(const z of [8.121,8.494])m.box(x,.028,z,.052,.434,.067,iron)
    }
    m.box(-1.167,.439,8.306,.951,.067,.466,iron)
    for(const x of [1.645,2.762,3.709])shrub(m,x,8.487,.462,.635)
    for(const x of [1.156,4.034])m.box(x,.035,11.461,1.756,.133,.201,0xe4bc56)
  }
}
const bronzeFrame=0x413c3a
const options={
  x:-144.86,z:710.9,angle:-2.712,draw:optionsOffice,
  collide(wall){
    for(const s of [-1,1])wall(-.491+s*1.256,9.124,.152,.143)
    wall(-1.167,8.306,.951,.466)
  },
  plan({area,row,walk}){
    area(1.175,14.782,16.769,13.935)
    area(5.973,5.673,6.028,17.092)
    walk(-.488,8.824,3.036,2.343)
    row(2.569,14.009,2,Math.PI,[],2.878)
    row(-1.894,13.239,1,0,[],2.692,0)
  }
}

const dentistSign={text:'Dr. Joseph Geraci',sub:'FAMILY DENTISTRY',paper:'#263428',border:'#dfd5bd'}
function dentistry(m,b,near){
  m.place(b)
  if(!near){
    m.box(0,-.058,0,13.098,3.092,9.647,0xbf6849,brick)
    courses(m,0,.153,4.837,13.112,2.868,0xbf6849)
    hip(m,0,0,14.018,10.582,3.063,2.073,0x887769,shingle,white)
    for(const x of [-4.657,-1.969,3.962])window(m,x,.762,4.907,1.257,1.786)
    panes(m,.421,.051,4.888,1.197,2.362,1,white,1,81)
    for(const x of [-6.315,6.346])m.box(x,.039,4.949,.097,3.025,.144,white)
    m.place(shift(b,-6.561,0,-turn))
    courses(m,0,.099,.017,9.643,2.931,0xbf6849)
    for(const x of [-3.083,2.481])window(m,x,.834,.088,1.126,1.774)
    board(m,.002,1.821,.072,1.428,.712,{text:'Dr. Joseph Geraci',sub:'DENTIST',paper:'#f5f3f0',ink:'#343331'})
    m.place(shift(b,0,-4.844,Math.PI))
    for(const x of [-4.618,2.002,4.025])window(m,x,.864,.068,1.204,1.643)
    panes(m,-.787,.065,.098,1.117,2.327,1,white,1,81)
    for(const angle of [-turn,turn]){
      m.place(shift(b,4.941,14.914,angle))
      if(angle===turn){
        m.box(0,.018,0,3.042,.362,.644,0xba6846,brick)
        for(const x of [-1.267,1.267])m.box(x,.341,0,.299,1.017,.409,0xb68458)
        m.box(0,.354,0,2.393,1.215,.224,iron)
      }
      m.sign(0,.952,.125,2.338,1.157,dentistSign)
    }
    return
  }
  for(const s of [-1,1]){
    shrub(m,s*6.984,5.614,.978,2.827)
    for(let i=0;i<4;i++)shrub(m,s*(2.169+1.231*i),5.977,.824,.87)
  }
  for(const z of [-2.47,-.931,.488,1.858,3.172])shrub(m,-7.281,z,.891,1.131)
}
const dentist={
  x:-175.91,z:664.6,angle:-1.0292,rotation:turn,draw:dentistry,
  collide(wall){wall(4.941,14.914,.646,3.047)},
  plan({area,row,walk}){
    area(-1.544,-8.694,21.133,6.579)
    area(-15.353,-8.726,11.741,4.729)
    area(11.644,-3.295,9.331,18.706)
    walk(.413,6.421,1.454,3.309)
    walk(5.204,7.211,10.847,1.33)
    walk(-.728,-5.547,1.271,1.483)
    row(11.994,2.151,2,Math.PI,[0],2.851)
  }
}
export const insurance=[east,west,zen,options,dentist]
