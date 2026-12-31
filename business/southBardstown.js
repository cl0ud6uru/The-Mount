import {turn,white,black,iron,steel,brick,metal,concrete,shift,flat,panes,entrance,
  courses,vent,bollard,board,lantern,pylon,shrub,gable,hip,awning} from './kit.js'
import {type} from './lettering.js'
import {sculpture} from '../sissyPatio.js'
import {surface} from '../pavement.js'

function circleMark(c,w,h){
  c.save();c.scale(w/96,h/96)
  c.fillStyle='#fdf9eb'
  c.beginPath();c.arc(48,48,46,0,Math.PI*2);c.fill()
  c.fillStyle='#ca2034';c.beginPath()
  for(const [x,y] of [[28,17],[45,17],[45,41],[67,17],[87,17],[60,47],[88,80],[66,80],[45,54],[45,80],[28,80]])
    c.lineTo(x,y)
  c.fill();c.restore()
}
function circleName(c,w,h){
  c.fillStyle='#ca2034';c.fillRect(0,0,w,h)
  type(c,'CIRCLE',w*.383,h*.525,w*.718,h*.669)
  c.save();c.translate(w*.748,h*.053)
  circleMark(c,w*.233,h*.894)
  c.restore()
}
function cardReader(c,w,h){
  c.save();c.scale(w/118,h/90)
  c.fillStyle='#252729';c.fillRect(0,0,118,90)
  c.fillStyle='#81898c';c.fillRect(4,5,68,47)
  c.fillStyle='#2e4f5f';c.fillRect(9,8,58,40)
  type(c,'Welcome',38,29,46,10)
  c.fillStyle='#afa993';c.fillRect(86,6,24,4)
  for(let k=0;k<12;k++)c.fillRect(85+k%3*9,18+7*Math.floor(k/3),7,5)
  for(const [j,grade] of ['87','89','93'].entries()){
    c.fillStyle='#ffda49';c.fillRect(10+j*35,62,28,22)
    type(c,grade,24+j*35,73,21,15,'#1b1c1f')
  }
  c.restore()
}
function nozzle(m){
  m.sign(0,1.338,.367,.862,.636,cardReader)
  m.box(.491,1.154,.384,.088,.234,.09,black)
  m.box(.491,1.268,.43,.103,.069,.047,0xb63736)
  const {rod}=sculpture(m,0,0)
  const loop=[[.616,1.962,.136],[.781,1.728,.208],[.908,.777,.291],
    [.889,.513,.424],[.766,.441,.489],[.556,.547,.506],
    [.491,1.165,.438]]
  for(let j=1;j<loop.length;j++)rod(loop[j-1],loop[j],.021,.021,black,4)
}

// 117 S Bardstown Rd. The ice machines and accessible aisle are on the
// Bardstown side of the shop. The doors look across the islands to KY 44.
const fascia=0xd92e37,amber=0xf38837,pearl=0xded4c7,base=0x845e44
function ice(m,x,z){
  m.box(x,.049,z,1.193,1.716,.907,white)
  board(m,x,1.097,z+.492,1.108,1.018,{text:'ICE',sub:'BAGGED ICE',paper:'#264885'},silver,.046)
  m.box(x,.161,z+.467,.971,.298,.091,steel,5)
}
// The pump-facing glass is recessed behind the short wall on the
// right. The awning turns on the diagonal between the two parking rows.
const storeWall=[[-6.289,4.872],[4.277,4.872],[4.277,6.523],[10.117,6.523],
  [10.117,-8.864],[-9.724,-8.864],[-9.724,1.437]]
