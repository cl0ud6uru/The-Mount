// Old Mill Road, December 2024. The double door is off center, to the
// right of two display panels. The tall directory projects over the walk.
import {shift,turn,iron,glass,metal,stone,courses,panel,panes} from './kit.js'
import {surface} from '../pavement.js'

const half=9.26,front=12.96,back=-13,door=1.69,postX=-9.365
const zinc=0x827e7d,flashing=0x726e70,aluminum=0xd4d2c7,coal=0x292b2d
const directory=[.31,14.39],monument=[12.98,12.73],mail=[10.44,17.15]
const displays=[[-6.13,1.84],[-1.14,1.75],[3.72,1.83],[6.97,1.987]]

// Small illustrated panels, with simplified strokes for unreadable print.
// All artwork stays in the shared shop atlas.
function art(draw){
  return (c,w,h)=>{
    c.save()
    c.scale(w/100,h/100)
    const box=(x,y,a,b,t)=>{c.fillStyle=t;c.fillRect(x,y,a,b)}
    const poly=(t,...points)=>{
      c.fillStyle=t
      c.beginPath()
      points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y))
      c.closePath()
      c.fill()
    }
    const oval=(x,y,a,b,t)=>{
      c.fillStyle=t
      c.beginPath()
      c.ellipse(x,y,a,b,0,0,Math.PI*2)
      c.fill()
    }
    const lines=(x,y,lengths,pitch,height,color)=>{
      for(const [i,l] of lengths.entries())box(x-l/2,y+i*pitch,l,height,color)
    }
    draw(box,poly,oval,lines)
    c.restore()
  }
}
const yardView=art((box,poly,oval)=>{
  box(0,0,100,100,'#39432f')
  poly('#8b9662',[7,74],[49,0],[100,33],[93,72],[48,104])
  poly('#c0b498',[54,10],[89,39],[91,68],[67,83],[38,56])
  poly('#443835',[0,59],[29,34],[70,74],[43,100])
  poly('#796252',[2,62],[29,41],[66,75],[42,94])
  oval(74,58,13,12,'#548caa')
  oval(64,51,11,12,'#598fa6')
  for(let i=0;i<10;i++)oval(13+i*7,35-24*Math.sin(i*.36),4,5,i%2?'#4e5937':'#637850')
})
const services=art((box,poly,oval,lines)=>{
  box(0,0,100,100,'#d0cbbd')
  box(4,4,92,92,'#786b5f')
  box(5,5,90,90,'#bcbbae')
  lines(50,13,[51,33],6,4,'#9a6653')
  lines(50,32,[58,73,67,54,78],12,6,'#474643')
})
const figures=art((box,poly,oval,lines)=>{
  box(0,0,100,100,'#78a6af')
  box(0,43,100,27,'#abac9b')
  poly('#632d25',[3,30],[48,17],[95,28],[91,36],[7,36])
  lines(49,30,[56],0,2,'#c59b6e')
  box(0,62,100,38,'#3c302e')
  for(let i=0;i<6;i++){
    const x=8+i*17,y=76+6*Math.sin(i*4)
    oval(x,y,3.2,3.8,'#d8d4bd')
    poly('#d8d4bd',[x,y+3],[x+8,y+10],[x+4,y+10],[x+5,98],[x-6,98],[x-3,y+11],[x-9,y+8])
  }
})
const brochure=art((box,poly,oval,lines)=>{
  box(0,0,100,100,'#cbc8bc')
  box(1,48,98,2,'#92998d')
  box(45,12,50,13,'#738876')
  lines(69,29,[39,29],6,3,'#6c6862')
  lines(29,61,[43,40,30],6,3,'#718798')
  for(let i=0;i<4;i++){
    const x=10+i*9,y=22+5*Math.cos(i*4)
    oval(x,y,4,5,'#4b4a44')
    box(x-4,y+5,9,9,'#373b40')
  }
  poly('#767d84',[39,90],[73,61],[96,83],[91,92])
  poly('#414855',[51,89],[73,72],[89,88])
})
const posters=[yardView,services,figures,brochure]
const redPanel=art((box,poly,oval,lines)=>{
  box(0,0,100,100,'#a73332')
  box(2,4,96,92,'#bd3939')
  oval(22,49,15,36,'#e3cdb2')
  poly('#7d4139',[9,49],[22,23],[35,49],[31,49],[22,34],[13,49])
  box(15,50,14,16,'#99796b')
  lines(67,21,[43,49,38],14,7,'#f2e6cf')
  lines(67,70,[44],0,7,'#ecc79b')
})
const lowerPanel=art((box,poly,oval,lines)=>{
  box(0,0,100,100,'#ccc4a6')
  lines(50,4,[80,48],4,2,'#a24939')
  box(0,18,100,50,'#494960')
  box(6,23,88,10,'#7377aa')
  lines(50,44,[70,53],9,5,'#919071')
  box(0,70,100,30,'#d4d1c5')
  box(5,76,20,12,'#484b5b')
  lines(62,78,[53,41],6,3,'#6a7480')
})

