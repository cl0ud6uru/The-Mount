// Three two-storey wings enclose the play lawn between Water and West.
// The gaps in the masonry are open passages from the street to the court.
import {shift,turn,iron,steel,black,slate,panel,courses,rail,shrub} from './kit.js'
import {sculpture} from '../sissyPatio.js'
import {surface} from '../pavement.js'
import {waterHouse} from './waterHouse.js'

const trim=0xeeeae0,clapboard=0xc4b89c,brick=67,clay=0xe3e0dc
const cement=0xb8ad98,wood=0x855c40,roof=0x535463
const gap=1.306,floor=2.914,eave=5.806

// Keep the brick courses horizontal across the triangular end walls and
// let the roof overhang the end gutters on both sides of the passage.
function pitched(m,x,z,w,d,y,rise){
  const span=w*.5+.412,Y=y+rise
  for(const s of [-1,1]){
    const v=z+s*(d*.5+.027),u=z+s*(d*.5+.312),r=z-s*(d*.5+.312)
    m.face([x-s*w*.5,y-.015,v],[x+s*w*.5,y-.015,v],[x,Y,v],null,brick,clay)
    const a=[x+s*span,y,u],b=[x+s*span,y,r],c=[x,Y,r],e=[x,Y,u]
    const top=([X,h,Z])=>[X,h+.148,Z]
    m.face(top(a),top(b),top(c),top(e),1,roof)
    m.face(e,c,b,a,0,trim)
    m.face(b,top(b),top(a),a,0,trim)
    m.face(a,top(a),top(e),e,0,trim)
    m.face(c,top(c),top(b),b,0,trim)
    m.box(x+s*w*.5,y-.059,z,.097,.197,d+.057,trim)
  }
}

function sash(m,x,y,z,w,h,split=2){
  m.box(x,y,z,w,h,.107,trim)
  const u=w-.194
  panel(m,x,y+.099,z+.055,u,h-.195,81)
  if(split===1)m.box(x,y+h*.5,z+.067,u,.035,.023,trim)
  else for(let i=1;i<split;i++){
    const p=(i===1&&split===3?.258:i===2&&split===3?.742:i/split)-.5
    m.box(x+p*u,y+.094,z+.068,.044,h-.192,.029,trim)
  }
  m.box(x,y-.024,z+.022,w+.033,.058,.169,trim)
}
function cladding(m,x,z,width){
  // Fine shadow lines below each lap, continuous through the two floors.
  for(let i=1;i<=27;i++)panel(m,x,.183+i*.201,z,width,.016,0,0x938974)
}
function passageDoor(m,x,y,z){
  m.box(x,y,z,1.068,2.169,.085,trim)
  m.box(x,y+.051,z+.044,.927,2.023,.046,0x47413a)
  m.box(x+.354,y+.917,z+.098,.098,.043,.092,steel)
}
function chair(m,b,x,paint){
  m.place(shift(b,x+.847,4.366,-.368))
  for(const s of [-1,1]){
    for(const z of [-.229,.229])m.box(.244*s,.026,z,.062,.449,.069,paint)
    m.box(.248*s,.587,.024,.084,.048,.548,paint)
    m.box(.244*s,.398,.248,.043,.224,.051,paint)
  }
  for(let i=-2;i<=2;i++)m.box(i*.113,.388,-.257,.097,.556-.034*i*i,.052,paint)
  m.box(0,.387,0,.584,.051,.561,paint)
}
function facade(m,side,inner,outer,z,near){
  const w=Math.abs(outer-inner),x=(inner+outer)/2
  const pier=inner+.516*side
  if(near){
    cladding(m,x,z+.008,w)
    m.box(pier,5.013,z+.227,.495,.335,.134,iron)
    m.box(pier,5.069,z+.302,.378,.204,.043,0xe4e1cf)
    return
  }
  m.box(pier,.017,z+.068,1.033,eave,.202,clay,brick)
  courses(m,pier,.023,z+.173,1.033,eave-.024,clay,brick,2.418)
  for(const a of [inner+1.079*side,outer-.119*side])
    m.box(a,.093,z+.035,.104,eave,.113,trim)
  const span=w-1.104
  for(const t of [.139,.516,.831]){
    const u=inner+side*(1.102+span*t),wide=t===.139
    for(const y of [.979,.979+floor])sash(m,u,y,z+.065,wide?2.375:1.446,1.442,wide?3:2)
  }
  m.box(x,5.674,z+.189,w,.165,.499,trim,0,0,true)
}
function stair(m,x){
  // One straight flight alongside a level, pedestrian-width passage.
  const {rod}=sculpture(m,x,0)
  for(let i=0;i<16;i++){
    const t=(i+.5)/16
    m.box(x+.676,.029+(i+1)*(floor-.029)/16-.071,2.166-t*4.332,1.103,.071,.296,wood,0,0,true)
  }
  for(const a of [.174,1.182]){
    rod([a,.02,2.142],[a,floor-.07,-2.172],.079,.079,0x523f34,4)
    rod([a,.996,2.187],[a,floor+.924,-2.163],.044,.044,iron,4)
  }
  for(let i=0;i<=8;i++){
    const t=i/8
    m.box(x+.175,.011+floor*t,2.138-t*4.267,.052,.976,.052,iron)
  }
}
function passage(m,b,x,near){
  m.place(b)
  if(!near){
    m.box(x,5.366,0,gap*2,.205,13.632,trim,0,0,true)
    m.box(x,5.57,0,gap*2,.154,13.724,slate,0,1)
    for(const s of [-1,1]){
      m.box(x,floor-.234,s*4.423,gap*2,.234,4.55,wood,0,0,true)
      m.box(x,5.279,s*6.771,gap*2,.247,.191,trim)
    }
    m.box(x-.591,floor-.224,0,1.429,.224,4.316,wood,0,0,true)
    m.box(x+.083,floor,.014,.049,.954,.048,iron)
    m.box(x+.083,floor+.934,.01,.056,.052,4.308,iron)
    stair(m,x)
  }else{
    for(const z of [-6.56,6.56]){
      for(let i=0;i<=16;i++)
        m.box(x+(i-8)*.157,floor,z,.023,.982,.023,0x898783)
      for(const y of [floor+.022,floor+.973])
        m.box(x,y,z,gap*2,.033,.039,steel)
    }
    for(const s of [-1,1]){
      m.place(shift(b,x+s*gap,0,-s*turn))
      for(const z of [-4.571,4.571])for(const y of [.056,floor])passageDoor(m,z,y,.035)
    }
  }
}