const circleAnchor={x:325.61,z:269.99,angle:2.57868}
const storePlan=storeWall.map(([u,v])=>{
  const {x,z}=shift(circleAnchor,v,-u)
  return [x,z]
})
function cornerStore(m){
  const roof=z=>4.182+.019*z,trim=0xf2eadd
  for(let i=0;i<storeWall.length;i++){
    const [x,z]=storeWall[i],[u,v]=storeWall[(i+1)%storeWall.length]
    const run=Math.hypot(u-x,v-z),dx=(z-v)/run,dz=(u-x)/run
    const a=(y,t=0)=>[x+dx*t,y,z+dz*t],c=(y,t=0)=>[u+dx*t,y,v+dz*t]
    const n=Math.ceil(run/2.986)
    for(let j=0;j<n;j++){
      const l=j/n,r=(j+1)/n
      const p=(k,h)=>[x+(u-x)*k,h,z+(v-z)*k]
      m.face(p(l,-.036),p(r,-.036),p(r,.926),p(l,.926),brick,base)
    }
    m.face(a(.919),c(.919),c(4.773),a(4.773),62,pearl)
    m.face(c(roof(v)-.047),a(roof(z)-.047),a(4.79),c(4.79),0,0x585962)
    m.face(a(4.642,.045),c(4.642,.045),c(4.863,.045),a(4.863,.045),0,trim)
    m.face(a(4.863,.045),c(4.863,.045),c(4.863,-.196),a(4.863,-.196),0,trim)
    m.box(x,4.64,z,.164,.221,.151,trim)
  }
  const sheet=(x,z)=>[x,roof(z),z]
  for(const [a,c] of [[6,0],[0,1],[2,3]]){
    const [x,z]=storeWall[a],[u,v]=storeWall[c]
    m.face(sheet(x,z),sheet(u,v),sheet(u,-8.864),sheet(x,-8.864),0,0x37383d)
  }
  for(let i=0;i<14;i++){
    const x=-9.239+i*1.421
    const end=x< -6.289?x+11.161:x<4.277?4.872:6.523
    m.face([x,roof(end)+.008,end],[x+.036,roof(end)+.008,end],
      [x+.036,4.023,-8.823],[x,4.023,-8.823],0,0x4a4c51)
  }
  for(const [x,z,w,d,h] of [[-4.552,-2.061,1.554,1.771,.966],[2.548,.728,1.264,1.94,1.071],
    [-7.983,-.145,.848,.876,.551],[-7.912,-1.687,.826,.911,.564],[-.994,-4.364,.916,.823,.681],
    [7.443,-.651,.781,.998,.584],[-2.482,-5.869,.638,.631,.494]])
    vent(m,x,roof(z)-.024,z,w,d,h)
  // Matching red sheets share their two mitered corners.
  const edges=[[-9.735,-8.434,-11.229,-8.434],[-9.735,1.437,-11.229,2.054],
    [-6.289,4.886,-6.908,6.369],[-5.596,4.886,-5.596,6.369]]
  const at=(i,y,k=0)=>[edges[i][k],y,edges[i][k+1]]
  for(let j=1;j<edges.length;j++){
    const l=at(j-1,3.203,2),r=at(j,3.203,2),L=at(j-1,4.137),R=at(j,4.137)
    m.face(l,r,R,L,metal,fascia)
    m.face(L,R,r,l,0,0xb52334)
    m.face(at(j-1,2.957,2),at(j,2.957,2),r,l,0,fascia)
  }
  m.face(at(0,3.201),at(0,3.203,2),at(0,4.137),null,0,fascia)
  awning(m,1.446,3.203,4.882,5.786,1.468,.934,fascia,.246)
}
function convenience(m,b,near){
  m.place(b)
  if(!near){
    cornerStore(m)
    panes(m,-.942,1.014,4.917,10.336,2.205,10,black,2,85)
    panes(m,-3.728,.187,4.991,4.581,2.918,5,iron,1,85)
    entrance(m,-3.641,.117,5.144,1.733,2.61,iron)
    for(const x of [-5.731,-1.659]){
      m.box(x,.019,6.815,.496,3.527,.51,pearl)
      m.box(x,.023,6.815,.532,.871,.549,base,brick)
    }
    m.box(-3.69,3.123,5.964,4.635,2.389,2.368,pearl,62,0,true)
    m.box(-3.69,5.482,5.965,4.966,.159,2.541,white)
    board(m,-3.69,4.476,7.189,3.159,.994,circleName,fascia)
    m.box(-3.69,3.893,7.207,3.147,.147,.145,amber)
    m.place(shift(b,-8.007,3.157,-turn/2))
    panes(m,0,.982,.034,4.638,2.187,4,iron,2,85)
    m.place(shift(b,-9.724,0,-turn))
    panes(m,.168,1.003,.047,2.237,2.179,2,iron,2,85)
    m.place(shift(b,0,0,Math.PI))
    m.box(5.434,.006,8.882,1.297,2.375,.126,iron)
    m.box(5.434,.045,8.961,1.183,2.298,.092,pearl)
    m.box(5.004,1.026,9.036,.131,.066,.085,steel)
    m.place(b)
    return
  }
  for(const x of [1.174,2.517])ice(m,x,5.565)
  for(const x of [-.828,.046]){
    m.box(x,.058,5.609,.856,1.151,.762,0x32569c,5)
    m.box(x,1.218,5.609,.862,.368,.724,0xa62a2c)
  }
  for(const x of [5.142,9.171])
    m.sign(x,2.405,6.569,.801,1.276,{text:'79¢',sub:'FOUNTAIN',paper:'#d53836'})
  board(m,7.141,2.603,6.59,1.78,.978,{text:'ATM',paper:'#1e3356'},white,.061)
  m.place(shift(b,-9.738,0,-turn))
  for(const x of [-3.681,-2.257])ice(m,x,.628)
  m.box(.471,.036,.709,1.063,2.112,1.082,0xb52334)
  board(m,.471,1.405,1.278,.935,1.236,{text:'MOVIES',sub:'RENTALS',paper:'#bb2432'},fascia,.065)
  m.box(.471,.645,1.327,.411,.553,.176,0x8d1f2a)
  m.box(5.383,.026,.822,.059,2.057,.057,steel)
  board(m,5.381,1.88,.822,.432,.637,{text:'P',sub:'RESERVED',paper:'#295592'},white,.066)
  m.place(shift(b,-8.007,3.157,-turn/2))
  for(const x of [-1.189,1.193])
    m.sign(x,2.033,.131,.772,1.167,{text:'79¢',sub:'FOUNTAIN',paper:'#d53836'})
  m.place(b)
}
const circleStore={...circleAnchor,rotation:turn,draw:convenience,
  revision:{p:storePlan,height:5.641,roofColor:0x37383d},
  plan({area,walk,lawn,row}){
    area(1.921,6.824,54.324,30.733)
    area(-30.921,6.992,21.119,10.186)
    area(-29.83,-.511,12.993,16.481)
    walk(.155,7.348,21.974,5.752)
    walk(-10.446,.191,3.213,16.942)
    walk(-7.874,3.671,4.034,3.555)
    row(-14.749,-1.102,4,turn,[1,2,3],3.005,0)
    row(2.191,13.061,8,0,[0,2,3],2.806)
    lawn(-28.216,-8.396,13.485,3.585)
  },
  collide(solid,post){
    for(const x of [-5.731,-1.659])solid(x,6.815,.54,.55)
    solid(1.845,5.565,2.532,.919)
    solid(-.389,5.609,1.721,.769)
    solid(-10.366,-2.964,.919,2.611)
    solid(-10.446,.471,1.104,1.081)
    post(-10.56,5.383,.047)
  }}