function mansard(m,b){
  const base=2.64,rise=2.68
  m.place(b)
  m.box(0,2.52,0,20.96,.12,27.75,flashing,0,0,true)
  // Break the metal sheets at the hips. Each atlas panel has sixteen seams.
  for(const [a,w,d,n] of [[0,10.48,13.875,3],[turn,13.875,10.48,4],
    [Math.PI,10.48,13.875,3],[-turn,13.875,10.48,4]]){
    m.place(shift(b,0,0,a))
    const p=(i,t)=>[(2*i/n-1)*(w-1.23*t),base+rise*t,d-1.23*t]
    for(let i=0;i<n;i++)m.face(p(i,0),p(i+1,0),p(i+1,1),p(i,1),metal,zinc)
  }
  m.place(b)
  m.box(0,5.282,0,18.63,.144,25.41,flashing)
  m.box(0,5.416,0,18.28,.016,25.05,0x6b6a67,0,3)
}

function storefront(m,near){
  for(const [i,[x,w]] of displays.entries()){
    if(!near){
      m.box(x,.833,front+.038,w,1.685,.078,aluminum)
      m.sign(x,1.67,front+.086,w-.084,1.587,posters[i])
    }else{
      m.box(x,.77,front+.066,w+.09,.068,.145,0x995438)
      for(let k=1;k<14;k++)panel(m,x+(k/14-.5)*(w+.09),.773,front+.141,.008,.062,0,0xb89d7e)
    }
  }
  if(!near){
    panes(m,door,.038,front+.05,1.882,2.47,2,aluminum,1,glass)
    m.box(door,2.126,front+.11,1.86,.082,.058,aluminum)
    m.box(door,.026,front+.154,1.981,.038,.282,0xa29c90)
  }else{
    for(const side of [-1,1]){
      const x=door+side*.114
      m.box(x,.855,front+.199,.026,.315,.027,aluminum)
      for(const y of [.868,1.133])m.box(x,y,front+.158,.023,.022,.086,aluminum)
      m.box(door+side*.453,.115,front+.124,.875,.089,.023,aluminum)
      m.box(door+side*.462,1.084,front+.126,.869,.036,.039,iron)
    }
    m.box(door-.759,1.258,front+.112,.16,.222,.012,0xbcbcaa)
  }
}
function officeSigns(m,b){
  // A single upright beside the door supports the projecting steel bracket.
  m.box(.31,-.01,13.262,.133,7.143,.156,coal)
  for(const [i,[x,z]] of [directory,monument].entries()){
    const low=i?1.008:6.039,w=i?1.96:2.176,h=i?.956:1.09
    m.place(shift(b,x,z,turn))
    m.box(0,low,0,w,h,.34,coal,0,0,true)
    if(i){
      for(const a of [-.69,.69])m.box(a,-.026,0,.104,1.056,.128,coal)
    }else{
      for(const s of [-1,1])m.box(s*.876,3.922,0,.097,2.129,.18,coal)
      m.box(0,3.964,0,1.692,2.026,.144,iron,0,0,true)
    }
    for(const s of [-1,1]){
      m.place(shift(b,x,z,s*turn))
      m.sign(0,low+h/2,.179,w-.091,h-.093,redPanel)
      if(!i)m.sign(0,4.981,.083,1.629,1.936,lowerPanel)
    }
  }
  m.place(b)
}

function verge(m,b,near){
  // Two courses of split block around the low roadside board.
  const [x,z]=monument
  if(!near){
    for(let i=0;i<16;i++){
      const a=i*Math.PI/8
      m.place(shift(b,x+1.643*Math.sin(a),z+1.643*Math.cos(a),a))
      m.box(0,-.017,0,.646,.418,.28,0xa09786,stone)
      // Fill under the board as far as the inner face of the stone ring.
      const v=1.534*Math.tan(Math.PI/16)
      m.face([-v,.352,-.109],[v,.352,-.109],[0,.352,-1.643],null,0,0x564538)
    }
    m.place(b)
    for(const s of [-1,1])m.box(mail[0]+s*.31,-.016,mail[1],.088,1.07,.095,0x79624a)
    m.box(mail[0],1.025,mail[1],.93,.051,.444,0x756551,0,0,true)
  }
  for(const s of [-1,1]){
    const cx=mail[0]+s*.192,tint=s<0?0xd0cbbf:0x44463e
    if(!near){m.box(cx,1.076,mail[1],.294,.206,.531,tint);continue}
    m.box(cx,1.28,mail[1],.221,.058,.526,tint)
    m.box(cx,1.237,mail[1]+.273,.057,.034,.021,iron)
    m.box(cx+.156,1.146,mail[1],.021,.063,.146,0x914439)
  }
}

