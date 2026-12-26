// Jasper Court at West. The long west porch extends the roof slope.
// On the east half a low cross gable shelters just the paired doors.
import {concrete,gable,iron,panel,shift} from './kit.js'
import {finish} from './village/finishes.js'
import {plantBeds} from './village/landscape.js'
import {sculpture} from '../sissyPatio.js'
import {surface} from '../pavement.js'

const clay=0xa96854,trim=0xe5ddc6,dark=0x282428,roof=0x68696b,cement=0xb4a999
const front=4.29,back=-6.04,end=16.72,deck=.59
const doors=[-12.72,-7.53,-6.17,-.78,9.39,11.12]
const columns=[-14.41,-9.47,-4.41,.72,8.19,12.25]
const landings=[[-15.04,1.01],[7.93,12.49]]
const flights=[[-6.85,2.77],[-.78,1.56],[10.255,2.96]]
const bushes=[
  [-16.47,5.47,.79,1.27],[-15.36,5.88,.71,1.15],[-14.13,6.03,.6,.98],
  [-3.08,6.34,.37,.52],[.44,6.29,.44,.63],[1.48,5.74,.41,.39],
  [2.46,5.34,.52,.62],[3.47,5.24,.32,.41],[4.44,5.88,.42,.47],
  [5.92,5.42,.43,.46],[6.78,5.28,.36,.39],[7.89,6.15,.49,.69],
  [12.56,6.13,.41,.55],[13.73,5.36,.72,1.48],[15.11,5.27,.67,.96],[16.4,5.22,.59,1.16]
]

function wall(m,x,z,X,Z){
  const n=Math.ceil(Math.hypot(X-x,Z-z)/2.86)
  const at=(i,y)=>[x+(X-x)*i/n,y,z+(Z-z)*i/n]
  for(let i=0;i<n;i++){
    m.face(at(i,-.05),at(i+1,-.05),at(i+1,.48),at(i,.48),concrete,cement)
    m.face(at(i,.48),at(i+1,.48),at(i+1,3.1),at(i,3.1),
      finish.blend,clay,[.83,.83,1,1])
  }
}

function slopes(m,l,r,z,outer=0){
  const ridge=(z-6.41)/2,y=3.1,top=y+.339*(z-ridge)
  const n=Math.ceil((r-l)/5)
  for(const side of [-1,1]){
    const eave=side>0?z:-6.41
    const edge=i=>(side>0?l:r)+side*(r-l)*i/n
    for(let i=0;i<n;i++){
      const a=edge(i),b=edge(i+1)
      m.face([a,y+.133,eave],[b,y+.133,eave],[b,top+.133,ridge],[a,top+.133,ridge],finish.hip,roof)
    }
    m.face([edge(0),y,ridge],[edge(n),y,ridge],[edge(n),y,eave],[edge(0),y,eave],0,0xafa792)
    if(side>0)m.box((l+r)/2,y-.026,eave,r-l-.042,.159,.085,trim)
  }
  // Leave the shared rear slope continuous. The difference in ridge heights
  // exposes a strip of cream siding above the smaller roof.
  for(const side of [-1,1]){
    if(outer&&side!==outer)continue
    const x=side>0?r:l,a=side>0?z:-6.41,b=side>0?-6.41:z
    const u=outer?side*end:x-.037*side
    m.face([u,y,a],[u,y,b],[u,top,ridge],null,outer?finish.gable:finish.siding,outer?clay:trim)
    for(const v of [a,b]){
      const e=[x,y,v],h=[x,top,ridge],E=[x,y+.133,v],H=[x,top+.133,ridge]
      const p=[u,y,v],q=[u,top,ridge]
      if(v===a){m.face(e,h,H,E,0,trim);m.face(p,q,h,e,0,0xb3aa95)}
      else{m.face(h,e,E,H,0,trim);m.face(q,p,e,h,0,0xb3aa95)}
    }
  }
}

