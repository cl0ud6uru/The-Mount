import {shift,turn,steel,iron,black,white,concrete,brick,panel,courses,panes,board,shrub} from './kit.js'
import {type} from './lettering.js'
import {sculpture} from '../sissyPatio.js'
import {surface} from '../pavement.js'

// The two footprints behind Grace were already gone in the Snapp views.
// The ends meet the two existing fence returns on Bardstown in mainStreet.
const fence=[
  [8.235,-35.325],[9.957,16.152],[6.685,16.528],[3.647,17.702],
  [-18.981,17.041],[-26.383,15.969],[-35.987,16.228],[-37.86,17.536],
  [-62.284,16.018],[-69.094,-27.815]
]
const bins=[[-35.91,-20.596,-.141,0x32594e],[-27.915,-21.168,-.084,0x374848],[-19.168,-20.128,.091,0x686b57]]
const benchX=-41.162,benchZ=19.532
const zinc=0x9b9d99,frame=0x29282b,limestone=0xbdb7ab,oxide=0x80503b
function spans(callback){
  for(let i=1;i<fence.length;i++){
    const [x,z]=fence[i-1],[u,v]=fence[i]
    callback((x+u)/2,(z+v)/2,Math.hypot(x-u,z-v),-Math.atan2(v-z,u-x),i)
  }
}
function diamond(c,w,h){
  c.strokeStyle='#8c918c';c.lineWidth=1.27;c.beginPath()
  for(let i=-21;i<42;i++){
    const x=i*w/21
    c.moveTo(x,0);c.lineTo(x+h,h);c.moveTo(x,0);c.lineTo(x-h,h)
  }
  c.stroke()
}
function tag(c,w,h){
  c.fillStyle='#38765e';c.fillRect(0,0,w,h)
  type(c,'OKOLONA',w*.5,h*.362,w*.917,h*.508,'#f4f0ed','italic 900 1em Arial')
  type(c,'F E N C E',w*.5,h*.804,w*.651,h*.227)
}
function fencing(m,b,near){
  spans((x,z,w,a,index)=>{
    const bay=shift(b,x,z,a),n=Math.ceil(w/3.36),pitch=w/n
    if(!near){
      m.place(bay)
      for(let i=0;i<n;i++){
        const t=i*pitch-w/2
        m.box(t,.021,0,.049,1.92,.052,zinc)
        m.box(t,0,0,.363,.127,.51,limestone,concrete)
      }
      for(const y of [.149,1.915])m.box(0,y,0,w,.046,.049,zinc)
    }else{
      for(const side of [0,Math.PI]){
        m.place(shift(bay,0,0,side))
        for(let i=0;i<n;i++){
          const u=(i+.5-n/2)*pitch
          m.sign(u,1.027,.004,pitch,1.779,diamond)
          if((i+index)%5===2||index===3)
            board(m,u+pitch*.343,1.739,.023,.543,.187,tag,white,.021)
        }
      }
    }
  })
  m.place(b)
}

// The roll-offs have open interiors, folded end plates, reinforcing ribs
// and paired skids resting on the remains of the old slab.
function container(m,b,x,z,a,tint,near){
  const bin=shift(b,x,z,a)
  m.place(bin)
  if(!near){
    m.box(0,.156,0,2.368,.113,6.333,0x4c3e36)
    for(const s of [-1,1]){
      m.box(.775*s,.014,0,.155,.157,6.101,iron)
      m.box(1.148*s,.173,0,.088,1.357,6.288,tint)
      m.box(0,.169,3.116*s,2.301,1.369,.097,tint)
      m.box(1.154*s,1.518,0,.162,.09,6.516,0x484338)
      m.box(0,1.517,3.163*s,2.436,.092,.137,0x565347)
    }
    return
  }
  for(const s of [1,-1]){
    m.place(shift(bin,0,0,s<0?Math.PI:0))
    for(let i=0;i<7;i++){
      const u=-3.02+i*1.001
      m.box(1.233,.206,u,.096,1.347,.103,tint)
      m.box(1.286,.191,u,.011,.093+.14*Math.abs(Math.sin(u*7)),.097,oxide)
    }
    for(const u of [-1.057,1.057]){
      m.box(u,.195,3.184,.073,1.288,.094,oxide)
      for(const h of [.348,1.238])m.box(u,h,3.251,.186,.086,.081,iron)
    }
    m.box(0,.218,3.195,2.223,.099,.088,oxide)
    m.box(0,.465,3.248,.457,.172,.128,iron)
    m.sign(-.048,1.111,3.173,.886,.283,{text:'ROLL-OFF',ink:'#cfcbc2'})
  }
}