function draw(m,b,near){
  m.place(b)
  if(!near){
    for(const [a,w,d] of [[0,2*half,front],[Math.PI,2*half,-back],[turn,front-back,half],[-turn,front-back,half]]){
      m.place(shift(b,0,Math.abs(a)===turn?(front+back)/2:0,a))
      courses(m,0,-.059,d,w,2.59,0xfff5ea,67,2.72)
    }
    mansard(m,b)
    officeSigns(m,b)
    m.place(shift(b,0,back,Math.PI))
    m.box(-5.8,.016,.036,1.092,2.229,.085,0x757269)
    m.place(b)
    for(const z of [10.93,-10.93])m.box(postX,-.03,z,.15,2.57,.15,0x98948d)
  }else{
    m.place(shift(b,half,0,turn))
    for(const u of [-11.67,-10.72,-9.77]){
      m.box(u,.19,.041,.048,2.3,.07,0x686862)
      m.box(u,1.046,.09,.332,.445,.183,0x8a8d85)
      m.box(u,1.21,.198,.159,.158,.053,0x515752)
    }
    m.place(b)
    m.box(postX-.027,2.336,11.21,.192,.193,.216,coal)
    m.box(postX-.028,2.297,11.275,.105,.045,.108,0x5d6462)
  }
  storefront(m,near)
  verge(m,b,near)
  m.place(b)
}

function plan({area,patch,row}){
  // The painted road bends away from the wall. Keep the concrete lip
  // outside the white edge line and the western service cut completely flat.
  const curb=x=>20.835+.06*x
  const strip=(x,u,d,v,h,col)=>patch([[x,curb(x)+d],[u,curb(u)+d],
    [u,curb(u)+v],[x,curb(x)+v]],h,col,surface.stone)
  const concrete=0xada596,paving=0x999388
  patch([[-9.32,12.91],[9.48,12.91],[9.48,curb(9.48)-2.24],[-9.32,curb(-9.32)-2.24]],
    .008,concrete,surface.stone)
  area(12.556,13.42,6.138,9.242,0,0x816d57,surface.old,.003)
  strip(-9.34,15.64,-2.35,-.21,.013,0x8a8074)
  for(let i=0;i<16;i++){
    const x=-9.34+i*1.56
    strip(x,x+1.541,-2.341,-.217,.018,0xb9b0a1)
  }
  strip(-9.34,15.64,-.217,.01,.009,0xb8af9d)
  // Drain beneath the curb and round access lid on the concrete slab.
  strip(-5.89,-3.28,-.224,-.037,.022,0x433e39)
  for(let i=0;i<8;i++)strip(-5.86+i*.335,-5.831+i*.335,-.216,-.041,.025,0x797064)
  const lid=i=>[-5.21+.406*Math.sin(i*Math.PI/6),curb(-5.21)-1.08+.406*Math.cos(i*Math.PI/6)]
  for(let i=0;i<5;i++)patch([lid(0),lid(2*i+1),lid(2*i+2),lid(2*i+3)],.026,0x786859,surface.old)
  // The first bank of parked cars faces the covered side of the office.
  // Leave two bays free and the complete surveyed service route clear.
  area(-15.46,-3.58,12.37,23.06,0,paving,surface.stone,-.006)
  row(-18.675,-3.51,7,turn,[0,1,2,4,6],3.025)
  patch([[-21.645,7.95],[-9.275,7.95],[-9.275,curb(-9.275)],[-18.75,curb(-18.75)]],
    -.006,paving,surface.stone)
  patch([[-11.78,-27.49],[-6.65,-27.49],[-9.42,-15.11],[-14.12,-15.11]],
    -.006,paving,surface.stone)
  area(1.27,-14.06,20.1,2.24,0,0x958e80,surface.old,-.011)
}

function collide(solid,post){
  solid(0,(front+back)/2,2*half,front-back)
  for(const z of [10.93,-10.93])solid(postX,z,.15,.15)
  solid(.31,13.262,.133,.156)
  solid(half+.1,10.72,.205,2.32)
  solid(mail[0],mail[1],.93,.531)
  post(monument[0],monument[1],1.79)
}

export const millOffice={x:369.13,z:45.38,angle:1.04893,open:true,draw,collide,plan}