function condenser(m,x,z){
  m.box(x,.025,z,1.073,.108,1.035,cement)
  m.box(x,.126,z,.91,.689,.891,0x4c5356,5,6)
  for(const s of [-1,1])m.box(x+s*.437,.124,z+.449,.053,.701,.041,iron)
}
function endServices(m,b,x,s){
  m.place(shift(b,x,0,s*turn))
  for(const u of [-5.461,-2.336,2.598,5.561]){
    condenser(m,u,.809)
    m.box(u,.218,.092,.049,1.056,.133,steel)
    m.box(u,1.142,.107,.21,.309,.206,0xbcb6ad)
  }
  m.box(4.263,.242,.171,.921,1.727,.284,0x9e9d93)
  for(const u of [4.038,4.481])for(let i=0;i<4;i++)
    m.box(u,.512+i*.379,.337,.152,.163,.112,0xdddcd4)
}

const blue=0x2856bd,red=0xb13036
function doubleSlide(m){
  // Continuous troughs, raised lips, flat runouts and a shared central ridge.
  function point(x,i,h){
    const t=i/9
    return [x,1.131-.901*t*t*(3-2*t)+h,.591+2.094*t]
  }
  for(let i=0;i<9;i++){
    m.face(point(-.604,i,0),point(-.604,i+1,0),point(.604,i+1,0),point(.604,i,0),0,blue)
    m.face(point(.604,i,-.075),point(.604,i+1,-.075),point(-.604,i+1,-.075),point(-.604,i,-.075),0,0x1f3d85)
    for(const x of [-.604,0,.604]){
      for(const s of [-1,1]){
        const u=x+s*.038,j=s===1?i:i+1,k=s===1?i+1:i
        m.face(point(u,k,-.081),point(u,j,-.081),point(u,j,.12),point(u,k,.12),0,blue)
      }
      m.face(point(x-.038,i,.12),point(x-.038,i+1,.12),point(x+.038,i+1,.12),point(x+.038,i,.12),0,0x517ee2)
    }
  }
  m.box(0,.157,2.689,1.266,.081,.052,blue)
  for(const x of [-.514,.514])m.box(x,.061,2.493,.089,.139,.082,iron)
}
function playTower(m,b,near){
  m.place(shift(b,-.046,-27.83))
  if(!near){
    const a=[0,3.792,0]
    for(const s of [-1,1]){
      for(const k of [-1,1])m.box(.674*s,.068,.658*k,.091,3.078,.091,red)
      m.face([-s,3.141,s],[s,3.141,s],a,null,0,blue)
      m.face([s,3.141,s],[s,3.141,-s],a,null,0,0x2947a3)
    }
    m.box(0,3.076,0,2.04,.099,2.036,blue,0,0,true)
    m.box(0,1.021,0,1.447,.11,1.412,black,0,0,true)
    doubleSlide(m)
    return
  }
  const {rod}=sculpture(m,0,0)
  for(let i=0;i<5;i++)
    m.box(0,.237+i*.201,-1.764+i*.252,.891,.078,.265,black,0,0,true)
  for(const s of [-1,1]){
    rod([.453*s,.978,-1.832],[.453*s,1.976,-.711],.031,.031,blue,5)
    m.box(.453*s,.179,-1.849,.046,.843,.056,blue)
    m.box(.635*s,1.967,0,.079,.071,1.329,blue)
    for(let i=0;i<8;i++)m.box(.634*s,1.123,-.544+i*.151,.031,.847,.031,blue)
    for(let i=-2;i<=2;i++)rod([i*.338,3.151,s],[0,3.791,0],.021,.021,0x4363bf,4)
  }
  // Round viewing port on the West Street side of the play deck.
  for(let i=0;i<12;i++){
    const point=(j,r)=>[-.698,1.622+Math.cos(j*Math.PI/6)*r,Math.sin(j*Math.PI/6)*r]
    m.face(point(i,.274),point(i+1,.274),point(i+1,.545),point(i,.545),0,blue)
  }
}
function tufts(m,x,z){
  // Grass bends over the bases of the two mailboxes.
  for(let i=0;i<42;i++){
    const c=Math.cos(2.401*i),s=Math.sin(2.401*i),r=.456+.255*Math.sin(i*9.73)
    const point=(d,h,w)=>[x+c*d-s*w,h,z+s*d+c*w]
    const a=point(r*.57,.87-r*.383,.052),b=point(r*.57,.87-r*.383,-.052)
    const tint=[0x61652d,0x858642,0xb1a264][i%3]
    m.face(point(r*.33,.006,-.074),point(r*.33,.006,.074),a,b,0,tint)
    m.face(b,a,point(r,.974-r*1.036,0),null,0,tint)
  }
}
function court(m,b,near){
  playTower(m,b,near)
  if(near){
    m.place(b)
    for(const [x,z,n,pitch]of [[-10.181,-16.018,4,2.663],[-10.181,-28.602,3,2.687],
      [14.784,2.017,6,2.718],[32.443,2.023,6,2.718]])
      for(let i=0;i<n;i++)m.box(x,.018,z+(i+.5-n/2)*pitch,.154,.132,1.821,cement)
    for(const s of [-1,1]){
      m.place(shift(b,.008,-27.491+s*4.221,s===1?0:Math.PI))
      rail(m,0,0,0,8.187,1.131,black,.252)
      m.place(shift(b,s*4.088,-27.491,s*turn))
      if(s<0){
        for(const k of [-1,1])rail(m,2.446*k,0,0,3.559,1.131,black,.251)
      }else rail(m,0,0,0,8.431,1.131,black,.252)
    }
  }
  m.place(shift(b,-7.722,-22.272,-turn))
  for(const x of [-.587,.554]){
    if(!near){
      m.box(x,.012,0,.113,.604,.118,iron)
      m.box(x,.374,0,1.053,1.274,.503,0x25282c)
    }else{
      m.box(x,.02,0,.239,.048,.223,iron)
      m.box(x,1.644,0,1.082,.039,.554,iron)
      panel(m,x,.379,.254,.018,1.261,0,iron)
      for(let j=0;j<7;j++){
        const y=.377+j*.18
        panel(m,x,y,.255,1.038,.012,0,iron)
        for(const k of [-1,1]){
          panel(m,x+.416*k,y+.078,.258,.056,.034,0,steel)
          panel(m,x+.137*k,y+.071,.258,.039,.046,0,0xbcb9ae)
        }
      }
      tufts(m,x*2.902,-.052)
    }
  }
}
function wing(m,b,s,inner,outer,back,front,near){
  const w=Math.abs(outer-inner),d=front-back,x=(inner+outer)/2,z=(front+back)/2
  m.place(b)
  if(!near){
    m.box(x,-.064,z,w,.291,d,cement)
    m.box(x,.168,z,w,eave-.133,d,clapboard)
  }
  facade(m,s,inner,outer,front,near)
  m.place(shift(b,0,0,Math.PI))
  facade(m,-s,-inner,-outer,-back,near)
  if(near){
    m.place(shift(b,inner,z,-s*turn))
    courses(m,0,.086,.009,d,eave-.084,clay,brick,2.575)
  }else{
    m.place(shift(b,x,z,s*turn))
    pitched(m,0,0,d,w,eave,1.886)
    m.place(shift(b,outer,z,s*turn))
    courses(m,0,.086,.019,d,eave-.084,clay,brick,2.575)
    for(const k of [-1,1]){
      m.box(k*(d*.5-.652),.02,.088,1.305,eave,.166,clay,brick)
      m.box(k*(d*.5-.269),.062,.212,.077,5.848,.083,trim)
    }
    m.box(0,6.118,.103,.371,.308,.182,iron)
    m.box(0,6.142,.203,.312,.172,.046,steel)
  }
}