function bench(m,b){
  m.place(shift(b,benchX,benchZ,-.053))
  const {rod}=sculpture(m,0,0)
  // Follow each narrow strap around the rounded seat and up the back.
  const profile=[[.276,.362],[.286,.445],[.227,.487],[-.131,.448],[-.205,.501],[-.284,.921],[-.269,.996],[-.211,1.007]]
  for(let i=-14;i<=14;i++){
    const x=i*.067
    for(let j=1;j<profile.length;j++){
      const [z,y]=profile[j-1],[v,h]=profile[j]
      const A=[x-.023,y,z],B=[x+.023,y,z],C=[x+.023,h,v],D=[x-.023,h,v]
      m.face(A,B,C,D,0,frame);m.face(D,C,B,A,0,black)
    }
  }
  for(const x of [-.829,.829]){
    for(const z of [-.213,.214])m.box(x,.023,z,.065,.413,.073,black)
    m.box(x,.396,.004,.053,.061,.543,frame)
    rod([x,.403,-.222],[x,.937,-.311],.03,.03,frame)
    rod([x,.445,.253],[x,.65,.251],.026,.026,frame)
    rod([x,.65,.251],[x,.732,.158],.026,.026,frame)
    rod([x,.732,.158],[x,.716,-.232],.026,.026,frame)
  }
  for(const [z,y] of [[-.313,.89],[-.115,.422],[.179,.445]])m.box(0,y,z,1.955,.042,.042,black)
  m.place(b)
}
const clearance={
  x:255.33,z:114.03,angle:2.72795,cleared:true,open:true,
  draw(m,b,near){
    fencing(m,b,near)
    for(const args of bins)container(m,b,...args,near)
    m.place(b)
    if(near){
      bench(m,b)
      for(const [x,z] of [[-12.75,-14.16],[-10.88,-15.113],[-9.227,-14.264],[-14.501,-16.088],[-13.383,-18.226]])
        shrub(m,x,z,1.566,1.67+.381*Math.cos(x))
    }
  },
  plan({area,walk}){
    // Preserve the brick sidewalk. Only the former curb cuts interrupt it.
    area(-17.534,-5.093,51.481,43.349,-.023,0x788452,surface.grass,-.012)
    area(-32.347,-15.294,24.69,21.921,-.024,0x998c78,surface.old,-.006)
    area(-25.006,-19.669,19.384,11.715,.064,0xb9ae91,surface.old,-.003)
    area(-33.712,-6.739,18.873,13.648,-.101,0x8f8679,surface.old,.001)
    area(-39.346,8.329,9.224,17.428,-.021,0x8d897c,surface.old,-.006)
    area(-23.61,9.181,3.463,21.831,-.106,0x656355,surface.old,-.002)
    area(-23.47,-1.882,26.361,5.271,-.045,0x817d6f,surface.old,.002)
    area(4.772,12.032,3.142,15.946,.038,0x968d7a,surface.old,-.002)
    for(let i=0;i<4;i++)area(4.968+.04*i,17.994+i*1.412,3.285,1.383,-.031,0xb9af9e,surface.stone,.01)
    for(const [x,z,w] of [[-23.128,20.951,4.173],[-40.741,18.236,11.531]])
      area(x,z,w,2.031,-.056,0xb0a998,surface.stone,.008)
    walk(benchX,benchZ,2.256,.873,-.053)
    // Narrow, irregular traces of grass break up the disused paving.
    for(let i=0;i<12;i++){
      const q=Math.sin(i*9.841)
      area(4.555+1.046*q,5.681+i*1.035,.279+.21*q,1.139,.292*q,0x72754d,surface.grass,.004)
    }
  },
  collide(solid){
    spans((x,z,w,a)=>solid(x,z,w,.092,a))
    solid(benchX,benchZ,1.994,.611,-.053)
    for(const [x,z,a] of bins)solid(x,z,2.512,6.447,a)
  }
}
const formerHouse={x:269.73,z:138.34,angle:2.84985,cleared:true,open:true,draw(){}}