const pumps=[-20,-12,-4,4,12,20]
// Lettering, grade colours and posted prices from the Dec 2024 corner view.
function prices(c,w,h){
  for(const [i,grade,price,color,paper] of [
    [0,'UNL','2.65','#ff5d54','#1c376d'],[1,'DSL','3.09','#72ee4d','#163124']]){
    const y=h*i/3
    c.fillStyle=paper;c.fillRect(0,y,w,h*.319)
    type(c,grade,w*.156,y+h*.054,w*.231,h*.064)
    type(c,price,w*.567,y+h*.184,w*.704,h*.201,color,'bold 1em monospace')
    type(c,'9',w*.936,y+h*.094,w*.061,h*.064,color)
    type(c,'10',w*.938,y+h*.202,w*.083,h*.052,color)
  }
  c.fillStyle='#f47c39';c.fillRect(0,h*.668,w,h*.332)
  for(const [j,t] of ['kickstart','your','day'].entries())
    outlined(c,t,w*.363,h*(.731+j*.103),w*.623,h*.071,chalk,ink)
  c.fillStyle='#c51d32';c.fillRect(w*.704,h*.706,w*.26,h*.269)
  c.save();c.translate(w*.708,h*.765);circleMark(c,w*.25,h*.141);c.restore()
}
const priceSign=[-26.603,23.776,-turn+.105]
function fuelBoard(m,b){
  m.place(shift(b,...priceSign))
  for(const x of [-1.001,1.001]){
    m.box(x,.022,0,.109,4.882,.168,white)
    m.box(x,.015,0,.336,.312,.445,pearl,concrete)
  }
  m.box(0,1.772,0,1.993,2.733,.221,white)
  m.box(0,4.468,0,1.782,1.798,.264,white)
  m.box(0,4.857,0,1.519,1.279,.289,fascia)
  m.box(0,4.599,0,1.521,.186,.288,amber)
  for(const a of [0,Math.PI]){
    m.place(shift(b,priceSign[0],priceSign[1],priceSign[2]+a))
    m.sign(0,5.491,.157,1.166,1.164,circleMark)
    m.sign(0,3.123,.123,1.906,2.529,prices)
  }
  m.place(b)
}
function forecourt(m,b,near){
  m.place(b)
  if(!near){
    // The overhead view shows a recessed metal roof, with two rails above
    // the pumps. The grade falls along the islands. Use the midpoint height.
    m.box(0,4.713,0,46.782,.257,9.157,0xafa99d,0,3,true)
    m.box(0,4.956,0,46.813,.158,9.201,amber)
    m.box(0,5.109,0,46.841,.073,9.228,white)
    m.box(0,5.139,0,46.738,.049,9.106,0xd4d1c9,0,metal)
    for(const s of [-1,1]){
      m.box(0,5.18,s*4.558,46.87,.766,.132,fascia)
      m.box(s*23.369,5.18,0,.132,.766,9.011,fascia)
      m.box(0,5.187,s*2.67,46.691,.107,.115,0x928879)
    }
    for(const x of pumps)m.box(x,5.187,0,.119,.129,9.046,0x948d83)
    for(const end of [-turn,turn]){
      m.place(shift(b,0,0,end))
      m.sign(end<0?1.466:0,5.56,23.481,5.351,1.052,circleName)
    }
    fuelBoard(m,b)
    m.place(b)
    for(const x of pumps){
      m.box(x,.002,0,1.25,.183,5.518,0xb5b0a4,concrete)
      m.box(x,.171,0,.727,1.615,1.245,iron)
      m.box(x,.261,0,.741,.703,1.223,pearl)
      m.box(x,1.773,0,.836,.34,1.461,fascia)
      m.box(x,2.109,0,.869,.097,1.503,amber)
      for(const s of [-1,1]){
        m.box(x,.137,s*1.869,.41,4.601,.412,white)
        m.box(x,.088,s*1.869,.439,.614,.441,0x414754)
      }
    }
    return
  }
  for(const [j,x] of pumps.entries()){
    for(const s of [-1,1]){
      m.place(shift(b,x,0,s*turn))
      nozzle(m)
      m.sign(0,1.938,.427,.319,.234,{text:String(1+2*j+(s+1)/2)})
      m.place(b)
      for(const dx of [-1.842,1.842])
        m.box(x+dx,4.631,s*2.197,.844,.098,.574,white,0,0,true)
      m.box(x,.147,s*2.306,.672,.842,.489,0x56575b)
      m.box(x,.937,s*2.306,.693,.106,.506,iron)
    }
    board(m,x,.717,2.576,.726,.984,{text:'79¢',sub:'POLAR POP',paper:'#c72e38'},iron,.09)
  }
  lantern(m,3.644,14.288,7.494)
  lantern(m,-26.896,18.402,4.606,true)
}
const circleFuel={x:302.18,z:254.58,angle:-2.1601,open:true,draw:forecourt,
  plan({area,lawn}){
    const apron=(x,z,w,d,a=0)=>area(x,z,w,d,a,0xa29d96,surface.old,-.009)
    apron(1.426,.084,61.689,25.893)
    apron(24.446,7.268,31.272,12.877,.087)
    apron(32.377,.927,11.362,18.439,.536)
    apron(8.954,20.079,9.844,19.479,-.104)
    apron(13.702,12.332,12.224,9.354,.211)
    area(0,.016,48.371,7.614,0,0xb7ab99,surface.stone,-.003)
    lawn(-12.083,18.989,31.653,10.341)
    lawn(-30.308,17.877,5.283,13.176)
  },
  collide(solid,post){
    for(const x of pumps)solid(x,0,.953,5.234)
    post(3.644,14.288,.294)
    post(-26.896,18.402,.294)
    solid(priceSign[0],priceSign[1],2.331,.441,priceSign[2])
  }}