function planCourt({area,row,walk,lawn,tree}){
  // Parking off Water runs along the brick gables. On West the two short
  // rows are separated by the walk into the lawn and the mailbox cluster.
  area(23.432,2.313,19.389,18.442)
  area(23.838,13.314,7.184,10.187)
  row(16.995,2.017,6,-turn,[0,1,2,4,5],2.718)
  row(30.226,2.023,6,turn,[1,3],2.718)
  area(-16.606,-21.891,12.845,22.717)
  row(-12.399,-16.018,4,turn,[0,2],2.663)
  row(-12.399,-28.602,3,turn,[1],2.687)
  lawn(-12.477,-22.637,5.081,3.274)
  walk(-8.962,-22.392,1.423,26.373)
  walk(-13.921,-10.076,9.759,1.411)
  walk(-14.146,-33.269,10.175,1.271)
  walk(2.817,-9.321,23.819,1.351)
  walk(2.879,-35.265,24.737,1.39)
  walk(14.883,-22.607,1.323,26.939)
  walk(13.849,-.193,1.263,16.842)
  walk(23.426,-7.676,18.249,1.321)
  area(.005,-27.491,8.214,8.494,0,0x393637,surface.old,.023)
  tree(-2.472,11.588,9.076)
  tree(-15.244,-8.916,4.116)
  tree(10.901,-18.271,4.567)
  tree(9.372,-32.544,3.745)
}
function courtCollisions(wall){
  wall(-7.722,-22.272,.527,2.231)
  wall(-.046,-27.463,1.569,4.859)
  for(const s of [-1,1]){
    wall(0,-27.491+s*4.221,8.192,.101)
    wall(-4.088,-27.491+s*2.446,.099,3.559)
  }
  wall(4.088,-27.491,.102,8.437)
}
function apartment(x,z,angle,rotation,w,mid,left,right,serviceEnd,{main=false,number}={}){
  // Opposite halves step forward by different amounts. Preserve their
  // surveyed outlines while removing the collision across the passage.
  const halves=[[-1,mid-gap,-w*.5,...left],[1,mid+gap,w*.5,...right]]
  const end=serviceEnd*w*.5
  return {
    x,z,angle,rotation,open:true,
    draw(m,b,near){
      for(const half of halves)wing(m,b,...half,near)
      passage(m,b,mid,near)
      if(near){
        // The two entries seen from West have diagonal numbers on the right pier.
        if(number){
          m.place(b)
          const pier=mid+gap+.516
          for(let i=0;i<number.length;i++)
            m.sign(pier+(i-1)*.285,3.17-(i-1)*.263,right[1]+.188,.289,.532,{text:number[i],ink:'#17171a'})
        }
        endServices(m,b,end,serviceEnd)
        chair(m,b,mid,main?0xa3383d:trim)
      }
      if(main)court(m,b,near)
    },
    collide(wall){
      for(const [,inner,outer,lo,hi]of halves)
        wall((outer+inner)*.5,(lo+hi)*.5,Math.abs(outer-inner),hi-lo+.124)
      wall(mid+.682,.011,1.129,4.404)
      wall(mid+.847,4.366,.584,.559,-.368)
      for(const u of [-5.461,-2.336,2.598,5.561])
        wall(end+serviceEnd*.809,-serviceEnd*u,1.044,1.073)
      if(main)courtCollisions(wall)
    },
    plan(layout){
      layout.walk(mid,0,gap*2,18.023)
      if(main)planCourt(layout)
    }
  }
}