const clay=0xc76149,stone=0xab9a87,alloy=0xbbbbb4,cream=0xe9e3d7
const entryX=1.761,glassZ=9.812,posts=[.339,3.172,6.044]
function allure(c,w,h){
  c.fillStyle='#e5e3dd';c.fillRect(0,0,w,h)
  c.fillStyle='#27272b';c.fillRect(0,h*.788,w,h*.212)
  type(c,'Allure',w*.5,h*.291,w*.776,h*.427,'#786959','italic 1em "Snell Roundhand", "Brush Script MT", Georgia')
  type(c,'Aesthetic Associates',w*.5,h*.612,w*.927,h*.147,'#37353b','italic 1em Georgia')
  type(c,'113  SNAPP  STREET',w*.5,h*.895,w*.689,h*.105,'#faf4ef')
  for(const x of [.027,.5,.973])for(const y of [.034,.749]){
    c.fillStyle='#635a56';c.beginPath();c.arc(x*w,y*h,.009*w,0,2*Math.PI);c.fill()
  }
}
function sideWall(m,b,s){
  m.place(shift(b,s*6.195,0,s*turn))
  const end=s>0?10.979:5.421,start=s>0?glassZ:10.978
  const w=end+start,mid=(end-start)*.5*s
  courses(m,mid,.013,.023,w,4.083,clay,brick,2.671)
  m.box(mid,4.054,.087,w+.116,.124,.161,cream)
  for(const x of s>0?[-6.788,.63,7.723]:[-5.203,10.754]){
    m.box(x,.167,.111,.103,3.934,.134,white)
    m.box(x,.101,.168,.103,.142,.247,white)
  }
  if(s<0){
    for(const [x,span,n] of [[1.696,8.139,7],[9.057,2.173,2]]){
      panes(m,x,.963,.101,span,2.399,n,alloy)
      m.box(x,1.434,.17,span,.053,.043,alloy)
      m.box(x,.869,.162,span+.113,.13,.259,stone)
    }
    board(m,6.915,2.66,.124,2.081,1.339,allure,iron,.09)
  }else{
    board(m,-8.296,2.837,.12,1.953,1.257,allure,iron,.09)
    for(const u of [-6.461,-5.947]){
      m.box(u,.112,.121,.052,3.957,.063,steel)
      m.box(u,1.811,.179,.237,.288,.247,steel)
    }
    m.box(9.34,.184,.195,3.153,.587,.369,steel,5)
  }
  m.place(b)
}
function glazing(m){
  const z=glassZ+.103
  // Slender aluminum framing divides a continuous transom from the
  // full-height display panes and the two central glass doors.
  panes(m,1.965,.093,z,7.681,3.158,1,alloy)
  for(const x of [-.927,.019,.789,2.731,3.752,4.771]){
    const transom=x!==.019&&x!==3.752
    m.box(x,.115,z+.069,.051,transom?3.121:2.291,.053,alloy)
  }
  m.box(1.965,2.334,z+.076,7.657,.058,.057,alloy)
  m.box(entryX,.108,z+.083,.071,2.246,.068,alloy)
  for(const s of [-1,1]){
    m.box(entryX+s*.946,.08,z+.084,.072,2.289,.067,alloy)
    m.box(entryX+s*.473,.095,z+.088,.927,.115,.066,alloy)
    m.box(entryX+s*.142,1.093,z+.163,.111,.277,.111,cream)
  }
  m.box(1.131,.125,z+.526,.969,.021,.503,iron)
  m.sign(2.254,1.582,z+.074,.488,.201,{text:'Allure',font:'italic 1em Georgia'})
  m.box(1.962,3.243,10.813,8.163,.114,2.13,stone,0,0,true)
  m.box(1.962,3.34,11.837,8.163,.184,.156,cream)
  m.box(1.962,3.529,11.845,8.163,.056,.192,white)
  for(const x of posts)m.box(x,.08,11.658,.131,3.228,.146,0x908f83)
}
function storefront(m,b,near){
  m.place(b)
  if(near){
    m.box(-4.026,3.64,11.102,.157,.164,.152,cream)
    m.box(-4.026,3.661,11.179,.093,.093,.045,frame)
    for(let i=0;i<13;i++)
      panel(m,-6.149+.339*i,.064,11.023,.013,4.011,0,0xb17057)
    const {round}=sculpture(m,4.567,14.75)
    for(const [x,z,r] of [[-.21,-1.159,.272],[.616,.915,.366],[-1.152,1.715,.289],[1.26,-1.714,.258]])
      round(x,.045,z,r,r*.651,r*.88,0x908678,6,3)
    shrub(m,12.021,13.116,.818,.973)
    m.box(-6.449,.053,-4.223,.303,.856,.728,0x97694d)
    m.box(-6.504,.907,-4.223,.391,.102,.812,steel)
    return
  }
  m.box(0,-.047,2.198,12.39,4.176,15.228,clay,brick)
  m.box(2.898,-.047,-8.198,6.594,4.167,5.566,clay,brick)
  m.box(-4.022,-.042,10.393,4.346,4.349,1.191,clay,brick)
  m.box(0,4.102,2.198,12.583,.128,15.36,0xc7c1b6,0,3)
  m.box(2.898,4.092,-8.198,6.732,.131,5.643,0xc8c6bf,0,3)
  m.box(-4.022,4.216,10.369,4.423,.189,1.354,cream,0,3)
  courses(m,2.163,.023,9.838,8.063,4.143,clay,brick,2.7)
  courses(m,-4.022,.015,11.014,4.346,4.134,clay,brick,2.348)
  m.box(-4.022,4.096,11.053,4.499,.126,.112,white)
  m.box(-4.022,2.173,11.081,2.688,1.453,.115,frame)
  m.sign(-4.022,2.896,11.147,1.993,1.315,allure)
  for(const s of [-1,1])sideWall(m,b,s)
  glazing(m)
  m.place(shift(b,2.898,-10.988,Math.PI))
  courses(m,0,.012,.014,6.594,4.061,clay,brick,2.597)
  m.box(-1.658,.033,.08,1.124,2.255,.106,0x686860)
  m.box(-1.216,1.04,.135,.101,.047,.067,cream)
  m.place(b)
}
const allures={
  x:-109.01,z:-114.96,angle:-.43501,open:true,draw:storefront,
  plan({area}){
    area(-8.534,1.461,4.708,32.994,0,0x797570,surface.old,-.015)
    area(8.409,1.207,4.413,33.634,0,0x817c76,surface.old,-.015)
    area(.479,-13.974,20.068,5.425,0,0x76706b,surface.old,-.014)
    area(-2.733,14.794,7.774,6.812,0,0xb6ac9a,surface.old,-.006)
    area(4.621,14.92,4.579,6.673,0,0xb5a990,surface.old,.002)
    area(1.847,15.121,1.322,6.541,0,0xc5baa4,surface.stone,.084)
    area(-.248,10.946,13.392,2.326,0,0xc5baa4,surface.stone,.104)
    area(-.026,17.687,21.489,1.198,.012,0xd6cbbb,surface.stone,.011)
  },
  collide(solid){
    solid(0,2.198,12.39,15.228)
    solid(2.898,-8.198,6.594,5.566)
    solid(-4.022,10.393,4.346,1.191)
    for(const x of posts)solid(x,11.658,.131,.146)
    solid(6.394,-9.34,.369,3.153)
    solid(-6.449,-4.223,.303,.856)
  }
}
export const snappCorner=[clearance,formerHouse,allures]