// Hand-painted outlined type and inset clover, shared by wall and pole signs.
function partsLogo(c,w,h){
  c.save();c.scale(w/368,h/129)
  c.lineJoin='round';c.textBaseline='middle';c.font='900 100px Arial'
  function word(text,x,y,width,sy){
    c.save();c.translate(x,y);c.scale(width/c.measureText(text).width,sy)
    for(const [stroke,n] of [['#151c1c',15],['#fffdf4',10]]){
      c.strokeStyle=stroke;c.lineWidth=n;c.strokeText(text,0,0)
    }
    c.fillStyle='#097049';c.fillText(text,0,0);c.restore()
  }
  word('O',6,62,107,1.39)
  word('’',106,45,28,1.15)
  word('Reilly',133,46,228,.92)
  c.fillStyle='#fffdf4';c.beginPath();c.ellipse(59,59,27,27,0,0,2*Math.PI);c.fill()
  c.fillStyle='#168851'
  for(const [x,y] of [[47,58],[59,46],[71,58]]){
    c.beginPath();c.arc(x,y,10,0,Math.PI*2);c.fill()
  }
  c.beginPath();c.moveTo(57,55);c.lineTo(52,78);c.lineTo(62,78);c.lineTo(61,55);c.fill()
  c.restore()
}
function outlined(c,text,x,y,w,h,fill,edge,font='900 100px Arial'){
  c.save();c.translate(x,y);c.textAlign='center';c.textBaseline='middle'
  c.font=font;c.lineJoin='round';c.scale(w/c.measureText(text).width,h/74)
  c.lineWidth=15;c.strokeStyle=edge;c.strokeText(text,0,2)
  c.fillStyle=fill;c.fillText(text,0,2);c.restore()
}
const chalk='#fff9e5',ink='#17191c'
function partsWall(c,w,h){
  partsLogo(c,w*.431,h)
  outlined(c,'AUTO PARTS',w*.704,h*.563,w*.563,h*.482,chalk,ink)
}
function partsRoad(c,w,h){
  c.fillStyle='#ce2934';c.fillRect(0,0,w,h)
  c.save();c.translate(.027*w,.113*h);partsLogo(c,.55*w,.784*h);c.restore()
  for(const [j,line] of ['AUTO','PARTS'].entries())
    outlined(c,line,w*.773,h*(.303+.411*j),w*(.29+j*.045),h*.308,chalk,ink)
}
function partsStore(m,b,near){
  m.place(b)
  const cream=0xe1d9cb,green=0x24503b
  if(!near){
    flat(m,0,0,30.692,21.681,5.282,cream,metal,green)
    courses(m,0,.014,10.851,30.689,5.194,cream,metal,4.98)
    // The raised red surround steps forward of eight tall glass bays.
    m.box(4.055,.031,10.942,16.101,5.81,.45,0xd72130,metal)
    panes(m,4.055,.137,11.201,11.893,3.421,9,iron,1,85)
    entrance(m,3.69,.106,11.348,1.162,2.567,green,false)
    m.sign(4.061,4.673,11.221,7.428,1.245,partsWall)
    for(const x of [-5.42,13.43])m.box(x,3.681,10.939,.533,.109,.291,black)
    m.place(shift(b,15.371,0,turn))
    courses(m,0,.017,.012,21.657,5.196,cream,metal,4.982)
    for(const x of [-5.616,3.245])m.box(x,3.72,.061,.543,.138,.232,iron)
    m.box(3.211,.052,.061,1.11,2.148,.095,cream,68)
    m.place(b)
    for(const x of [-8.474,2.837])vent(m,x,5.421,-3.363,2.221,1.882,.566)
    pylon(m,b,31.127,34.957,turn-.074,4.646,1.545,4.694,partsRoad,iron,.293)
    return
  }
  m.sign(3.68,2.468,11.475,.793,.171,{text:'10572'})
  for(let i=0;i<9;i++)if(i!==4){
    const x=4.052+(i-4)*1.315
    m.sign(x,1.291,11.287,1.091,.219,{text:['FREE','WIPERS','FILTERS','DELIVERY','','BULBS','LOANER','FREE','BATTERY'][i],paper:'#378748'})
  }
  for(const x of [1.656,7.437]){
    m.box(x,.011,12.735,.06,2.085,.062,steel)
    board(m,x,1.873,12.739,.339,.637,{text:'P',sub:'RESERVED',paper:'#3164a4'},white,.043)
  }
  for(const x of [-2.163,3.258,5.921,8.806])bollard(m,x,11.879,green)
  m.sign(9.233,2.242,11.289,1.029,1.526,{text:'FREE',sub:'CHECK ENGINE',paper:'#ffcf29',ink})
  m.sign(2.344,2.144,11.289,.926,1.421,{text:'MILITARY',sub:'DISCOUNT',paper:'#efeee5',ink})
  for(const [x,z] of [[30.116,34.074],[31.515,35.229],[32.811,34.057],
    [29.766,36.254],[33.736,34.376],[33.273,15.921],[33.73,17.336],[33.832,18.854]])
    shrub(m,x,z,1.311,.742)
}