const waterWing=apartment(105.92,238.37,2.60461,0,23.74,.097,[-7.777,7.148],[-7.24,7.781],1,{main:true})
const gardenWing=apartment(81.44,275.25,1.02582,turn,23.76,.112,[-7.646,7.634],[-7.206,7.634],-1,{number:'190'})
const westWing=apartment(72.64,247.5,2.60479,-turn,29.95,2.796,[-7.659,6.614],[-7.277,7.658],1,{number:'180'})

function porch(m){
  m.box(-2.853,.033,1.163,4.857,.787,2.284,0x93765b,72)
  m.box(-2.853,.777,1.163,4.99,.113,2.379,wood)
  for(const x of [-5.119,-.559])m.box(x,.857,2.192,.139,2.675,.143,trim)
  m.box(-2.827,3.477,1.167,5.268,.207,2.567,trim,0,1,true)
  passageDoor(m,-2.474,.883,.044)
  sash(m,-4.102,1.561,.071,1.188,1.376)
  for(let i=0;i<=19;i++)m.box(-5.119+i*.24,.887,2.189,.071,.811,.061,wood)
  m.box(-2.846,1.664,2.189,4.699,.086,.108,wood)
  const {rod}=sculpture(m,0,0)
  for(const z of [.801,2.103]){
    for(let i=0;i<=4;i++){
      const h=.867-i*.201
      m.box(i*1.529-.421,.026,z,.089,h+.806,.084,wood)
    }
    rod([-.442,1.731,z],[5.739,.939,z],.059,.059,wood,4)
    rod([-.442,.871,z],[5.739,.077,z],.078,.078,wood,4)
  }
  m.face([-.471,.893,.832],[-.471,.893,2.092],[5.768,.083,2.092],[5.768,.083,.832],72,0xbd986e)
}
function dwelling(m,b,near){
  m.place(b)
  if(near){
    const {rod}=sculpture(m,0,0)
    for(const s of [-1,1]){
      m.box(s*5.746,.066,9.171,.091,3.999,.111,trim)
      rod([s*5.745,4.055,9.178],[s*6.195,4.362,9.222],.061,.061,trim,5)
    }
    m.box(.769,.079,9.189,.038,3.778,.062,steel)
    m.box(.77,2.078,9.208,.242,.313,.159,steel)
    for(const x of [.102,.441])
      m.box(x,1.457+(x-.1),9.163,.194,.271,.148,0x85847f)
    condenser(m,.789,9.937)
    for(const [x,z,r,h]of [[-5.218,10.488,1.003,1.329],[-4.453,10.992,1.09,1.224],[-3.203,11.446,.805,.903],
      [-1.564,10.748,1.088,1.471],[4.425,10.168,1.204,1.482],[5.745,10.212,.768,1.026],[7.316,7.487,.88,1.18]])
      shrub(m,x,z,r,h)
    return
  }
  // Water Street sees the brick gable and the half-exposed basement.
  m.box(0,-.04,3.067,11.71,1.484,11.934,cement)
  m.box(0,1.404,3.067,11.71,2.842,11.934,clay,brick)
  courses(m,0,1.412,9.048,11.717,2.821,clay,brick,2.426)
  pitched(m,0,3.067,11.71,11.934,4.227,2.047)
  for(const x of [-3.247,-.701,2.589])
    sash(m,x,x===-.701?3.09:2.873,9.118,1.215,x===-.701?1.159:1.428,1)
  sash(m,-3.692,.332,9.095,1.101,1.118,1)
  sash(m,2.956,.684,9.095,1.145,.694)
  m.box(-1.469,-.05,-5.971,8.758,3.569,6.133,clay,brick)
  pitched(m,-1.469,-5.908,8.756,6.16,3.488,1.733)
  m.place(shift(b,-1.469,-9.038,Math.PI))
  courses(m,0,.013,.021,8.741,3.455,clay,brick,2.426)
  for(const x of [-2.436,.674,2.662])sash(m,x,1.117,.075,1.222,1.57,1)
  for(const s of [-1,1]){
    m.place(shift(b,s*5.861,0,s*turn))
    courses(m,-s*3.067,1.409,.019,11.932,2.822,clay,brick,2.426)
    if(s<0){
      for(const x of [-.742,3.697,6.846])sash(m,x,1.913,.069,1.259,1.477,1)
    }else{
      sash(m,-7.311,1.818,.073,2.115,1.743,3)
      sash(m,1.133,1.852,.073,1.238,1.724,1)
      porch(m)
    }
  }
}
const corner={
  x:147.59,z:259.63,angle:2.58602,draw:dwelling,
  collide(wall){
    wall(7.015,2.853,2.347,4.981)
    wall(7.315,-2.662,1.381,6.177)
    wall(.789,9.937,1.053,1.022)
  },
  plan({area,walk}){
    area(13.669,-7.297,20.106,3.267,0,0xa09584,surface.old)
    walk(7.327,-6.349,1.321,1.733)
  }
}
export const waterStreet=[waterWing,gardenWing,westWing,corner,waterHouse]