function shell(m){
  wall(m,-end,front,end,front)
  wall(m,end,front,end,back)
  wall(m,end,back,-end,back)
  wall(m,-end,back,-end,front)
  slopes(m,-17.09,-15.01,4.7,-1)
  slopes(m,-15.01,1.15,6.32)
  slopes(m,1.15,17.08,4.7,1)
  m.box(-.005,3.074,-6.41,34.128,.159,.085,trim)
  gable(m,10.22,3.72,4.89,5.25,3.09,.857,roof,trim,trim,finish.siding,finish.shingle)
  for(const [a,b] of landings){
    const x=(a+b)/2,w=b-a
    m.box(x,-.032,5.126,w,deck+.032,1.756,cement,concrete,concrete)
    m.box(x,2.965,5.82,w+.09,.146,.218,trim,0,0,true)
  }
  for(const x of columns)m.box(x,deck,5.82,.226,2.392,.226,trim)
  for(const [x,w] of flights){
    for(let i=0;i<3;i++){
      const z=6.148+i*.287
      m.box(x,-.021,z,w,.049+(deck-.028)*(3-i)/4,.287,cement,concrete,concrete)
    }
  }
}

function sash(m,x,z,blind,near,rear=false){
  if(!near){
    m.box(x,.981,z+.025,1.034,1.647,.085,trim)
    panel(m,x,1.045,z+.073,.916,1.513,87,0xc8cbcd)
    if(blind)panel(m,x,2.56-blind,z+.081,.914,blind,finish.blinds,0xe6dfcf)
    if(!rear)for(const side of [-1,1])
      panel(m,x+side*.714,.973,z+.034,.367,1.664,finish.shutter,dark)
    return
  }
  m.box(x,1.765,z+.093,.94,.056,.034,trim)
  m.box(x,.929,z+.066,1.092,.064,.164,0xd1c2ac)
  if(rear)return
  for(const u of [-.151,.151])panel(m,x+u,1.049,z+.094,.021,1.506,0,trim)
  for(const v of [1.397,2.148])panel(m,x,v,z+.096,.913,.022,0,trim)
}

function entrance(m,x,i,near){
  const tint=[0xd4c3aa,0xe6dcc0,0xeae5cf,0x393238,0xf2ebda,0xc0b499][i]
  if(!near){
    m.box(x,deck,front+.019,1.094,2.142,.106,0x403934)
    panel(m,x,deck+.036,front+.078,.923,2.019,finish.door,tint)
    m.box(x,deck,front+.137,1.067,.046,.274,0x776d60)
    return
  }
  const s=i===1||i===4?-1:1
  m.box(x+.369*s,deck+.938,front+.116,.055,.117,.084,0xcbb174)
  m.box(x,deck+.001,front+.527,.836,.022,.494,i%2?0x4e473a:0x665345)
  const u=x+.722*s
  m.box(u,2.13,front+.061,.133,.303,.126,iron)
  m.box(u,2.17,front+.128,.099,.184,.1,0xeddcbd)
  m.box(u,2.358,front+.108,.178,.047,.17,dark)
}