const autoParts={x:181.84,z:291.95,angle:2.57905,rotation:-turn,draw:partsStore,
  plan({area,walk,lawn,row}){
    const slab=(x,z,w,d)=>area(x,z,w,d,0,0xbab1a1,surface.stone)
    slab(6.345,19.498,51.282,30.128)
    slab(24.899,-2.877,16.91,20.04)
    slab(32.597,-8.573,11.42,7.613)
    slab(-6.556,37.386,8.408,9.651)
    walk(.118,11.887,31.277,2.117)
    walk(16.141,.352,1.551,22.167)
    lawn(31.161,35.989,7.574,4.277)
    lawn(33.804,17.712,3.754,11.153)
    row(4.941,15.752,7,0,[5,6],2.958,2)
    row(19.631,1.611,7,turn,[3,4],2.932)
    row(9.811,31.619,8,Math.PI,[0],2.955)
    row(-13.598,31.432,2,Math.PI,[],2.96)
    row(-15.861,14.681,2,0,[0],2.892)
  },
  collide(solid,post){
    solid(4.055,10.983,16.104,.362)
    post(31.127,34.957,.173)
    for(const x of [1.656,7.437])post(x,12.735,.061)
    for(const x of [-2.163,3.258,5.921,8.806])post(x,11.879,.104)
  }}

