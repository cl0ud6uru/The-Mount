// Original geometry from the address-matched branch's public photos and measured footprint.
// The southwest wall is local +Z, with service bays to the left of the showroom.
import {shift,turn,flat,hip,courses,panes,entrance,brick,metal,glass,concrete,iron} from './kit.js'
import {type} from './lettering.js'
const masonry=0x805347, mortar=0xbb9d8e, ivory=0xdad6ca, red=0xad3037,
  dark=0x25262a, glassFrame=0x202a2e, width=38.22, depth=21.3
const signedWidth=11.1, signedDepth=10.9, retail=13.56, edge=depth/2, shopHeight=4.92, towerHeight=6.18
const bays=[-16.22,-11.47,-6.72,-1.97,2.78]
const guards=bays.flatMap(x=>[x-2.084,x+2.084]),guardZ=edge+.41
const displays=[-4.345,.405],displayZ=edge+.84
const signOffset=[6.94,25.74] // Approximate offset in the landscaped bypass verge.

function nameplate(c,w,h){
  const font='italic 900 1em Arial'
  type(c,'TireDiscounters',w*.515,h*.55,w*.961,h*.67,'#3e2221',font)
  type(c,'TireDiscounters',w*.493,h*.49,w*.96,h*.678,'#efccbe',font)
  type(c,'TireDiscounters',w*.5,h*.49,w*.945,h*.651,'#c92731',font)
}
function roadside(c,w,h){
  c.fillStyle='#f1eee5';c.fillRect(0,0,w,h)
  type(c,'TireDiscounters',w*.5,h*.51,w*.92,h*.82,'#b7212b','italic 900 1em Arial')
}
function readerBoard(c,w,h){
  c.fillStyle='#e5e3dd';c.fillRect(0,0,w,h)
  for(const [i,t] of ['BEST  TIRE','STORE','IN','MT WASHINGTON'].entries())
    type(c,t,w*.5,h*(.15+.235*i),w*.92,h*.21,'#1e2021','900 1em Arial')
}
function band(m,x,z,w,y,h,d=.26){
  m.box(x,y,z,w,h,d,ivory,0,0,true)
  m.box(x,y+h-.04,z+.04,w+.07,.065,d+.035,0xe9e5dc,0,0,true)
}
function unitCircle(m,x,y,z,r){
  // White circular rings around the three staggered windows on the southeast flank.
  for(let i=0;i<16;i++){
    const a=i*Math.PI/8,b=(i+1)*Math.PI/8
    const pt=(t,n,dz=0)=>[x+Math.cos(t)*n,y+Math.sin(t)*n,z+dz]
    m.face(pt(a,r),pt(b,r),pt(b,r*.8),pt(a,r*.8),0,0xd4d2c8)
    m.face([x,y,z-.004],pt(a,r*.82,-.004),pt(b,r*.82,-.004),null,0,0x26323a)
  }
}
function bay(m,x,z,i){
  const w=3.82,r=w/2, y=3.05,rise=.54
  const point=(a,w,h,d=0)=>[x+Math.cos(a)*w,y+Math.sin(a)*h,z+d]
  // Shut glazed overhead doors read as dark shop openings without putting
  // vehicles into a building the driving map correctly treats as solid.
  panes(m,x,.018,z,w,3.042,4,glassFrame,6,glass)
  const low=[0x303a41,0x26353d,0x2c3c46,0x20292e,0x344550]
  for(let j=0;j<10;j++){
    const a=j*Math.PI/10,b=(j+1)*Math.PI/10
    m.face([x,y,z+.06],point(a,r,rise,.06),point(b,r,rise,.06),null,glass,low[i])
    m.face(point(a,r,rise,.075),point(a,r+.15,rise+.14,.075),
      point(b,r+.15,rise+.14,.075),point(b,r,rise,.075),0,j===4||j===5?mortar:0x75463e)
  }
  m.box(x-.027,3.52,z+.066,.176,.325,.087,ivory)
}
// The bypass view shows two stacks with colored labels between the last
// three bays. Keep the center of each stack hollow when seen from above.
function tireStack(m,x,label){
  const pt=(i,y,r)=>[x+r*Math.sin(i*Math.PI/5),y,displayZ+r*Math.cos(i*Math.PI/5)]
  for(let i=0;i<10;i++){
    for(let j=0;j<4;j++){
      const h=.02+j*.23
      m.face(pt(i,h,.344),pt(i+1,h,.344),pt(i+1,h+.19,.344),pt(i,h+.19,.344),0,dark)
      m.face(pt(i,h+.19,.344),pt(i+1,h+.19,.344),pt(i+1,h+.23,.32),pt(i,h+.23,.32),0,0x434447)
      if(j<3)m.face(pt(i,h+.23,.32),pt(i+1,h+.23,.32),pt(i+1,h+.23,.344),pt(i,h+.23,.344),0,dark)
    }
    m.face(pt(i,.94,.32),pt(i+1,.94,.32),pt(i+1,.94,.188),pt(i,.94,.188),0,0x39393c)
    m.face(pt(i,.94,.188),pt(i+1,.94,.188),pt(i+1,.02,.188),pt(i,.02,.188),0,0x121216)
  }
  for(let j=0;j<4;j++)m.box(x+(j%2?.051:-.04),.07+j*.23,displayZ+.335,.16,.094,.028,label)
}
function roadsideSign(m,b){
  const [x,z]=signOffset
  m.place(shift(b,x,z))
  m.box(0,-.03,0,1.29,.13,.91,0x696960,concrete)
  m.box(0,.04,0,1.08,4.46,.32,iron)
  m.box(0,4.49,0,3.67,1.645,.38,iron)
  m.box(0,6.13,0,1.08,.16,.32,iron)
  m.box(0,6.28,0,4.77,1.49,.421,iron)
  for(const a of [0,Math.PI]){
    m.place(shift(b,x,z,a))
    m.sign(0,7.025,.221,4.58,1.31,roadside)
    m.sign(0,5.313,.20,3.47,1.46,readerBoard)
  }
  m.place(b)
}
function shell(m,b,side){
  m.place(b)
  flat(m,0,0,width,depth,shopHeight,masonry,brick,ivory)
  flat(m,retail,edge-signedDepth/2,signedWidth,signedDepth,towerHeight,masonry,brick,ivory,shopHeight-.15)
  hip(m,retail,edge-signedDepth/2,signedWidth+.21,signedDepth+.22,towerHeight+.11,2.22,red,metal,ivory)
  // The black-framed glass lobby wraps the taller corner on two sides.
  band(m,retail,edge+.036,signedWidth+.09,3.46,.74)
  m.box(8.32,.02,edge+.04,.7,3.44,.23,ivory)
  panes(m,retail+.41,.16,edge+.024,signedWidth-.73,3.23,7,glassFrame,2)
  entrance(m,retail-2.33,.16,edge+.115,2.1,2.56,glassFrame)
  m.sign(retail,5.56,edge+.104,10.39,1.13,nameplate)
  m.place(side)
  band(m,-edge+signedDepth/2,.035,signedDepth+.09,3.46,.74)
  panes(m,-edge+2.35,.16,.027,4.55,3.23,4,glassFrame,2)
  m.sign(-edge+signedDepth/2,5.56,.104,10.21,1.13,nameplate)
  m.place(b)
  for(const [i,x] of bays.entries())bay(m,x,edge+.08,i)
  roadsideSign(m,b)
}
function model(m,b,near){
  const side=shift(b,width/2,0,turn)
  if(!near)return shell(m,b,side)
  m.place(b)
  for(const x of guards){
    m.box(x,.018,guardZ,.12,.885,.12,0xb73033)
    m.box(x,.897,guardZ,.131,.035,.131,0xde534d)
  }
  tireStack(m,displays[0],0xd7e84d)
  tireStack(m,displays[1],ivory)
  // Painted service door, lamp and notice between bay five and the lobby.
  m.box(6.48,.02,edge+.035,1.14,2.27,.10,0x68433a)
  m.box(6.48,.04,edge+.086,1.01,2.16,.05,0x945a4a)
  m.box(6.88,.98,edge+.152,.079,.12,.09,iron)
  m.box(6.48,1.27,edge+.121,.39,.36,.028,ivory)
  m.box(6.48,1.55,edge+.142,.39,.08,.021,red)
  m.box(6.48,2.5,edge+.084,.255,.24,.195,iron)
  m.box(6.48,2.52,edge+.173,.2,.147,.055,0xffebc9)
  m.sign(16.92,1.96,edge+.15,1.33,.71,{text:'OPEN',paper:'#131626',border:'#435bff',ink:'#ff413b',font:'bold 1em Arial'})
  courses(m,-5.97,.09,edge+.019,25.55,.39,0x78534b,brick,3.3)
  m.box(retail,.018,edge+.59,signedWidth+.22,.125,1.31,0xbeb9ac,concrete)
  m.box(retail-2.33,.039,edge+.62,1.68,.019,.84,0xa07162,concrete)
  m.place(side)
  unitCircle(m,-4.96,.88,.069,.343)
  unitCircle(m,-3.43,1.68,.072,.367)
  unitCircle(m,-1.31,2.37,.074,.329)
  m.place(b)
}
export const tireDiscounters={x:414.3,z:-789.77,draw:model,
  collide(_solid,post){
    post(...signOffset,.63)
    for(const x of guards)post(x,guardZ,.07)
    for(const x of displays)post(x,displayZ,.344)
  }
}