function porchDetail(m){
  const {rod,round}=sculpture(m,0,0)
  for(const x of columns){
    m.box(x,deck,5.82,.291,.124,.29,0xcfc3aa)
    m.box(x,2.884,5.82,.295,.094,.298,trim)
  }
  for(const [x,w] of flights){
    if(w<2)continue
    for(const [z,y] of [[5.925,.579],[6.763,.155]])m.box(x,y,z,.041,.913,.041,dark)
    rod([x,1.518,5.858],[x,1.026,6.848],.026,.026,dark,5)
  }
  for(const x of [-16.58,1.365,4.302,16.54]){
    m.box(x,.09,front+.075,.083,3.013,.086,trim)
    m.box(x,.075,front+.17,.102,.106,.278,0xb8ac95)
  }
  // Small flag projecting from the first post and a narrow garden banner.
  rod([-14.41,2.344,5.9],[-15.43,3.064,6.51],.018,.015,0xc4b397,5)
  const a=[-15.36,3.01,6.466],b=[-14.56,2.449,5.989]
  const c=[-14.656,1.947,6.075],d=[-15.42,2.41,6.573]
  m.face(d,c,b,a,75)
  m.face(c,d,a,b,75)
  rod([5.69,.016,5.924],[5.69,3.555,5.924],.023,.021,0xb2aaa0,5)
  m.face([5.573,1.342,5.983],[5.713,1.273,6.019],[5.711,3.39,5.941],[5.45,3.394,5.962],0,0x7e5663)
  m.face([5.713,1.273,6.019],[5.81,1.327,5.962],[5.85,3.394,5.915],[5.711,3.39,5.941],0,0x55425a)
  // Wreath and a wooden seat give the two porches different silhouettes.
  for(let i=0;i<9;i++){
    const a=i*Math.PI*2/9
    round(9.39+.156*Math.cos(a),1.91+.156*Math.sin(a),front+.128,.078,.08,.071,
      i%2?0x38422a:0x4d572b,5,3)
  }
  m.box(9.39,1.688,front+.196,.138,.076,.048,0x8a4532)
  for(const x of [-5.41,12.058]){
    for(const s of [-1,1]){
      m.box(x+s*.221,deck,4.75,.041,.866,.041,0x614935)
      m.box(x+s*.221,deck,5.194,.041,.414,.041,0x614935)
    }
    m.box(x,deck+.399,4.978,.533,.065,.532,0x96704f)
    for(const y of [1.243,1.388])m.box(x,y,4.749,.514,.087,.043,0x81593a)
  }
  for(const [x,z,y] of [[-2.97,5.499,deck],[12.19,5.215,deck],[3.73,6.17,.037]]){
    rod([x,y,z],[x,y+.266,z],.119,.181,0xb58a68,7)
    round(x,y+.358,z,.239,.158,.226,0x697737,7,3)
    for(let i=0;i<3;i++)round(x+(i-1)*.119,y+.491-.056*(i%2),z+.067,.071,.061,.072,0xf5e6c6,5,3)
  }
}

export const jasperNorth={
  x:289.24,z:-46.57,angle:-.2878,open:true,
  draw(m,b,near){
    m.place(b)
    if(!near)shell(m)
    for(const [i,x] of doors.entries())entrance(m,x,i,near)
    for(const [x,blind] of [[-15.69,.69],[-9.86,1.46],[-3.57,.59],[2.66,.48],[6.01,1.14],[13.84,.81],[15.81,.44]])
      sash(m,x,front,blind,near)
    m.place(shift(b,0,back,Math.PI))
    for(const x of [-14.45,-9.27,-3.53,2.62,8.53,14.4])sash(m,x,0,.77,near,true)
    m.place(b)
    if(near){
      porchDetail(m)
      plantBeds(m,b,{x:b.x,shrubs:bushes,walk:[[-18.16,7.421,1.132],[17.69,7.421,1.132]]})
    }
  },
  collide(solid,post){
    solid(0,(front+back)/2,end*2,front-back)
    for(const x of columns)solid(x,5.82,.236,.236)
    for(const [x,w] of flights)if(w>2)solid(x,6.356,.05,.98)
    for(const x of [-5.41,12.058])solid(x,4.977,.533,.532)
    post(5.69,5.924,.036)
    for(const [x,z,r,h] of bushes)if(h>.5)post(x,z,r*.79)
  },
  plan({patch,area,walk}){
    // Unstriped common drive beside the neighboring paired gables.
    const paving=0x9f988d
    area(-22.775,-2,9.45,20,0,paving,surface.old,-.007)
    patch([[-27.5,8],[-18.05,8],[-20.025,12],[-25.525,12]],-.007,paving,surface.old)
    patch([[-25.525,12],[-20.025,12],[-19.421,17.56],[-26.15,17.341]],-.007,paving,surface.old)
    walk(-.235,7.421,35.85,1.132)
    for(let i=0;i<19;i++)area(-16.45+1.83*i,7.421,.019,1.118,0,0x978f82,surface.stone,.023)
  }
}