// The two warehouse entrances face the shared lot, a full block back from
// KY 44. The long tan wall with the paired downspouts faces College Street.
const rust=0xbb6a3d,rake=0x92432f,silver=0xd4d3cd
function redsSeal(c,w,h){
  c.save();c.scale(w/92,h/103)
  c.lineWidth=3;c.strokeStyle='#873635';c.fillStyle='#f5f1e3'
  c.beginPath();c.ellipse(46,51,42,48,0,0,Math.PI*2);c.fill();c.stroke()
  c.fillStyle=ink
  for(const s of [-1,1]){
    c.beginPath();c.ellipse(46+s*15,40,13,9,-.181*s,0,2*Math.PI);c.fill()
    c.beginPath();c.moveTo(46+s*4,55);c.quadraticCurveTo(46+s*18,54,46+s*23,66)
    c.lineTo(46+s*5,61);c.fill()
  }
  c.strokeStyle=ink;c.beginPath();c.moveTo(14,38);c.lineTo(78,38)
  c.moveTo(21,30);c.quadraticCurveTo(46,4,71,30)
  c.moveTo(21,67);c.quadraticCurveTo(46,112,71,67);c.stroke()
  c.restore()
}
function redsWall(c,w,h){
  const crimson='#c02127'
  outlined(c,'CRAZY',w*.218,h*.315,w*.344,h*.178,crimson,ink)
  outlined(c,'RED’S',w*.797,h*.315,w*.321,h*.178,crimson,ink)
  type(c,'Est.',w*.231,h*.781,w*.153,h*.162,ink,'bold 1em Georgia')
  type(c,'1968',w*.726,h*.781,w*.192,h*.162,ink,'bold 1em Georgia')
  c.save();c.translate(.389*w,.082*h);redsSeal(c,w*.248,h*.801);c.restore()
}
function redsRoad(c,w,h){
  c.fillStyle='#eee9da';c.fillRect(0,0,w,h)
  c.fillStyle='#b32d31';c.fillRect(0,0,w,h*.172)
  type(c,'MOUNTAIN CITY',w*.5,h*.091,w*.921,h*.106)
  c.save();c.translate(w*.017,h*.189);redsSeal(c,w*.357,h*.485);c.restore()
  type(c,'Est. 1968',w*.189,h*.732,w*.26,h*.067,ink)
  for(const [j,t] of ['CRAZY','RED’S'].entries())
    outlined(c,t,w*.679,h*(.328+.279*j),w*.534,h*.216,'#ca2738',ink)
  c.fillStyle=ink;c.fillRect(0,h*.789,w,h*.211)
  type(c,'LEATHER • AUDIO • TIRES',w*.5,h*.895,w*.947,h*.113,chalk)
}
function gymBadge(c,w,h){
  c.save();c.scale(w/90,h/100)
  c.fillStyle='#abb2be';c.strokeStyle='#2e3443';c.lineWidth=5
  c.beginPath();c.moveTo(3,4);c.lineTo(87,4);c.lineTo(87,78)
  c.lineTo(45,97);c.lineTo(3,78);c.closePath();c.fill();c.stroke()
  outlined(c,'44',43,37,69,51,'#345bb5','#162545','italic 900 100px Arial')
  outlined(c,'CROSSFIT',45,72,72,14,'#fff','#1a1c31');c.restore()
}
function canopy(m,x,z,w,h,d){
  hip(m,x,z+d/2,w,d,h,.857,silver,metal,white)
  for(const s of [-1,1])m.box(x+s*(w/2-.448),.025,z+d-.445,.189,h,.182,white)
}
function rocker(m,x,z){
  const {rod}=sculpture(m,x,z)
  const cedar=0xab5f36
  m.box(x,.493,z,.523,.074,.528,cedar)
  for(const s of [-1,1]){
    m.box(x+s*.245,.206,z+.225,.043,.523,.045,cedar)
    m.box(x+s*.245,.689,z,.068,.056,.548,cedar)
    rod([s*.248,.217,-.253],[s*.248,1.217,-.374],.025,.025,cedar,4)
    for(const k of [-1,1])rod([s*.245,.14,0],[s*.245,.236,k*.454],.034,.034,cedar,4)
  }
  for(const y of [.779,.943,1.105])m.box(x,y,z-.342,.529,.114,.051,cedar)
}
function tireYard(m){
  // Staggered tyres and rims visible through the adjoining service gate.
  for(let i=0;i<7;i++){
    const x=12.91+i%4*.839,z=i<4?16.884:15.944
    const {rod}=sculpture(m,x,z)
    for(let j=0;j<5+(i%3);j++){
      const h=.081+.239*j
      rod([0,h,0],[0,h+.22,0],.398,.398,j%2?0x262628:0x312e30,8)
    }
  }
  for(const x of [12.651,14.579,16.544])m.box(x,.043,17.539,.061,2.155,.067,steel)
  for(const y of [.282,1.183,1.967])m.box(14.591,y,17.541,3.889,.027,.031,steel)
  m.sign(14.87,1.427,17.572,.737,.456,{text:'NOTICE',sub:'NO DUMPING',paper:'#eee9d9',ink})
}
function leathers(m,b,near){
  m.place(b)
  if(!near){
    m.box(0,-.041,0,24.579,4.398,36.793,0xba9173,62)
    gable(m,0,0,24.894,37.294,4.355,1.488,silver,rust,rake,metal,metal)
    courses(m,0,.038,18.411,24.585,4.336,rust,metal,5.13)
    m.box(0,.027,18.447,24.594,.211,.139,0xb0a799,concrete)
    for(const x of [-12.19,12.19])m.box(x,.039,18.438,.137,4.319,.166,rake)
    m.box(7.146,.058,18.466,6.399,3.172,.143,iron)
    m.box(7.146,.074,18.548,6.193,3.003,.048,white)
    m.sign(7.146,1.626,18.581,5.971,2.711,redsWall)
    panes(m,-.811,.227,18.516,2.792,2.602,3,iron,2,82)
    for(const x of [-2.738,1.119])entrance(m,x,.135,18.567,1.049,2.66,iron,false)
    canopy(m,-.813,18.362,6.829,3.169,2.661)
    m.sign(-.793,2.512,18.612,1.942,.339,{text:'OPEN',ink:'#f2434b',paper:'#202c5e'})
    pylon(m,b,10.239,72.967,turn-.088,2.343,1.861,5.224,redsRoad,iron,.162)
    m.box(10.239,.068,72.967,.174,1.274,.176,0xeccb72)
    m.box(7.221,.012,72.967,.189,4.952,.191,black)
    for(const y of [3.144,4.853])m.box(8.724,y,72.967,3.025,.059,.079,black)
    m.place(shift(b,-12.319,0,-turn))
    courses(m,0,.031,.011,36.778,4.324,0xc19372,brick,6.128)
    m.box(0,4.251,.075,36.921,.146,.146,silver)
    m.box(0,1.297,.027,36.7,.021,.027,iron)
    for(const x of [-.145,.228])m.box(x,.009,.082,.101,4.297,.12,silver)
    return
  }
  for(const x of [-1.517,-.145])rocker(m,x,19.307)
  m.box(-.832,.136,19.305,.434,.438,.421,iron)
  tireYard(m)
}
const redShop={x:299.44,z:352.75,angle:2.42207,rotation:turn,draw:leathers,
  plan({area,row,walk}){
    // The original survey supplies the twin central parking rows and striping.
    area(9.197,46.037,56.744,58.682,0,0x807e79,surface.old,-.0175)
    area(-16.496,2.315,8.566,39.047)
    area(14.651,9.926,5.129,19.813)
    walk(.063,19.633,24.735,2.431)
    row(-15.537,4.351,5,turn,[0,1],2.74)
  },
  collide(solid,post){
    for(const x of [-3.779,2.154])post(x,20.578,.116)
    for(const x of [7.221,10.239])post(x,72.967,.123)
    solid(-.831,19.293,1.93,.811)
    solid(14.591,16.38,3.894,2.411)
  }}
function crossfit(m,b,near){
  m.place(b)
  if(near){
    m.box(6.139,.57,16.228,1.561,.114,.508,iron)
    for(const x of [5.453,6.826])m.box(x,.064,16.171,.086,.551,.421,iron)
    return
  }
  const bronze=0x685c55
  m.box(0,-.027,0,19.954,4.437,31.02,0xc4bcb2,metal)
  gable(m,0,0,20.283,31.549,4.405,2.081,white,bronze,silver,metal,metal)
  courses(m,0,.038,15.549,19.957,4.366,bronze,metal,4.971)
  m.box(-2.91,.025,15.576,3.718,3.696,.111,iron)
  m.box(-2.91,.036,15.657,3.593,3.539,.049,0xd1bfae)
  for(let j=1;j<7;j++)m.box(-2.91,.525*j,15.688,3.587,.014,.014,0x9e8e80)
  for(let j=0;j<6;j++)m.box(-4.387+.59*j,1.222,15.695,.499,.259,.041,black)
  m.sign(-6.035,3.363,15.612,1.364,1.591,gymBadge)
  panes(m,5.927,.951,15.621,1.734,1.415,2,iron)
  entrance(m,7.841,.105,15.642,1.065,2.27,white,false)
  canopy(m,6.779,15.508,5.811,2.674,2.336)
  m.sign(6.779,4.142,15.636,1.093,1.155,{text:'44',sub:'FITNESS',paper:'#162a36',ink:chalk})
}
const gym={x:278.83,z:371.11,angle:2.41053,rotation:turn,draw:crossfit,
  plan({walk}){walk(6.611,16.936,6.717,2.966)},
  collide(solid,post){
    for(const x of [4.322,9.238])post(x,17.399,.126)
    solid(6.139,16.228,1.561,.508)
  }}
export const southBardstown=[autoParts,redShop,gym,circleStore,circleFuel]
